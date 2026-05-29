'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { useEditorContext } from '../context/EditorContext';
import { BlogEditor } from '../../BlogEditor';
import { 
  Sparkles, ImageIcon, ChevronDown, Bold, Italic, 
  Underline, Strikethrough, Code, Link2, Video, 
  Table, Quote, List, ListOrdered, MoreHorizontal,
  MousePointer2, Edit3, X, Plus, Heading2, Zap, Eye, EyeOff,
  Folder, Hash
} from 'lucide-react';
import { ToolbarIcon } from '../shared/ToolbarIcon';

// Import hooks statically from sovereign taxonomy-system
import { 
  useTags, 
  useCategories 
} from '@/modules/taxonomy-system/index';

// Load heavy presentational components lazily to maximize initial bundle performance
const TagSelector = dynamic(
  () => import('@/modules/taxonomy-system/index').then(mod => mod.TagSelector),
  { ssr: false }
);

const CategoryTree = dynamic(
  () => import('@/modules/taxonomy-system/index').then(mod => mod.CategoryTree),
  { ssr: false }
);

const ImageUploader = dynamic(
  () => import('@/modules/taxonomy-system/index').then(mod => mod.ImageUploader),
  { ssr: false }
);

const PlusMenuItem = ({ icon, label, sub, onClick }: { icon: React.ReactNode; label: string; sub: string; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center gap-3 p-2 hover:bg-zinc-50 rounded-xl transition-all group text-left"
  >
    <div className="w-10 h-10 bg-zinc-50 group-hover:bg-white border border-zinc-100 rounded-lg flex items-center justify-center shadow-sm shrink-0">
      {icon}
    </div>
    <div className="flex flex-col min-w-0">
      <span className="text-sm font-bold text-zinc-900 leading-none">{label}</span>
      <span className="text-[10px] text-zinc-400 mt-1 truncate">{sub}</span>
    </div>
  </button>
);

export const EditorCanvas = () => {
  const { post, updateField, stats, isSaving, editor } = useEditorContext();
  const [showUploader, setShowUploader] = useState(false);
  const [showSubtitleInput, setShowSubtitleInput] = useState(false);

  // 1. Mount sovereign Tag State Manager
  const {
    tags,
    selectedTags,
    searchTags,
    createTag,
    selectTag,
    removeTag
  } = useTags((post.tags || []).map(t => ({
    id: t,
    name: t,
    slug: t.toLowerCase().replace(/\s+/g, '-'),
    usageCount: 0,
    createdAt: new Date(),
    updatedAt: new Date()
  })));

  // Sync selectedTags back to the editor post state
  React.useEffect(() => {
    const stringTags = selectedTags.map(t => t.name);
    if (JSON.stringify(post.tags || []) !== JSON.stringify(stringTags)) {
      updateField('tags', stringTags);
    }
  }, [selectedTags, post.tags, updateField]);

  // 2. Mount sovereign Categories State Manager
  const {
    categories,
    createCategory
  } = useCategories();

  const toggleBold = () => editor?.chain().focus().toggleBold().run();
  const toggleItalic = () => editor?.chain().focus().toggleItalic().run();
  const toggleUnderline = () => editor?.chain().focus().toggleUnderline().run();
  const toggleStrike = () => editor?.chain().focus().toggleStrike().run();
  const toggleCode = () => editor?.chain().focus().toggleCode().run();
  const toggleBulletList = () => editor?.chain().focus().toggleBulletList().run();
  const toggleOrderedList = () => editor?.chain().focus().toggleOrderedList().run();
  const toggleQuote = () => editor?.chain().focus().toggleBlockquote().run();
  
  const setHeading = (level: 1 | 2 | 3) => editor?.chain().focus().toggleHeading({ level }).run();

  return (
    <div className="flex flex-col items-center w-full min-h-full bg-white pb-40">
      {/* Editor Toolbar */}
      {/* 
      <div className="sticky top-4 z-10 w-full max-w-[800px] mb-8 flex items-center justify-between p-2 bg-[#F9FAFB] border border-zinc-200 rounded-xl shadow-sm">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          <div className="relative group/heading">
            <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-white rounded-lg transition-all text-sm font-medium text-zinc-700 whitespace-nowrap">
              {editor?.isActive('heading', { level: 1 }) ? 'Heading 1' : 
               editor?.isActive('heading', { level: 2 }) ? 'Heading 2' : 
               editor?.isActive('heading', { level: 3 }) ? 'Heading 3' : 'Paragraph'}
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
            </button>
            <div className="absolute top-full left-0 mt-1 hidden group-hover/heading:block bg-white border border-zinc-200 rounded-lg shadow-xl py-1 z-50 min-w-[120px]">
              <button onClick={() => setHeading(1)} className="w-full text-left px-3 py-1.5 text-sm hover:bg-zinc-50 font-bold">Heading 1</button>
              <button onClick={() => setHeading(2)} className="w-full text-left px-3 py-1.5 text-sm hover:bg-zinc-50 font-semibold">Heading 2</button>
              <button onClick={() => setHeading(3)} className="w-full text-left px-3 py-1.5 text-sm hover:bg-zinc-50">Heading 3</button>
            </div>
          </div>
          
          <div className="w-px h-4 bg-zinc-200 mx-1 shrink-0" />
          <ToolbarIcon onClick={toggleBold} active={editor?.isActive('bold')} icon={<Bold className="w-4 h-4" />} />
          <ToolbarIcon onClick={toggleItalic} active={editor?.isActive('italic')} icon={<Italic className="w-4 h-4" />} />
          <ToolbarIcon onClick={toggleUnderline} active={editor?.isActive('underline')} icon={<Underline className="w-4 h-4" />} />
          <ToolbarIcon onClick={toggleStrike} active={editor?.isActive('strike')} icon={<Strikethrough className="w-4 h-4" />} />
          <ToolbarIcon onClick={toggleCode} active={editor?.isActive('code')} icon={<Code className="w-4 h-4" />} />
          <div className="w-px h-4 bg-zinc-200 mx-1 shrink-0" />
          <ToolbarIcon icon={<Link2 className="w-4 h-4" />} />
          <ToolbarIcon icon={<ImageIcon className="w-4 h-4" />} />
          <ToolbarIcon icon={<Video className="w-4 h-4" />} />
          <ToolbarIcon icon={<Table className="w-4 h-4" />} />
          <ToolbarIcon onClick={toggleQuote} active={editor?.isActive('blockquote')} icon={<Quote className="w-4 h-4" />} />
          <div className="w-px h-4 bg-zinc-200 mx-1 shrink-0" />
          <ToolbarIcon onClick={toggleBulletList} active={editor?.isActive('bulletList')} icon={<List className="w-4 h-4" />} />
          <ToolbarIcon onClick={toggleOrderedList} active={editor?.isActive('orderedList')} icon={<ListOrdered className="w-4 h-4" />} />
          <ToolbarIcon icon={<MoreHorizontal className="w-4 h-4" />} />
        </div>

        <button className="flex items-center gap-2 px-4 py-1.5 bg-white border border-zinc-200 rounded-lg text-sm font-semibold text-purple-600 shadow-sm hover:shadow-md transition-all ml-2 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5" />
          AI Write
        </button>
      </div>
      */}

      {/* Main Content Area */}
      <div className="w-full max-w-[840px] px-4 md:px-0 pt-16 space-y-4 animate-in fade-in duration-700">
        {/* Featured Thumbnail Area (Controlled Premium ImageUploader / Ghost Button) */}
        {(post.coverImage || showUploader) && (
          <div className="mb-8 group/thumbnail relative animate-in fade-in">
            <ImageUploader
              value={post.coverImage || undefined}
              onUpload={(file) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                  updateField('coverImage', reader.result as string);
                };
                reader.readAsDataURL(file);
              }}
              onRemove={() => {
                updateField('coverImage', '');
                setShowUploader(false);
              }}
              onChangeUrl={(url) => updateField('coverImage', url)}
              aspectRatio="21/9"
            />
            {!post.coverImage && (
              <button
                onClick={() => setShowUploader(false)}
                className="absolute top-4 right-4 p-1.5 bg-white border border-zinc-200 text-zinc-450 hover:text-zinc-700 hover:border-zinc-300 rounded-xl hover:shadow-sm transition-all z-10 cursor-pointer"
                title="Cancel upload"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Optional Action Buttons Row */}
        {(!(post.coverImage || showUploader) || !(post.excerpt || showSubtitleInput)) && (
          <div className="flex items-center gap-2 mb-4 animate-in fade-in">
            {/* Add Cover Image Button */}
            {!(post.coverImage || showUploader) && (
              <button 
                onClick={() => setShowUploader(true)}
                className="flex items-center gap-2 px-3 py-1.5 hover:bg-zinc-50 border border-transparent hover:border-zinc-200/60 rounded-lg text-xs font-semibold text-zinc-400 hover:text-zinc-700 transition-all select-none cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5 text-zinc-400" />
                <span>Add Cover Image</span>
              </button>
            )}

            {/* Add Subtitle Button */}
            {!(post.excerpt || showSubtitleInput) && (
              <button 
                onClick={() => setShowSubtitleInput(true)}
                className="flex items-center gap-2 px-3 py-1.5 hover:bg-zinc-50 border border-transparent hover:border-zinc-200/60 rounded-lg text-xs font-semibold text-zinc-400 hover:text-zinc-700 transition-all select-none cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-zinc-400" />
                <span>Add Subtitle</span>
              </button>
            )}
          </div>
        )}

        {/* Post Title */}
        <textarea
          value={post.title || ''}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder="Enter a title..."
          rows={1}
          className="w-full bg-transparent text-4xl font-bold text-zinc-900 outline-none placeholder:text-zinc-200 resize-none leading-[1.1] tracking-tight overflow-hidden"
          onInput={(e) => {
            const target = e.target as HTMLTextAreaElement;
            target.style.height = 'auto';
            target.style.height = `${target.scrollHeight}px`;
          }}
        />

        {/* Post Subtitle / Excerpt Area */}
        {(post.excerpt || showSubtitleInput) && (
          <div className="relative group/subtitle animate-in fade-in">
            <textarea
              autoFocus
              value={post.excerpt || ''}
              onChange={(e) => updateField('excerpt', e.target.value)}
              placeholder="Write a subtitle..."
              rows={1}
              className={`w-full bg-transparent text-xl font-medium pr-20 outline-none placeholder:text-zinc-200 resize-none leading-relaxed overflow-hidden transition-all duration-300 ${post.metadata?.hideSubtitle ? 'opacity-30' : 'text-zinc-400'}`}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = `${target.scrollHeight}px`;
              }}
            />
            <div className="absolute right-0 top-1.5 flex items-center gap-1 opacity-0 group-hover/subtitle:opacity-100 transition-opacity">
              <button 
                onClick={() => updateField('metadata', { ...post.metadata, hideSubtitle: !post.metadata?.hideSubtitle })}
                className={`p-1.5 rounded-lg transition-all ${post.metadata?.hideSubtitle ? 'text-zinc-400 bg-zinc-100' : 'text-zinc-300 hover:text-zinc-900 hover:bg-zinc-50'}`}
                title={post.metadata?.hideSubtitle ? 'Hidden in preview' : 'Visible in preview'}
              >
                {post.metadata?.hideSubtitle ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              <button
                onClick={() => {
                  updateField('excerpt', '');
                  setShowSubtitleInput(false);
                }}
                className="p-1.5 rounded-lg text-zinc-300 hover:text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
                title="Remove subtitle"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Post Meta (Unified Beehiiv Line) */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 pb-12">
          {/* Author */}
          <div className="relative group/author shrink-0">
            <div className={`flex items-center gap-2 group cursor-pointer transition-all duration-300 ${post.metadata?.hideAuthor ? 'opacity-30' : ''}`}>
              {post.author?.avatarUrl ? (
                <img src={post.author.avatarUrl} className="w-6 h-6 rounded-full grayscale hover:grayscale-0 transition-all shadow-sm" alt={post.author.name} />
              ) : (
                <div className="w-6 h-6 bg-zinc-100 rounded-full flex items-center justify-center text-[8px] font-black text-zinc-500 uppercase">
                  {post.author?.name?.split(' ').map(n => n[0]).join('') || 'A'}
                </div>
              )}
              <span className="text-[11px] font-bold text-zinc-400 group-hover:text-zinc-900 transition-colors uppercase tracking-wider">{post.author?.name || 'Writer'}</span>
            </div>
            <button 
              onClick={() => updateField('metadata', { ...post.metadata, hideAuthor: !post.metadata?.hideAuthor })}
              className={`absolute -top-8 left-0 p-1 rounded-lg transition-all opacity-0 group-hover/author:opacity-100 ${post.metadata?.hideAuthor ? 'text-zinc-400 bg-zinc-100' : 'text-zinc-300 hover:text-zinc-900 hover:bg-zinc-50'}`}
              title={post.metadata?.hideAuthor ? 'Hidden in preview' : 'Visible in preview'}
            >
              {post.metadata?.hideAuthor ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
            </button>
          </div>

          {/* Category Dropdown Picker */}
          <div className="relative group/category shrink-0 animate-fadeIn">
            <button className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-zinc-50 border border-zinc-200 rounded-lg text-xs font-bold text-zinc-500 hover:text-zinc-900 transition-all select-none">
              <Folder className="w-3.5 h-3.5 text-zinc-450" />
              <span>
                {post.categoryId 
                  ? categories.flatMap(c => [c, ...(c.children || [])]).find(c => c.id === post.categoryId)?.name || 'Uncategorized' 
                  : 'Select Category'}
              </span>
              <ChevronDown className="w-3 h-3 text-zinc-400" />
            </button>
            <div className="absolute top-full left-0 mt-1 hidden group-hover/category:block bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl p-3 z-50 min-w-[240px] animate-scaleUp">
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 px-1">Select Post Category</div>
              <CategoryTree
                categories={categories}
                selectedCategory={post.categoryId || undefined}
                onSelect={(id) => {
                  const allCats = categories.flatMap(c => [c, ...(c.children || [])]);
                  const found = allCats.find(c => c.id === id);
                  updateField('categoryId', id);
                  updateField('categories', found ? [found.name] : []);
                }}
                onCreate={(name, parentId) => createCategory(name, parentId)}
              />
            </div>
          </div>

          {/* Tags Dropdown Selector (ComboBox WAI-ARIA) */}
          <div className="relative group/tags shrink-0 animate-fadeIn">
            <button className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-zinc-50 border border-zinc-200 rounded-lg text-xs font-bold text-zinc-500 hover:text-zinc-900 transition-all select-none">
              <Hash className="w-3.5 h-3.5 text-zinc-450" />
              <span>Tags ({post.tags?.length || 0})</span>
              <ChevronDown className="w-3 h-3 text-zinc-400" />
            </button>
            <div className="absolute top-full left-0 mt-1 hidden group-hover/tags:block bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl p-3 z-[60] min-w-[280px] animate-scaleUp">
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 px-1">Manage Post Tags</div>
              <TagSelector
                tags={tags}
                selectedTags={selectedTags}
                onSearch={searchTags}
                onCreate={(name) => createTag(name).then(t => t && selectTag(t))}
                onSelect={selectTag}
                onRemove={removeTag}
                maxLimit={6}
              />
            </div>
          </div>

          {/* Render Active tag chips line */}
          <div className="flex items-center flex-wrap gap-1.5 ml-2 animate-fadeIn">
            {selectedTags.map((tag) => (
              <span key={tag.id} className="flex items-center gap-1 px-2 py-0.5 bg-purple-50 border border-purple-100/60 rounded text-[10px] font-bold text-purple-700 uppercase tracking-wider">
                {tag.name}
              </span>
            ))}
          </div>
        </div>

        {/* Empty State / Editor Content */}
        <div className="relative min-h-[500px]">
          {(!editor?.getText().trim() && !post.content) ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center space-y-8 pt-12">
              <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center border border-purple-100/50 shadow-inner">
                <Edit3 className="w-8 h-8 text-purple-600" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Start writing your post</h2>
                <p className="text-sm text-zinc-400 font-medium max-w-[300px] mx-auto">Type <span className="text-purple-600 font-bold">/</span> for commands or start writing. Use the toolbar above to format your content.</p>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => editor?.chain().focus().insertContent('/').run()}
                  className="px-6 py-3 bg-white border border-zinc-200 rounded-2xl text-xs font-bold text-purple-600 shadow-sm hover:shadow-md transition-all flex items-center gap-2"
                >
                  <span className="text-lg opacity-40">/</span>
                  Show Commands
                </button>
                <button className="px-6 py-3 bg-white border border-zinc-200 rounded-2xl text-xs font-bold text-zinc-500 shadow-sm hover:shadow-md transition-all flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 opacity-40" />
                  Import Content
                </button>
              </div>
            </div>
          ) : null}

          <div className="relative pt-4 group">
            <BlogEditor
              content={post.content || ''}
              onChange={(html) => updateField('content', html)}
              placeholder="Tell your story..."
            />
          </div>
        </div>

        {/* Bottom Info Bar */}
        <div className="w-full border-t border-zinc-100 py-8 flex items-center justify-between text-xs font-medium text-zinc-400">
          <div className="flex items-center gap-6">
            <span>Words: <span className="text-zinc-600">{stats.wordCount}</span></span>
            <span>Characters: <span className="text-zinc-600">{stats.charCount}</span></span>
            <span>Reading Time: <span className="text-zinc-600">{stats.readTime} min</span></span>
          </div>
          <div className="flex items-center gap-2 text-emerald-500 font-bold">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            {isSaving ? 'Saving...' : 'Auto-saved'}
          </div>
        </div>
      </div>
    </div>
  );
};

