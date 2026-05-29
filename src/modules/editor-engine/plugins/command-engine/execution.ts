import { EditorInstance } from "../../types";
import { PlusCommand } from "./registry";

export interface PostExecutionOptions {
  cursorOffset?: "end" | "next" | number;
  resetState?: () => void;
  scrollIntoView?: boolean;
}

export function insertHeadingBlock(
  editor: EditorInstance,
  level: 1 | 2 | 3
): void {
  try {
    editor.execute("setHeading", { level });
  } catch (error) {
    console.error(`[BlockHelpers] Failed to insert heading block (level ${level}):`, error);
  }
}

export function insertParagraphBlock(editor: EditorInstance): void {
  try {
    editor.execute("setParagraph");
  } catch (error) {
    console.error("[BlockHelpers] Failed to insert paragraph block:", error);
  }
}

export function insertImageBlock(
  editor: EditorInstance,
  src: string,
  alt = "Image Block",
  title?: string
): void {
  try {
    editor.execute("setImage", { src, alt, title });
  } catch (error) {
    console.error("[BlockHelpers] Failed to insert image block:", error);
  }
}

export function insertEmbedBlock(
  editor: EditorInstance,
  content: string
): void {
  try {
    editor.execute("insertContent", content);
  } catch (error) {
    console.error("[BlockHelpers] Failed to insert embed block:", error);
  }
}

export function insertDividerBlock(editor: EditorInstance): void {
  try {
    editor.execute("insertHorizontalRule");
  } catch (error) {
    console.error("[BlockHelpers] Failed to insert divider block:", error);
  }
}

export function removeTriggerText(
  editor: EditorInstance | null,
  position: { from: number; to: number }
): boolean {
  if (!editor) {
    return false;
  }

  const rawEditor = (editor as any).getRawInstance ? (editor as any).getRawInstance() : null;
  if (!rawEditor) {
    return false;
  }

  const { from, to } = position;

  if (from >= 0 && to > from) {
    try {
      rawEditor.chain()
        .focus()
        .deleteRange({ from, to })
        .run();
      return true;
    } catch (err) {
      console.warn("[ExecutionEngine] Non-critical trigger text range deletion failure:", err);
      return false;
    }
  }

  return false;
}

export async function executeCommand(
  command: PlusCommand | null,
  editor: EditorInstance | null
): Promise<boolean> {
  if (!command || !editor) {
    return false;
  }

  try {
    if (typeof command.action !== "function") {
      throw new Error(`Command "${command.id}" action is not a function.`);
    }

    await Promise.resolve(command.action(editor));
    return true;
  } catch (error) {
    console.error(`[ExecutionEngine] Failed to execute action for Command ID "${command.id}":`, error);
    return false;
  }
}

export function postExecutionHandler(
  editor: EditorInstance | null,
  options: PostExecutionOptions = {}
): void {
  if (!editor) {
    return;
  }

  const rawEditor = (editor as any).getRawInstance ? (editor as any).getRawInstance() : null;
  if (!rawEditor) {
    return;
  }

  try {
    const chain = rawEditor.chain().focus();

    if (options.cursorOffset !== undefined) {
      const { state } = rawEditor;
      let targetPos = state.selection.to;

      if (options.cursorOffset === "end") {
        targetPos = state.doc.content.size;
        chain.setTextSelection(targetPos);
      } else if (typeof options.cursorOffset === "number") {
        targetPos = Math.min(Math.max(0, options.cursorOffset), state.doc.content.size);
        chain.setTextSelection(targetPos);
      } else if (options.cursorOffset === "next") {
        const nextPos = state.selection.to + 1;
        if (nextPos <= state.doc.content.size) {
          chain.setTextSelection(nextPos);
        }
      }
    }

    if (options.scrollIntoView) {
      chain.scrollIntoView();
    }

    chain.run();
  } catch (error) {
    console.warn("[ExecutionEngine] Non-critical post-execution handler warning:", error);
  }

  if (typeof options.resetState === "function") {
    try {
      options.resetState();
    } catch (stateError) {
      console.error("[ExecutionEngine] Failed to execute panel state reset callback:", stateError);
    }
  }
}

export async function executePlusCommand(
  editor: EditorInstance | null,
  command: PlusCommand | null,
  position: { from: number; to: number },
  onComplete?: () => void
): Promise<boolean> {
  if (!editor || !command) {
    return false;
  }

  removeTriggerText(editor, position);

  const success = await executeCommand(command, editor);

  if (success) {
    postExecutionHandler(editor, {
      cursorOffset: "next",
      scrollIntoView: true,
      resetState: onComplete
    });
  }

  return success;
}
