'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface OutlineItemProps {
  label: string;
  active?: boolean;
  sub?: boolean;
  status?: 'ready' | 'todo';
}

export const OutlineItem = React.memo(({ 
  label, 
  active = false, 
  sub = false, 
  status 
}: OutlineItemProps) => (
  <div className={`
    group flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all
    ${active ? 'bg-white shadow-sm border border-zinc-200' : 'hover:bg-zinc-200/50'}
    ${sub ? 'ml-6 border-l border-zinc-200 rounded-l-none' : ''}
  `}>
    <div className="flex items-center gap-3">
      {!sub && <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full group-hover:bg-purple-500 transition-colors" />}
      <span className={`text-sm ${active ? 'font-bold text-purple-600' : 'text-zinc-600 group-hover:text-zinc-900'} truncate`}>
        {label}
      </span>
    </div>
    {status === 'ready' && <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.4)]" />}
    {status === 'todo' && <div className="w-1.5 h-1.5 border border-zinc-300 rounded-full" />}
  </div>
));

OutlineItem.displayName = 'OutlineItem';
