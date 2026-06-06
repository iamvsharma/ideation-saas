"use client";

import React from "react";
import { EditorLayout, useFocusMode } from "@/modules/content-workspace";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEditorEngine, useCommandTrigger, CommandModals, CommandDropdown, FloatingPlusMenu } from "@/modules/editor-engine";
import { createTriggerPlugin } from "@/modules/editor-engine/plugins";
import { EditorContent } from "@tiptap/react";

export default function WorkspacePage() {
  // Layout Hooks
  const { 
    leftOpen, toggleLeftSidebar, 
    rightOpen, toggleRightSidebar,
    isFocusMode, toggleFocusMode 
  } = useFocusMode(true, true);

  // Modal Flow Orchestration (For Slash / Plus commands that require custom input)
  const commandTriggerHook = useCommandTrigger();
  const { activeModal, closeModal, submitModal, handleStateChange } = commandTriggerHook;

  // Memoize plugins to prevent extension thrashing in React 18
  const plugins = React.useMemo(() => [
    createTriggerPlugin({ onStateChange: handleStateChange })
  ], [handleStateChange]);

  // Editor Engine Initialization
  const { editor, content, error } = useEditorEngine({
    initialContent: "<h1>Content Workspace</h1><p>Welcome to the pluggable editor. Start writing, or use the command menu to insert blocks.</p>",
    plugins
  });

  // Extract the raw TipTap instance for the adapter layer (bypass abstraction boundary)
  const rawEditor = (editor as any)?.getRawInstance ? (editor as any).getRawInstance() : null;

  console.log("[WorkspacePage DEBUG]", {
    hookEditorResult: editor,
    rawEditorExtracted: rawEditor,
    hookError: error,
    contentLength: content?.length
  });

  return (
    <main className="h-dvh w-full bg-background text-foreground">
      <EditorLayout
        // --- State ---
        leftOpen={leftOpen}
        rightOpen={rightOpen}
        
        // --- Structural Slots ---
        leftSidebar={
          <div className="flex flex-col h-full bg-muted/30 border-r p-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Navigation</h2>
            </div>
            <div className="flex-1 space-y-2">
              {/* Dummy navigation items */}
              <div className="p-2 rounded-md bg-secondary/50 text-sm font-medium">Getting Started</div>
              <div className="p-2 rounded-md hover:bg-secondary/30 text-sm font-medium text-muted-foreground transition-colors cursor-pointer">Architecture</div>
              <div className="p-2 rounded-md hover:bg-secondary/30 text-sm font-medium text-muted-foreground transition-colors cursor-pointer">API Reference</div>
            </div>
          </div>
        }

        editor={
          <div className="min-h-full flex flex-col relative">
            {/* Topbar for editor controls (Sticky) */}
            <div className="sticky top-0 z-50 h-14 border-b flex items-center justify-between px-4 bg-background/80 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={toggleLeftSidebar}>
                  {leftOpen ? "Close Left" : "Open Left"}
                </Button>
                {isFocusMode && (
                  <Badge variant="secondary" className="bg-indigo-500/10 text-indigo-500 border-indigo-500/20">
                    Focus Mode Active
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant={isFocusMode ? "default" : "outline"} 
                  size="sm" 
                  onClick={toggleFocusMode}
                  className={isFocusMode ? "bg-indigo-500 hover:bg-indigo-600 text-white" : ""}
                >
                  {isFocusMode ? "Exit Focus (Cmd+Shift+F)" : "Focus Mode"}
                </Button>
                <Button variant="ghost" size="sm" onClick={toggleRightSidebar}>
                  {rightOpen ? "Close Right" : "Open Right"}
                </Button>
              </div>
            </div>

            {/* Real Editor Canvas Area */}
            <div 
              className="max-w-3xl mx-auto w-full px-8 py-12 flex-1 cursor-text"
              onClick={() => {
                if (rawEditor && !rawEditor.isFocused) {
                  rawEditor.commands.focus('end');
                }
              }}
            >
               {rawEditor ? (
                 <>
                   {/* Prose classes automatically style the generic HTML output of the editor */}
                   <div className="prose prose-stone dark:prose-invert max-w-none min-h-[60vh] focus:outline-none">
                     <EditorContent editor={rawEditor} />
                   </div>
                   <FloatingPlusMenu editor={editor} />
                   <CommandDropdown 
                     editor={editor}
                     triggerHook={commandTriggerHook}
                   />
                   <CommandModals 
                     editor={editor} 
                     activeModal={activeModal} 
                     closeModal={closeModal} 
                     submitModal={submitModal} 
                   />
                 </>
               ) : error ? (
                   <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-red-500">
                     <h3 className="font-bold text-lg mb-2">Editor Initialization Failed</h3>
                     <p className="font-mono text-sm">{error}</p>
                   </div>
                 ) : (
                   <div className="space-y-4 animate-pulse">
                     <div className="bg-yellow-500/10 p-4 rounded text-xs font-mono text-yellow-600 mb-4 whitespace-pre-wrap">
                       DEBUG INFO:
                       - editor object exists from hook? {editor ? 'YES' : 'NO'}
                       - rawEditor extracted successfully? {rawEditor ? 'YES' : 'NO'}
                       - Error string: "{error || 'EMPTY'}"
                       - Content length: {content?.length || 0}
                     </div>
                     <div className="h-10 bg-muted rounded w-3/4"></div>
                     <div className="h-4 bg-muted rounded w-full"></div>
                     <div className="h-4 bg-muted rounded w-5/6"></div>
                   </div>
                 )}
            </div>
          </div>
        }

        rightSidebar={
          <div className="flex flex-col h-full bg-muted/30 border-l p-4">
            <h2 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-6">AI Assistant</h2>
            <div className="flex-1 flex flex-col justify-end">
              <div className="p-4 bg-background border rounded-lg shadow-sm">
                <p className="text-sm font-medium mb-2">How can I help you write?</p>
                <div className="h-20 bg-muted/50 rounded border-dashed border-2 flex items-center justify-center text-muted-foreground text-xs">
                  AI Context Area
                </div>
              </div>
            </div>
          </div>
        }
      />
    </main>
  );
}
