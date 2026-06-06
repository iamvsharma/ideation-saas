'use client';

import React from 'react';
import { useEditorContext } from '../context/EditorContext';
import { Save, Eye, ChevronLeft, Edit3, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { StatusBadge } from '../shared/StatusBadge';

export const EditorTopBar = ({ onSave, onPreview }: { onSave: (post: any) => Promise<void>; onPreview?: () => void }) => {
  const { post, isDirty, isSaving, setIsSaving } = useEditorContext();

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave(post);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <header className="h-[64px] border-b border-zinc-200 bg-white px-6 flex items-center justify-between z-20 shrink-0">
      <div className="flex items-center gap-6">
        <Link 
          href="/admin/blog"
          className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors font-bold text-[13px] uppercase tracking-tight"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Posts
        </Link>
        <div className="h-4 w-px bg-zinc-200" />
        
        <div className="flex items-center gap-3">
          <h1 className="font-extrabold text-zinc-900 text-sm tracking-tight truncate max-w-[300px]">
            {post.title || 'Untitled Post'}
          </h1>
          <button className="p-1.5 hover:bg-zinc-50 rounded-lg transition-all">
            <Edit3 className="w-3.5 h-3.5 text-zinc-400 hover:text-zinc-600" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[10px] font-bold uppercase tracking-wider border border-emerald-100">
            {post.status || 'Draft'}
          </div>
          <span className="text-xs text-zinc-400 font-medium italic">
            {isSaving ? 'Saving...' : '• Saved just now'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <HeaderButton 
          icon={<Eye className="w-4 h-4" />}
          onClick={onPreview}
        >
          Preview
        </HeaderButton>
        <HeaderButton 
          icon={<Save className="w-4 h-4" />}
          onClick={handleSave}
          disabled={!isDirty || isSaving}
        >
          Save Draft
        </HeaderButton>
        <div className="w-px h-4 bg-zinc-200 mx-1" />
        <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-purple-200 flex items-center gap-2">
          Publish
          <ChevronDown className="w-3.5 h-3.5 opacity-60" />
        </button>
      </div>
    </header>
  );
};

const HeaderButton = ({ children, icon, onClick, disabled }: { children: React.ReactNode; icon: React.ReactNode; onClick?: () => void; disabled?: boolean }) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    className="flex items-center gap-2 px-3 py-2 text-zinc-600 hover:text-zinc-900 font-medium text-sm transition-colors border border-transparent hover:border-zinc-200 rounded-lg disabled:opacity-50"
  >
    {icon}
    {children}
  </button>
);
