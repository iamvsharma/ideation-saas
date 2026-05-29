import { Selection, TextSelection } from "@tiptap/pm/state";

export interface SelectionState {
  /**
   * Starting character index of the selected range.
   */
  from: number;

  /**
   * Ending character index of the selected range.
   */
  to: number;

  /**
   * True if the cursor is just an insertion caret (no highlighted characters).
   */
  isEmpty: boolean;
}

/**
 * Validates whether a ProseMirror selection is eligible to trigger the floating toolbar.
 * 
 * Complies with professional editorial criteria:
 * 1. Must not be empty.
 * 2. Selection must be an active TextSelection (disallowing NodeSelection on images, tables, embeds).
 * 3. Range must have a length greater than 0 characters.
 */
export function isValidSelection(selection: Selection | null | undefined): boolean {
  if (!selection) {
    return false;
  }

  const { from, to, empty } = selection;

  // 1. Core structural checks: ignore cursor-only or empty ranges
  if (empty || from === to) {
    return false;
  }

  // 2. Class check: Only permit TextSelection (disallow NodeSelections on images or dividers)
  const isTextSel = selection instanceof TextSelection || selection.constructor?.name === "TextSelection";
  if (!isTextSel) {
    return false;
  }

  return true;
}
