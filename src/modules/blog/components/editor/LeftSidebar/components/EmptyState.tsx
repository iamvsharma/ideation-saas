'use client';

import React from 'react';
import { Plus, Search } from 'lucide-react';

interface EmptyStateProps {
  type: 'no-headings' | 'no-search-results';
  onAddHeading?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ type, onAddHeading }) => {
  if (type === 'no-headings') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center space-y-6">
        <div className="w-24 h-32 bg-white rounded-none shadow-sm border border-zinc-200 flex flex-col p-4 gap-2 opacity-60">
          <div className="w-4 h-4 bg-purple-100 rounded-none" />
          <div className="h-1.5 w-full bg-zinc-100 rounded-none" />
          <div className="h-1.5 w-3/4 bg-zinc-50 rounded-none" />
          <div className="h-1.5 w-full bg-zinc-100 rounded-none mt-2" />
          <div className="h-1.5 w-1/2 bg-zinc-50 rounded-none" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-zinc-900">Your content outline will appear here</h3>
          <p className="text-[10px] text-zinc-400 leading-relaxed font-medium">Headings you add will be shown in the outline for easy navigation.</p>
        </div>
        {onAddHeading && (
          <button 
            onClick={onAddHeading}
            className="px-4 py-2 bg-white border border-zinc-200 rounded-none text-[10px] font-bold text-purple-600 shadow-sm hover:shadow-md transition-all flex items-center gap-2"
          >
            <Plus className="w-3 h-3" />
            Add Heading
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3 animate-in fade-in duration-200">
      <Search className="w-8 h-8 text-zinc-300" />
      <p className="text-xs font-bold text-zinc-950">No matching sections</p>
      <p className="text-[10px] text-zinc-400 font-medium leading-relaxed">Try typing a different keyword or check your spelling.</p>
    </div>
  );
};
