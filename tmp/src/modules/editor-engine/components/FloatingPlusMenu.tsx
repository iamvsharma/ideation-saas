"use client";

import React, { useState } from "react";
import { FloatingMenu } from "@tiptap/react/menus";
import { Plus } from "lucide-react";
import { EditorInstance } from "../types";

export interface FloatingPlusMenuProps {
  editor: EditorInstance | null;
}

export const FloatingPlusMenu: React.FC<FloatingPlusMenuProps> = ({ editor }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const rawEditor = (editor as any)?.getRawInstance ? (editor as any).getRawInstance() : null;

  if (!rawEditor) return null;

  return (
    <FloatingMenu 
      editor={rawEditor} 
      options={{ 
        placement: "left", 
        offset: { mainAxis: 0, crossAxis: 48 },
        flip: false,
      }}
      shouldShow={({ state }) => {
        const { selection } = state;
        const { $from } = selection;
        // Show only on empty paragraph lines
        return $from.parent.content.size === 0 && $from.parent.type.name === "paragraph";
      }}
    >
      <div 
        className="relative flex items-center group/plus-button"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <button 
          onClick={() => {
            // Programmatically insert "/" trigger.
            // Our FSD TriggerDetectionExtension will intercept this and pop open the CommandDropdown!
            rawEditor.chain().focus().insertContent("/").run();
          }}
          className={`w-8 h-8 flex items-center justify-center rounded-full border shadow-sm transition-all duration-200 
            ${isHovered 
              ? "bg-indigo-50 border-indigo-200 text-indigo-600 dark:bg-indigo-900/30 dark:border-indigo-500/50 dark:text-indigo-400 rotate-90 scale-105" 
              : "bg-white border-zinc-200 text-zinc-400 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-600 hover:text-zinc-600"
            }`}
          aria-label="Add block"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </FloatingMenu>
  );
};
