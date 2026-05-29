'use client';

import React from 'react';
import { Search, X } from 'lucide-react';

interface OutlineSearchProps {
  value: string;
  onChange: (val: string) => void;
}

export const OutlineSearch: React.FC<OutlineSearchProps> = ({ value, onChange }) => {
  return (
    <div className="px-4 pb-3 shrink-0">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
        <input 
          type="text"
          placeholder="Filter outline..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-zinc-200/35 hover:bg-zinc-200/50 focus:bg-white border border-transparent focus:border-zinc-200 rounded-none py-1.5 pl-8 pr-7 text-xs text-zinc-700 outline-none transition-all placeholder:text-zinc-400 font-medium"
        />
        {value && (
          <button 
            onClick={() => onChange('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-650 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
};
