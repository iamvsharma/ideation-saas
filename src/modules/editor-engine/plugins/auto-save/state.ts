export type SaveStatus = "idle" | "saving" | "saved" | "error";

export interface AutoSaveState {
  /**
   * Active saving transaction status.
   */
  status: SaveStatus;

  /**
   * Epoch millisecond timestamp of the last successful database write.
   */
  lastSavedAt: number | null;
}

/**
 * Pure, high-performance FNV-1a 32-bit hashing algorithm.
 * Converts large strings (HTML/JSON) into 32-bit integers in linear O(N) time.
 */
export function generateHash(str: string): number {
  let hash = 0x811c9dc5; // FNV offset basis

  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }

  return hash >>> 0; // Return unsigned 32-bit integer representation
}
