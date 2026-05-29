import { Extension } from "@tiptap/core";
import { EditorPlugin } from "../../types";
import { CollaborationProvider } from "./provider";
import { throttle } from "./tracker";
import { generateHash } from "../auto-save";

export interface CollaborationPluginConfig {
  /**
   * Injected swappable collaboration provider managing network room sync.
   */
  provider: CollaborationProvider;

  /**
   * Unique client user ID identifying the active session writer.
   */
  userId: string;

  /**
   * Unique socket connection session ID.
   */
  sessionId: string;

  /**
   * Toggles whether multiplayer synchronizations are active.
   * @default true
   */
  enableCollaboration?: boolean;

  /**
   * Throttling interval in milliseconds before broadcasting local edits.
   * @default 150
   */
  throttleTime?: number;

  /**
   * Conflict prevention typing grace period in milliseconds.
   * @default 1000
   */
  typingGracePeriod?: number;
}

/**
 * Pluggable Collaboration Editor Plugin.
 * 
 * Complies with FSD, Next.js App Router, and modular design guidelines:
 * 1. Pluggable Architecture - implements standard EditorPlugin contracts.
 * 2. Fully Decoupled & Headless - zero JSX, UI markers, or direct WebSocket usage.
 * 3. Lifecycle-Linked - maps connection setup to onInit, broadcasts edits in onUpdate, and tears down sockets in onDestroy.
 * 4. Advanced Conflict Mitigation - combines LWW versioning and local active typing locks.
 */
export function createCollaborationPlugin(config: CollaborationPluginConfig): EditorPlugin {
  const {
    provider,
    userId,
    sessionId,
    enableCollaboration = true,
    throttleTime = 150,
    typingGracePeriod = 1000
  } = config;

  // Local state caches isolated inside the closure
  let lastSentHash: number | null = null;
  let lastAppliedTimestamp = 0;
  let lastLocalEditAt = 0;
  let isConnected = false;

  // Trailing-edge batched dispatcher
  const dispatchBroadcast = throttle((editorInstance: any) => {
    if (!enableCollaboration || !isConnected || !editorInstance) {
      return;
    }

    try {
      const content = editorInstance.getHTML();
      const currentHash = generateHash(content);

      // Deduplication checking
      if (currentHash === lastSentHash) {
        return;
      }

      const timestamp = Date.now();

      provider.sendUpdate({
        update: {
          content,
          userId,
          sessionId,
          timestamp
        },
        clientId: sessionId
      });

      // Update sync markers
      lastSentHash = currentHash;
      lastAppliedTimestamp = timestamp;
      lastLocalEditAt = timestamp;
    } catch (error) {
      console.warn("[CollabPlugin] Failed to broadcast local changes:", error);
    }
  }, throttleTime);

  const CollabSyncTriggerExtension = Extension.create({
    name: "collabSyncTrigger",

    onUpdate({ transaction, editor }) {
      if (!enableCollaboration || !isConnected) {
        return;
      }

      // O(1) Check: Filter out selection-only transactions
      if (!transaction || !transaction.docChanged) {
        return;
      }

      // Batch and broadcast
      dispatchBroadcast(editor);
    }
  });

  return {
    name: "collaboration",
    extensions: [CollabSyncTriggerExtension],

    async onInit(editor) {
      if (!enableCollaboration) {
        return;
      }

      try {
        // 1. connect network link
        await provider.connect();
        isConnected = true;

        // 2. receive updates listener
        provider.onReceive((data: any) => {
          if (!isConnected || !editor) {
            return;
          }

          const packetClientId = data.clientId || data.update?.clientId;
          const packetUserId = data.userId || data.update?.userId;
          const packetTimestamp = data.timestamp || data.update?.timestamp || 0;
          const packetContent = data.content || data.update?.content;

          // Guard A: Feedback Loop Prevention
          if (packetClientId === sessionId || packetUserId === userId) {
            return;
          }

          // Guard B: Outdated Packet Prevention (LWW)
          if (packetTimestamp < lastAppliedTimestamp) {
            return;
          }

          // Guard C: Active Typing Cursor Protection
          const isLocalUserActivelyTyping = editor.isFocused && (Date.now() - lastLocalEditAt < typingGracePeriod);
          if (isLocalUserActivelyTyping) {
            return;
          }

          // Guard D: Type verification
          if (typeof packetContent !== "string") {
            return;
          }

          // Success: Inject content programmatically
          editor.setContent(packetContent);

          // Update local sync caches
          lastAppliedTimestamp = packetTimestamp;
          lastSentHash = generateHash(packetContent);
        });

      } catch (error) {
        console.error(`[CollabPlugin] Failed to connect to room "${provider.roomName}":`, error);
        isConnected = false;
      }
    },

    onDestroy() {
      // Clean up connections gracefully on editor unmount
      provider.disconnect();
      isConnected = false;
    }
  };
}
