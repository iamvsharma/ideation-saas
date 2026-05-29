import { CollaborationProvider, EditorUpdate, CursorAwareness, UserPresence } from "./provider";

/**
 * High-fidelity simulated collaborative room sync provider for local sandboxes and unit tests.
 * 
 * Complies with FSD architecture and reliable engineering standards:
 * 1. Network-free simulation - runs entirely in-memory using deferred async micro-tasks.
 * 2. Event-loop mimicking - wraps broadcasts inside setTimeout calls, matching native WebSocket loops.
 * 3. Testing-ready - features programmatic trigger actions to simulate other peer keystrokes.
 */
export class MockCollaborationProvider implements CollaborationProvider {
  public roomName: string;
  private isConnected = false;
  private updates: EditorUpdate[] = [];
  private receiveListeners: Array<(data: EditorUpdate) => void> = [];
  private awarenessListeners: Array<(awarenessList: CursorAwareness[]) => void> = [];
  private presence: UserPresence[] = [];
  private awarenessList: CursorAwareness[] = [];

  constructor(roomName: string) {
    this.roomName = roomName;
    
    // Default mock presence list mimicking online peers in active rooms
    this.presence = [
      { id: "peer_1", name: "Alice (Simulated)", color: "#10B981", isOnline: true },
      { id: "peer_2", name: "Bob (Simulated)", color: "#F59E0B", isOnline: true }
    ];
  }

  public async connect(): Promise<void> {
    this.isConnected = true;
    console.log(`[MockProvider] Connected to room "${this.roomName}" in-memory socket.`);
  }

  public disconnect(): void {
    this.isConnected = false;
    console.log(`[MockProvider] Disconnected from room "${this.roomName}".`);
  }

  public sendUpdate(data: EditorUpdate): void {
    if (!this.isConnected) {
      return;
    }

    this.updates.push(data);

    // Broadcast immediately using micro-task deferrals to avoid blocking UI rendering
    this.receiveListeners.forEach((listener) => {
      setTimeout(() => listener(data), 10);
    });
  }

  public onReceive(callback: (data: EditorUpdate) => void): void {
    this.receiveListeners.push(callback);
  }

  public sendAwareness(awareness: CursorAwareness): void {
    if (!this.isConnected) {
      return;
    }

    const idx = this.awarenessList.findIndex((a) => a.user.id === awareness.user.id);
    if (idx >= 0) {
      this.awarenessList[idx] = awareness;
    } else {
      this.awarenessList.push(awareness);
    }

    // Broadcast shifts asynchronously
    this.awarenessListeners.forEach((listener) => {
      setTimeout(() => listener([...this.awarenessList]), 10);
    });
  }

  public onAwarenessChange(callback: (awarenessList: CursorAwareness[]) => void): void {
    this.awarenessListeners.push(callback);
  }

  public getPresenceList(): UserPresence[] {
    return this.presence;
  }

  /**
   * --- TESTING SANDBOX UTILITY ---
   * Programmatically simulates another user sending edits into the active room.
   */
  public simulateRemotePeerEdit(content: string, userId = "peer_1"): void {
    if (!this.isConnected) {
      return;
    }

    const updatePayload: EditorUpdate = {
      update: {
        content,
        userId,
        sessionId: `session_${userId}`,
        timestamp: Date.now()
      },
      clientId: `session_${userId}`
    };

    this.receiveListeners.forEach((listener) => {
      listener(updatePayload);
    });
  }
}

/**
 * Creator helper to initialize a MockCollaborationProvider.
 */
export function createMockProvider(roomName: string): MockCollaborationProvider {
  return new MockCollaborationProvider(roomName);
}
