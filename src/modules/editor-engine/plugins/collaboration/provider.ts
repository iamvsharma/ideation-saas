/**
 * Telemetry and state update contracts for the pluggable editor collaboration system.
 */

export interface EditorUpdate {
  /**
   * The document transaction delta or CRDT state update payload.
   * Can represent a standard Yjs Uint8Array block or plain serializable editor updates.
   */
  update: Uint8Array | string | Record<string, any>;

  /**
   * Safe unique identifier representing the sending client.
   */
  clientId?: string;
}

export interface UserPresence {
  /**
   * Unique identifier representing the user session.
   */
  id: string;

  /**
   * Human-readable name displayed on cursor hover tags.
   */
  name: string;

  /**
   * Hex color string (e.g. "#5E6AD2") assigned to the user's cursor track.
   */
  color?: string;

  /**
   * Optional URL pointing to the user's thumbnail image.
   */
  avatar?: string;

  /**
   * True if the user session has a living socket link.
   */
  isOnline: boolean;
}

export interface CursorAwareness {
  /**
   * Unique client ID tracking the active session caret.
   */
  clientId: string;

  /**
   * Presence data belonging to the caretaker user.
   */
  user: UserPresence;

  /**
   * ProseMirror document selection anchor caret index.
   */
  anchor?: number;

  /**
   * ProseMirror document selection head cursor index.
   */
  head?: number;

  /**
   * Calculated absolute spatial offset coordinates (for rendering custom HTML cursors).
   */
  x?: number;
  y?: number;
}

/**
 * Headless, swappable collaboration contract for real-time multiplayer editing.
 * 
 * Complies with Next.js App Router and FSD guidelines:
 * 1. Decoupled abstraction - isolates networking protocols (WebSockets, WebRTC, Firebase) from core logic.
 * 2. Presence & Awareness - provides direct cursor sharing and live participants list endpoints.
 * 3. room session support - isolates synchronizations by roomName paths.
 * 4. Client-safe - interfaces compile on the server, safely instantiating only inside client boundaries.
 */
export interface CollaborationProvider {
  /**
   * Dynamic room or session path identifier representing the shared edit space.
   */
  roomName: string;

  /**
   * Establishes a socket network connection and hooks into the collaborative session.
   */
  connect: () => Promise<void> | void;

  /**
   * Gracefully disconnects networking sockets and cleans up sync managers.
   */
  disconnect: () => void;

  /**
   * Sends local CRDT or ProseMirror step modifications out to other participants.
   */
  sendUpdate: (data: EditorUpdate) => void;

  /**
   * Hooks into incoming collaborative sync updates from the socket network.
   */
  onReceive: (callback: (data: EditorUpdate) => void) => void;

  /**
   * Dispatches local caret index and selection updates to the room.
   */
  sendAwareness: (awareness: CursorAwareness) => void;

  /**
   * Hooks into participants awareness changes (selection caret shifts and pointer moves).
   */
  onAwarenessChange: (callback: (awarenessList: CursorAwareness[]) => void) => void;

  /**
   * Gathers the active list of currently connected participants in the room.
   */
  getPresenceList: () => UserPresence[];
}
