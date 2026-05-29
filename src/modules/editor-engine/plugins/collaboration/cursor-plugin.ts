import { Extension } from "@tiptap/core";
import { EditorPlugin } from "../../types";
import { CollaborationProvider, CursorAwareness } from "./provider";

export interface CollabCursorConfig {
  /**
   * Swappable collaboration provider managing room sync sessions.
   */
  provider: CollaborationProvider;

  /**
   * Unique client user ID identifying the active session writer.
   */
  userId: string;

  /**
   * Human-readable display name representing the active local client.
   */
  userName: string;

  /**
   * Hex color assigned to the user's cursor track.
   * @default "#5E6AD2"
   */
  color?: string;

  /**
   * Thumbnail avatar image URL tracking user profile.
   */
  avatar?: string;

  /**
   * Event fired whenever remote cursor selections or caret tracks shift.
   * Feeds the list of remote participants coordinates straight to UI components.
   */
  onCursorsChange?: (remoteCursors: CursorAwareness[]) => void;
}

/**
 * Pluggable Cursor Awareness Editor Plugin.
 * 
 * Complies with FSD and Next.js multiplayer architecture guidelines:
 * 1. Headless Tracker - captures carets without rendering raw visual markups.
 * 2. colored tracks and user labels ready - structures metadata to easily map colored visual floating tags.
 * 3. Bidirectional Caret Syncing - broadcasts local anchors/heads and listens to remote peers.
 */
export function createCollabCursorPlugin(config: CollabCursorConfig): EditorPlugin {
  const {
    provider,
    userId,
    userName,
    color = "#5E6AD2",
    avatar,
    onCursorsChange
  } = config;

  const CollabCursorTrackerExtension = Extension.create({
    name: "collabCursorTracker",

    onSelectionUpdate({ editor }) {
      try {
        const { anchor, head } = editor.state.selection;

        // Dispatch local selection caret indexes to the collaboration room provider
        provider.sendAwareness({
          clientId: userId, // Using user ID as client session identifier
          user: {
            id: userId,
            name: userName,
            color,
            avatar,
            isOnline: true
          },
          anchor,
          head
        });
      } catch (error) {
        console.warn("[CollabCursor] Failed to broadcast local selection caret:", error);
      }
    }
  });

  return {
    name: "collaboration-cursor",
    extensions: [CollabCursorTrackerExtension],
    onInit() {
      // Connect to remote awareness shift callbacks from provider sockets
      provider.onAwarenessChange((awarenessList) => {
        if (!onCursorsChange) {
          return;
        }

        try {
          // Filter out self-cursors to provide only remote tracks to visual renderers
          const remoteCursors = awarenessList.filter(
            (awareness) => awareness.user.id !== userId
          );
          onCursorsChange(remoteCursors);
        } catch (error) {
          console.warn("[CollabCursor] Failed to process remote awareness cursors list:", error);
        }
      });
    }
  };
}
