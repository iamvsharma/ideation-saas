"use client";

import { useEffect, useState, useMemo } from "react";
import { useEditor } from "@tiptap/react";
import { TipTapEditorWrapper } from "../core/createEditorInstance";
import { DEFAULT_EDITOR_CONFIG } from "../config";
import { EditorConfig, EditorEngineResult, EditorPlugin, EditorInstance, EditorCommands, EditorJSONContent } from "../types";
import { registerPlugins, PluginManager } from "../plugins";
import { createCommands } from "../commands";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";

export interface UseEditorEngineOptions {
  config?: Partial<EditorConfig>;
  extensions?: any[];
  plugins?: EditorPlugin[];
  initialContent?: string | EditorJSONContent;
}

export interface UseEditorEngineResult {
  editor: EditorInstance | null;
  commands: EditorCommands | null;
  content: string;
  selection: any;
}

export function useEditorEngine(options: UseEditorEngineOptions = {}): UseEditorEngineResult & { error?: string } {
  const [content, setContent] = useState<string>("");
  const [selection, setSelection] = useState<any>(null);
  const [error, setError] = useState<string>("");

  const mergedConfig = useMemo(() => ({
    ...DEFAULT_EDITOR_CONFIG,
    ...options.config,
    initialContent: options.initialContent ?? options.config?.initialContent
  }), [options.config, options.initialContent]);

  // Aggregate plugins & extensions safely
  const { plugins, aggregatedExtensions } = useMemo(() => {
    try {
      const registry = registerPlugins(options.plugins || []);
      return {
        plugins: registry.plugins,
        aggregatedExtensions: registry.extensions
      };
    } catch (e: any) {
      setError(e.message);
      return { plugins: [], aggregatedExtensions: [] };
    }
  }, [options.plugins]);

  const compiledExtensions = useMemo(() => [
    StarterKit.configure({
      undoRedo: mergedConfig.enableHistory !== false ? { depth: 100 } : false
    }),
    Placeholder.configure({
      placeholder: mergedConfig.placeholder || "Start writing...",
      emptyEditorClass: "is-editor-empty"
    }),
    ...(options.extensions || []),
    ...aggregatedExtensions
  ], [options.extensions, aggregatedExtensions, mergedConfig]);

  // 1. Core Native TipTap React Hook (Guarantees DOM binding)
  const tiptapEditor = useEditor({
    extensions: compiledExtensions,
    content: mergedConfig.initialContent,
    editable: !mergedConfig.readOnly,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML());
    },
    onSelectionUpdate: ({ editor }) => {
      setSelection(editor.state.selection);
    }
  });

  // 2. Wrap in adapter boundary
  const { wrapper, commands } = useMemo(() => {
    if (!tiptapEditor) return { wrapper: null, commands: null };
    const w = new TipTapEditorWrapper(tiptapEditor, mergedConfig);
    const c = createCommands(w, plugins);
    return { wrapper: w, commands: c };
  }, [tiptapEditor, mergedConfig, plugins]);

  // 3. Broadcast init hooks when ready
  const pluginManager = useMemo(() => new PluginManager(plugins), [plugins]);
  useEffect(() => {
    if (wrapper) {
      try {
        pluginManager.broadcastInit(wrapper);
      } catch (err: any) {
        setError(err.message);
      }
    }
    return () => {
      if (wrapper) pluginManager.broadcastDestroy(wrapper);
    };
  }, [wrapper, pluginManager]);

  return {
    editor: wrapper,
    commands,
    content: tiptapEditor ? tiptapEditor.getHTML() : "",
    selection: tiptapEditor ? tiptapEditor.state.selection : null,
    error
  };
}
