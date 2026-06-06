'use client';

import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { 
  Type, List, ListOrdered, Quote, Image as ImageIcon, 
  Heading2, Heading3, Sparkles, ArrowRight, Code, Minus, CheckSquare 
} from 'lucide-react';

export const CommandList = forwardRef((props: any, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isAnimate, setIsAnimate] = useState(false);

  const selectItem = (index: number) => {
    const item = props.items[index];
    if (item) {
      props.command(item);
    }
  };

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: { event: KeyboardEvent }) => {
      if (event.key === 'ArrowUp') {
        setSelectedIndex((selectedIndex + props.items.length - 1) % props.items.length);
        return true;
      }
      if (event.key === 'ArrowDown') {
        setSelectedIndex((selectedIndex + 1) % props.items.length);
        return true;
      }
      if (event.key === 'Enter') {
        selectItem(selectedIndex);
        return true;
      }
      return false;
    },
  }));

  useEffect(() => {
    setSelectedIndex(0);
  }, [props.items]);

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimate(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const getIcon = (title: string) => {
    switch (title) {
      case 'Heading 2': return <Heading2 className="w-4 h-4" />;
      case 'Heading 3': return <Heading3 className="w-4 h-4" />;
      case 'Bullet List': return <List className="w-4 h-4" />;
      case 'Numbered List': return <ListOrdered className="w-4 h-4" />;
      case 'Quote': return <Quote className="w-4 h-4" />;
      case 'Code Block': return <Code className="w-4 h-4" />;
      case 'Divider': return <Minus className="w-4 h-4" />;
      case 'Task List': return <CheckSquare className="w-4 h-4" />;
      case 'Image': return <ImageIcon className="w-4 h-4" />;
      case 'AI Write': return <Sparkles className="w-4 h-4 text-blue-400" />;
      case 'CTA Block': return <ArrowRight className="w-4 h-4 text-emerald-400" />;
      default: return <Type className="w-4 h-4" />;
    }
  };

  return (
    <div className={`z-50 min-w-[320px] overflow-hidden rounded-2xl border border-zinc-200 bg-white/90 backdrop-blur-xl p-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-150 ease-out transform ${
      isAnimate ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
    }`}>
      <div className="px-2 py-1.5 mb-1">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Blocks & Commands</span>
      </div>
      <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
        {props.items.length ? (
          props.items.map((item: any, index: number) => (
            <button
              key={index}
              onClick={() => selectItem(index)}
              onMouseEnter={() => setSelectedIndex(index)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-100 ease-out transform ${
                index === selectedIndex ? 'bg-indigo-50/70 text-indigo-600 translate-x-1' : 'text-zinc-500 hover:bg-zinc-50/30'
              }`}
            >
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-100 shadow-sm transition-all duration-100 ease-out ${
                index === selectedIndex ? 'bg-white scale-105 border-indigo-100' : 'bg-zinc-50'
              }`}>
                {getIcon(item.title)}
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="text-sm font-bold tracking-tight text-zinc-900">{item.title}</div>
                <div className="text-[11px] text-zinc-400 font-medium leading-none">{item.description}</div>
              </div>
              {index === selectedIndex && (
                <div className="ml-auto">
                  <ArrowRight className="w-3.5 h-3.5 text-indigo-500" />
                </div>
              )}
            </button>
          ))
        ) : (
          <div className="px-4 py-8 text-center">
            <p className="text-sm text-zinc-400 italic font-medium">No matching blocks found</p>
          </div>
        )}
      </div>
    </div>
  );
});

CommandList.displayName = 'CommandList';
