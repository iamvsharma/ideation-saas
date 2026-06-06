"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { CollaborationProvider } from "../plugins/collaboration";
import { generateHash } from "../plugins/auto-save";
import { EditorInstance } from "../types";

export interface UseCollaborationOptions {
  /**
   * Swappable multiplayer collaboration provider injected into the editor engine.
   * Can represent Yjs, Liveblocks, Firebase, or basic custom WebSockets.
   */
  provider: CollaborationProvider | null;

  /**
   * Active EditorInstance session.
   */
  editor: EditorInstance | null;

  /**
   * Unique client user ID identifying the active session writer.
   */
  userId: string;

  /**
   * Unique socket connection session ID.
   */
  sessionId: string;

  /**
   * Toggles whether multiplayer synchronization is active.
   * @default true
   */
  enabled?: boolean;

  /**
   * Active typing lock-out grace period in milliseconds.
   * Temporarily ignores incoming remote updates if the local client is typing inside the active canvas.
   * Prevents disruptive cursor jumping or keystroke regression while writing drafts.
   * @default 1000
   */
  typingGracePeriod?: number;
}

export interface UseCollaborationResult {
  /**
   * True if the socket network connection to the room is currently active.
   */
  isConnected: boolean;

  /**
   * Dispatches local modifications manually to the connected provider session.
   * Enforces connection verification and 32-bit hash deduplication checking.
   */
  broadcastChange: (content: string) => void;
}

/**
 * Headless React Hook coordinator for real-time multiplayer editing (Yjs/Liveblocks ready).
 * 
 * Complies with Next.js App Router and FSD guidelines:
 * 1. Client-safe Boundary - handles socket events solely inside client runtimes.
 * 2. Caching & Deduplication - ignores duplicate updates using FNV-1a hashes.
 * 3. Self-Update Loop Guard - ignores updates broadcast from self to prevent infinite loops.
 * 4. Last-Write-Wins (LWW) Timestamp Guard - drops old delayed network packets to prevent cursor regression.
 * 5. Active Typing Lock-out Guard - discards remote overrides if local user is focused and actively typing.
 * 
 * --- UPGRADE PATH FOR ADVANCED SYSTEMS (CRDT/OT) ---
 * This basic conflict resolver is structurally isolated. To upgrade this to full CRDT (Yjs) or OT (ShareDB) integration:
 * 1. Replace the string/HTML data type in CollaborationProvider with a Y.Doc or Yjs Uint8Array state delta.
 * 2. Bind the TipTap editor directly using the standard y-prosemirror/yjs extensions.
 * 3. Set custom Yjs awareness provider bounds, completely bypassing manual setContent updates.
 */
export function useCollaboration(options: UseCollaborationOptions): UseCollaborationResult {
  const {
    provider,
    editor,
    userId,
    sessionId,
    enabled = true,
    typingGracePeriod = 1000
  } = options;

  const [isConnected, setIsConnected] = useState(false);

  // 1. Persistent 32-bit FNV-1a hash cache to deduplicate sent payloads
  const lastSentHashRef = useRef<number | null>(null);

  // 2. LWW Timestamp Guard to prevent outdated packets overwrites
  const lastAppliedTimestampRef = useRef<number>(0);

  // 3. Local keystroke timer tracking to protect active typing cursors
  const lastLocalEditAtRef = useRef<number>(0);

  // 4. Room socket connection and listening orchestration
  useEffect(() => {
    if (!enabled || !provider) {
      setIsConnected(false);
      return;
    }

    let isSubscribed = true;

    const initializeConnection = async () => {
      try {
        await provider.connect();
        
        if (!isSubscribed) {
          return;
        }
        setIsConnected(true);

        // 5. Hook into remote multiplayer update packets
        provider.onReceive((data: any) => {
          if (!isSubscribed || !editor) {
            return;
          }

          // Gather metadata from incoming packet
          const packetClientId = data.clientId || data.update?.clientId;
          const packetUserId = data.userId || data.update?.userId;
          const packetTimestamp = data.timestamp || data.update?.timestamp || 0;
          const packetContent = data.content || data.update?.content;

          // Guard A: Feedback Loop Prevention - Ignore if packet originated from self
          if (packetClientId === sessionId || packetUserId === userId) {
            return;
          }

          // Guard B: Outdated Packet Prevention (LWW) - ignore if packet is older than last applied update
          if (packetTimestamp < lastAppliedTimestampRef.current) {
            return;
          }

          // Guard C: Active Typing Cursor Protection
          // Verify if local user has focused and mutated the document inside the grace window
          const isLocalUserActivelyTyping = editor.isFocused && (Date.now() - lastLocalEditAtRef.current < typingGracePeriod);
          if (isLocalUserActivelyTyping) {
            // Local writing takes priority: ignore remote write. Upcoming local broadcast will re-align peers.
            return;
          }

          // Guard D: Safe type check
          if (typeof packetContent !== "string") {
            return;
          }

          // Success: apply content programmatically to the editor canvas
          editor.setContent(packetContent);

          // Update local guards
          lastAppliedTimestampRef.current = packetTimestamp;
          lastSentHashRef.current = generateHash(packetContent);
        });

      } catch (error) {
        console.error(`[CollabHook] Failed to connect to room "${provider.roomName}":`, error);
        if (isSubscribed) {
          setIsConnected(false);
        }
      }
    };

    initializeConnection();

    return () => {
      isSubscribed = false;
      provider.disconnect();
      setIsConnected(false);
    };
  }, [provider, editor, enabled, userId, sessionId, typingGracePeriod]);

  // 6. Batched broadcasting logic
  const broadcastChange = useCallback((content: string) => {
    // Return early if provider isn't ready or connected
    if (!provider || !isConnected || !enabled) {
      return;
    }

    // Compute FNV-1a numeric signature
    const currentHash = generateHash(content);

    // Deduplication check: ignore if identical to the last sent sync package
    if (currentHash === lastSentHashRef.current) {
      return;
    }

    const timestamp = Date.now();

    try {
      provider.sendUpdate({
        update: {
          content,
          userId,
          sessionId,
          timestamp
        },
        clientId: sessionId
      });

      // Update sent and local activity cache indexes
      lastSentHashRef.current = currentHash;
      lastAppliedTimestampRef.current = timestamp;
      lastLocalEditAtRef.current = timestamp;
    } catch (error) {
      console.warn("[CollabHook] Failed to broadcast local change packet:", error);
    }
  }, [provider, isConnected, enabled, userId, sessionId]);

  return {
    isConnected,
    broadcastChange
  };
}
