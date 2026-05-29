"use client";

import React, { useEffect } from "react";
import { EditorInstance } from "../types";
import { UseCommandTriggerResult } from "../hooks/useCommandTrigger";
import { useCommandEngine } from "../plugins/command-engine/store";
import { 
  Type, Heading1, Heading2, Heading3, Quote, Minus, Image as ImageIcon, 
  Video, File, Youtube, Twitter, Codepen, Sparkles, Bold, Italic 
} from "lucide-react";

export interface CommandDropdownProps {
  editor: EditorInstance | null;
  triggerHook: UseCommandTriggerResult;
}

const IconMap: Record<string, React.ElementType> = {
  text: Type,
  h1: Heading1,
  h2: Heading2,
  h3: Heading3,
  quote: Quote,
  divider: Minus,
  image: ImageIcon,
  video: Video,
  file: File,
  youtube: Youtube,
  twitter: Twitter,
  codepen: Codepen,
  sparkles: Sparkles,
  bold: Bold,
  italic: Italic
};

export const CommandDropdown: React.FC<CommandDropdownProps> = ({ editor, triggerHook }) => {
  const { items } = useCommandEngine();
  const {
    isActive,
    activeIndex,
    getDropdownStyles,
    getOptionProps,
    ariaProps,
    handleOptionMouseEnter,
    handleOptionMouseDown,
    handleKeyDown
  } = triggerHook;

  const rawEditor = (editor as any)?.getRawInstance ? (editor as any).getRawInstance() : null;

  // Intercept keyboard events when dropdown is active
  useEffect(() => {
    if (!isActive || !rawEditor || !rawEditor.view) return;

    const handleKeyDownCapture = (e: KeyboardEvent) => {
      // If our hook handled it (ArrowUp, ArrowDown, Enter, Escape), stop propagation
      if (handleKeyDown(e, editor, items)) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const domNode = rawEditor.view.dom;
    domNode.addEventListener("keydown", handleKeyDownCapture, true);

    return () => {
      domNode.removeEventListener("keydown", handleKeyDownCapture, true);
    };
  }, [isActive, rawEditor, handleKeyDown, editor, items]);

  if (!isActive || items.length === 0) return null;

  return (
    <div
      {...ariaProps}
      style={getDropdownStyles(editor, 240, 280)}
      className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 py-2 flex flex-col"
    >
      <div className="px-3 py-1.5 text-[10px] font-bold tracking-wider text-zinc-500 uppercase">
        Commands
      </div>
      <ul className="flex-1 overflow-y-auto max-h-[250px] no-scrollbar px-1">
        {items.map((item, index) => {
          const { id, label, description, icon } = item;
          const isSelected = activeIndex === index;
          
          const ResolvedIcon = icon && IconMap[icon] ? IconMap[icon] : null;

          return (
            <li
              key={id}
              {...getOptionProps(index, items)}
              onMouseEnter={() => handleOptionMouseEnter(index)}
              onMouseDown={(e) => handleOptionMouseDown(e, editor, item)}
              className={`flex items-center gap-3 px-2 py-2 rounded-lg cursor-pointer transition-colors ${
                isSelected 
                  ? "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300" 
                  : "hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
              }`}
            >
              <div className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${isSelected ? 'bg-indigo-500/20 text-indigo-600 dark:text-indigo-400' : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400'}`}>
                {ResolvedIcon && <ResolvedIcon className="w-4 h-4" />}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold truncate leading-tight">
                  {label}
                </span>
                {description && (
                  <span className="text-[10px] opacity-70 truncate mt-0.5">
                    {description}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
