'use client';

import React from 'react';
import { Trash2 } from 'lucide-react';
import { SubSection } from '../types';

interface OutlineH3ItemProps {
  sub: SubSection;
  subIndex: number;
  isSubActive: boolean;
  onHeadingClick: (pos: number) => void;
  onDeleteHeading: (pos: number, nodeSize: number) => void;
}

export const OutlineH3Item: React.FC<OutlineH3ItemProps> = ({
  sub,
  subIndex,
  isSubActive,
  onHeadingClick,
  onDeleteHeading,
}) => {
  return (
    <div
      className={`group relative flex items-start justify-between py-1.5 pl-3 pr-2 border-l-2 transition-all duration-200 cursor-pointer rounded-none ${
        isSubActive 
          ? 'bg-purple-50/40 text-purple-700 border-purple-600 font-bold' 
          : 'hover:bg-zinc-100/35 text-zinc-650 hover:text-zinc-900 border-transparent'
      }`}
      onClick={() => onHeadingClick(sub.pos)}
    >
      {/* Left Active Purple Timeline Node overlaying the parent timeline line */}
      {isSubActive && (
        <div className="absolute -left-[14px] top-0 bottom-0 w-[3px] bg-purple-600 rounded-none" />
      )}
      
      <span className={`text-[12px] leading-relaxed whitespace-normal break-words pr-2 ${
        isSubActive ? 'font-bold' : 'font-medium'
      }`}>
        {sub.text.trim() || <span className="text-zinc-355 italic font-normal">Untitled sub-section</span>}
      </span>
      
      {/* Word count or quick actions */}
      <div className="w-[48px] shrink-0 flex items-center justify-end gap-1.5 text-right">
        {/* Word count indicator (hidden on hover) */}
        {sub.wordCount > 0 && (
          <span className="text-[9px] font-mono text-zinc-400 group-hover:hidden select-none">
            {sub.wordCount}w
          </span>
        )}
        
        {/* Delete button (visible on hover) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDeleteHeading(sub.pos, sub.nodeSize);
          }}
          className="p-0.5 hover:bg-red-50 hover:text-red-600 text-zinc-450 rounded-none hidden group-hover:block transition-all cursor-pointer"
          title="Delete Sub-section"
        >
          <Trash2 className="w-3 h-3" />
        </button>
        
        {/* Status dot (hidden on hover) */}
        <div className="group-hover:hidden flex items-center justify-center w-4 h-4">
          {sub.wordCount > 20 ? (
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-none" title="Completed (>20 words)" />
          ) : (
            <div className="w-1.5 h-1.5 border border-zinc-300 rounded-none" title="Empty section" />
          )}
        </div>
      </div>
    </div>
  );
};
