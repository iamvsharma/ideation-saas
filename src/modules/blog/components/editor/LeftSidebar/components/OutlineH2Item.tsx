'use client';

import React from 'react';
import { ChevronRight, ChevronDown, ArrowUp, ArrowDown, Plus, Trash2 } from 'lucide-react';
import { OutlineH2ItemProps } from '../types';

export const OutlineH2Item: React.FC<OutlineH2ItemProps> = ({
  section,
  sIndex,
  isSectionActive,
  isCollapsed,
  sectionTotalWords,
  isFirst,
  isLast,
  onHeadingClick,
  onToggleCollapse,
  onMoveSection,
  onAddSubSection,
  onDeleteHeading,
}) => {
  if (section.pos === -1) return null;

  return (
    <div
      className={`group flex items-start justify-between py-2 px-1.5 rounded-none border-l-2 transition-all duration-200 cursor-pointer ${isSectionActive
          ? 'bg-zinc-200/40 border-zinc-900'
          : 'hover:bg-zinc-100/50 border-transparent'
        }`}
      onClick={() => onHeadingClick(section.pos)}
    >
      <div className="flex items-start gap-1 min-w-0 flex-1">
        {section.subSections.length > 0 ? (
          <button
            onClick={(e) => onToggleCollapse(section.text, e)}
            className="p-0.5 hover:bg-zinc-200/70 text-zinc-400 hover:text-zinc-700 shrink-0 mt-0.5 cursor-pointer transition-all rounded-none"
            title={isCollapsed ? 'Expand Section' : 'Collapse Section'}
          >
            {isCollapsed ? (
              <ChevronRight className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        ) : (
          <div className="w-4.5 h-4.5 shrink-0" />
        )}

        <span className={`text-[10px] font-black uppercase tracking-[0.15em] whitespace-normal break-words pr-2 leading-normal flex-1 ${isSectionActive ? 'text-zinc-900' : 'text-zinc-450'
          }`}>
          {section.text.trim() || 'Untitled Section'}
        </span>
      </div>

      {/* Section Badges / Hover Tools */}
      <div className="w-[88px] shrink-0 flex items-center justify-end gap-1.5 pr-1 text-right">
        {/* Word Count Badge (hidden on hover) */}
        {sectionTotalWords > 0 && (
          <span className="text-[9px] font-mono font-bold text-zinc-400 group-hover:hidden select-none">
            {sectionTotalWords}w
          </span>
        )}
        <span className="text-[8px] font-bold text-zinc-400 bg-zinc-150/60 border border-zinc-200/60 px-1 py-0.5 group-hover:hidden select-none font-mono rounded-none">
          H2
        </span>

        {/* Interactive Toolbar (visible on hover) */}
        <div className="hidden group-hover:flex items-center gap-1 animate-in fade-in duration-100">
          {/* Reordering Buttons */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMoveSection(sIndex, 'up');
            }}
            disabled={isFirst}
            className={`p-0.5 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-250 rounded-none transition-all cursor-pointer ${isFirst ? 'opacity-30 cursor-not-allowed' : ''
              }`}
            title="Move Section Up"
          >
            <ArrowUp className="w-3 h-3" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMoveSection(sIndex, 'down');
            }}
            disabled={isLast}
            className={`p-0.5 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-250 rounded-none transition-all cursor-pointer ${isLast ? 'opacity-30 cursor-not-allowed' : ''
              }`}
            title="Move Section Down"
          >
            <ArrowDown className="w-3 h-3" />
          </button>

          {/* Add Sub-section Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddSubSection(section.pos, section.nodeSize);
            }}
            className="p-0.5 hover:bg-purple-50 hover:text-purple-600 text-zinc-450 rounded-none transition-all cursor-pointer"
            title="Add Sub-section"
          >
            <Plus className="w-3 h-3" />
          </button>

          {/* Delete Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDeleteHeading(section.pos, section.nodeSize);
            }}
            className="p-0.5 hover:bg-red-50 hover:text-red-600 text-zinc-455 rounded-none transition-all cursor-pointer"
            title="Delete Section"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
