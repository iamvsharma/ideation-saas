'use client';

import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, BarChart2, Target } from 'lucide-react';
import { useEditorContext } from '../../context/EditorContext';

export const WritingCockpit = () => {
  const { editor } = useEditorContext();
  const [totalWords, setTotalWords] = useState(0);
  const [showGoalMenu, setShowGoalMenu] = useState(false);
  const [writingGoal, setWritingGoal] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('editor_writing_goal');
      return saved ? Number(saved) : 1000;
    }
    return 1000;
  });

  const [isCockpitExpanded, setIsCockpitExpanded] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('editor_cockpit_expanded');
      return saved ? saved === 'true' : true;
    }
    return true;
  });

  // Persist writing goal
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('editor_writing_goal', String(writingGoal));
    }
  }, [writingGoal]);

  // Persist cockpit expansion state
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('editor_cockpit_expanded', String(isCockpitExpanded));
    }
  }, [isCockpitExpanded]);

  // Count words on editor updates
  useEffect(() => {
    if (!editor) return;

    const countWords = () => {
      const fullText = editor.state.doc.textContent;
      const count = fullText.trim() ? fullText.trim().split(/\s+/).filter(Boolean).length : 0;
      setTotalWords(count);
    };

    countWords();
    editor.on('update', countWords);

    return () => {
      editor.off('update', countWords);
    };
  }, [editor]);

  const readTime = totalWords === 0 ? 0 : Math.ceil(totalWords / 200);
  const progressPercentage = Math.min(100, Math.round((totalWords / writingGoal) * 100));

  return (
    <div className={`mx-4 mb-4 p-4 bg-white border border-zinc-200/80 rounded-none shadow-sm shrink-0 transition-all duration-300 ${
      isCockpitExpanded ? 'space-y-3.5' : 'space-y-0 pb-3'
    }`}>
      <div 
        className="flex items-center justify-between cursor-pointer select-none"
        onClick={() => setIsCockpitExpanded(!isCockpitExpanded)}
      >
        <div className="flex items-center gap-1 text-zinc-400 hover:text-zinc-700 transition-colors">
          {isCockpitExpanded ? (
            <ChevronDown className="w-3.5 h-3.5" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5" />
          )}
          <BarChart2 className="w-3.5 h-3.5 text-zinc-400" />
          <span className="text-[9px] font-black uppercase tracking-[0.1em]">Writing Cockpit</span>
        </div>
        
        {/* Target Selector Dropdown or Compact Info Badge */}
        {isCockpitExpanded ? (
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowGoalMenu(!showGoalMenu);
              }}
              className="flex items-center gap-1 text-[10px] font-bold text-purple-600 hover:text-purple-700 bg-purple-50/50 hover:bg-purple-50 px-2 py-1 transition-all rounded-none"
            >
              <Target className="w-3 h-3" />
              <span>Goal: {writingGoal.toLocaleString()}w</span>
              <ChevronDown className="w-2.5 h-2.5" />
            </button>
            {showGoalMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowGoalMenu(false)} />
                <div className="absolute right-0 mt-1 w-28 bg-white border border-zinc-200 shadow-md z-20 py-1 text-[10px] font-medium text-zinc-700 rounded-none">
                  {[500, 1000, 1500, 2000].map(val => (
                    <button
                      key={val}
                      onClick={() => {
                        setWritingGoal(val);
                        setShowGoalMenu(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 hover:bg-zinc-50 transition-colors ${writingGoal === val ? 'text-purple-600 font-bold bg-purple-50/30' : ''}`}
                    >
                      {val.toLocaleString()} words
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <span className="text-[9px] font-mono font-bold text-purple-600 bg-purple-50/70 border border-purple-100 px-1.5 py-0.5 select-none rounded-none">
            {totalWords}w / {progressPercentage}%
          </span>
        )}
      </div>

      {/* Collapsible Stats Body */}
      {isCockpitExpanded && (
        <div className="space-y-3.5 animate-in fade-in duration-200">
          <div className="grid grid-cols-2 gap-4 pt-1">
            <div>
              <div className="text-[10px] text-zinc-450 font-bold uppercase tracking-wider leading-none">Total Words</div>
              <div className="text-lg font-black text-zinc-950 mt-1.5 leading-none">{totalWords}</div>
            </div>
            <div>
              <div className="text-[10px] text-zinc-450 font-bold uppercase tracking-wider leading-none">Read Time</div>
              <div className="text-lg font-black text-zinc-950 mt-1.5 leading-none flex items-center gap-1">
                <span>{readTime}</span>
                <span className="text-[10px] text-zinc-450 font-medium lowercase">min</span>
              </div>
            </div>
          </div>

          {/* Goal progress bar */}
          <div className="space-y-1.5 pt-1">
            <div className="flex justify-between text-[9px] font-bold text-zinc-400">
              <span>Goal Progress</span>
              <span>{progressPercentage}%</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-100 rounded-none overflow-hidden border border-zinc-200/40">
              <div 
                className="bg-purple-600 h-full transition-all duration-300 rounded-none" 
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
