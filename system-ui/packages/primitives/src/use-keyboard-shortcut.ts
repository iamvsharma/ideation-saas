import * as React from "react";

export interface ShortcutOptions {
  /** Priority level. Higher numbers execute first. Defaults to 0. */
  priority?: number;
  /** Only fire shortcut when target element has focus. */
  scopeRef?: React.RefObject<HTMLElement | null>;
  /** Disable default browser action. Defaults to true. */
  preventDefault?: boolean;
}

interface RegisteredShortcut extends ShortcutOptions {
  sequence: string[][];
  callback: (e: KeyboardEvent) => void;
}

const shortcutRegistry = new Set<RegisteredShortcut>();

// History of keypress chords
interface HistoryItem {
  chord: string[];
  timestamp: number;
}
let inputHistory: HistoryItem[] = [];
const SEQUENCE_TIMEOUT_MS = 800;

const normalizeKey = (key: string): string => {
  const k = key.toLowerCase();
  if (k === "ctrl" || k === "control") return "meta";
  return k;
};

const parseKeysSequence = (expression: string): string[][] => {
  return expression
    .toLowerCase()
    .split(" ")
    .map(part =>
      part
        .split("+")
        .map(k => k.trim())
        .map(normalizeKey)
    );
};

const handleGlobalKeyDown = (e: KeyboardEvent) => {
  const isModifierKey = ["meta", "control", "shift", "alt", "command"].includes(e.key.toLowerCase());
  if (isModifierKey) return;

  const activeElement = document.activeElement;
  const isInput =
    activeElement instanceof HTMLInputElement ||
    activeElement instanceof HTMLTextAreaElement ||
    (activeElement instanceof HTMLElement && activeElement.isContentEditable);

  const pressedKeys: string[] = [];
  if (e.metaKey || e.ctrlKey) pressedKeys.push("meta");
  if (e.shiftKey) pressedKeys.push("shift");
  if (e.altKey) pressedKeys.push("alt");
  pressedKeys.push(normalizeKey(e.key));

  const now = Date.now();
  // Filter out expired items from history
  inputHistory = inputHistory.filter(item => now - item.timestamp <= SEQUENCE_TIMEOUT_MS);
  // Add the current press
  inputHistory.push({ chord: pressedKeys, timestamp: now });

  // Find matches
  const matches = Array.from(shortcutRegistry)
    .filter(sc => {
      const seq = sc.sequence;
      if (inputHistory.length < seq.length) return false;

      // Check if the history ends with this sequence
      const historySlice = inputHistory.slice(-seq.length);
      const matchesSeq = seq.every((shortcutChord, stepIndex) => {
        const historyItem = historySlice[stepIndex];
        if (!historyItem) return false;
        // Check if all keys in shortcutChord are present in the historyItem chord
        return shortcutChord.every(key => historyItem.chord.includes(key));
      });

      if (!matchesSeq) return false;

      // Ignore standard keys inside inputs unless meta modifier is pressed
      // For sequential commands like "g d", if the user is in an input, they shouldn't trigger.
      // So if any step of the sequence does NOT contain meta and we are in an input, ignore it.
      if (isInput) {
        const hasMetaInAllSteps = seq.every(chord => chord.includes("meta"));
        if (!hasMetaInAllSteps) return false;
      }

      if (sc.scopeRef?.current) {
        return sc.scopeRef.current.contains(activeElement);
      }

      return true;
    })
    .sort((a, b) => (b.priority || 0) - (a.priority || 0));

  if (matches.length > 0) {
    const primaryMatch = matches[0];
    if (primaryMatch && primaryMatch.preventDefault !== false) {
      e.preventDefault();
    }
    primaryMatch?.callback(e);
    // Clear history on successful match to prevent double triggering or partial residue issues
    inputHistory = [];
  }
};

if (typeof window !== "undefined") {
  window.addEventListener("keydown", handleGlobalKeyDown);
}

export function useKeyboardShortcut(
  shortcutExpression: string,
  callback: (e: KeyboardEvent) => void,
  options: ShortcutOptions = {}
) {
  const savedCallback = React.useRef(callback);

  React.useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  React.useEffect(() => {
    const shortcut: RegisteredShortcut = {
      sequence: parseKeysSequence(shortcutExpression),
      callback: (e) => savedCallback.current(e),
      ...options,
    };

    shortcutRegistry.add(shortcut);

    return () => {
      shortcutRegistry.delete(shortcut);
    };
  }, [shortcutExpression, options.priority, options.preventDefault, options.scopeRef]);
}
