'use client';

import React, { useState } from 'react';
import { useEditorContext } from '../../context/EditorContext';
import { useTags, useCategories, slugify } from '@taxonomy/index';
import { Globe, FileText, ChevronDown, Plus, X } from 'lucide-react';

export const DetailsPanel = () => {
  const { post, updateField } = useEditorContext();
  const { tags, createTag } = useTags();
  const { categories, loading: categoriesLoading } = useCategories();

  const [tagQuery, setTagQuery] = useState('');
  const [showTagDropdown, setShowTagDropdown] = useState(false);

  const selectedTags = post.tags || [];
  const selectedCategories = post.categories || [];

  // Filter available tags that are not already selected
  const availableTags = tags.filter(
    t => !selectedTags.includes(t.name) && t.name.toLowerCase().includes(tagQuery.toLowerCase())
  );

  const handleStatusChange = (status: string) => {
    updateField('status', status);
  };

  const handleSlugChange = (val: string) => {
    updateField('slug', val.toLowerCase().replace(/\s+/g, '-'));
  };

  const handleAutoSlug = () => {
    if (post.title) {
      updateField('slug', slugify(post.title));
    }
  };

  const handleAddTag = (tagName: string) => {
    if (!selectedTags.includes(tagName)) {
      updateField('tags', [...selectedTags, tagName]);
    }
    setTagQuery('');
  };

  const handleRemoveTag = (tagName: string) => {
    updateField('tags', selectedTags.filter(t => t !== tagName));
  };

  const handleCreateAndAddTag = async () => {
    if (!tagQuery.trim()) return;
    const newTag = await createTag(tagQuery.trim());
    if (newTag) {
      handleAddTag(newTag.name);
    }
  };

  const handleToggleCategory = (categoryName: string) => {
    const allCats = categories.flatMap((c: any) => [c, ...(c.children || [])]);
    const found = allCats.find((c: any) => c.name === categoryName);
    
    if (selectedCategories.includes(categoryName)) {
      updateField('categories', []);
      updateField('categoryId', null);
    } else {
      updateField('categories', [categoryName]);
      updateField('categoryId', found ? found.id : null);
    }
  };

  // Helper to render nested categories
  const renderCategoryNode = (node: any) => {
    const isChecked = selectedCategories.includes(node.name);
    return (
      <div key={node.id} className="space-y-1">
        <label 
          className="flex items-center gap-2 py-1.5 px-2 hover:bg-zinc-50 transition-colors cursor-pointer select-none text-xs text-zinc-700 font-medium"
          style={{ paddingLeft: `${node.level * 16 + 8}px` }}
        >
          <input 
            type="checkbox"
            checked={isChecked}
            onChange={() => handleToggleCategory(node.name)}
            className="w-3.5 h-3.5 border-zinc-300 text-purple-600 focus:ring-purple-500 rounded-none cursor-pointer"
          />
          <span>{node.name}</span>
        </label>
        {node.children && node.children.length > 0 && (
          <div className="space-y-1">
            {node.children.map((child: any) => renderCategoryNode(child))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6 flex-1 flex flex-col min-h-0 overflow-y-auto no-scrollbar animate-in fade-in duration-200">
      {/* Title */}
      <div className="flex items-center justify-between shrink-0">
        <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">Post Settings</span>
      </div>

      {/* Excerpt */}
      <div className="space-y-2 shrink-0">
        <label className="text-[10px] font-black text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-zinc-400" />
          <span>Excerpt Summary</span>
        </label>
        <textarea
          value={post.excerpt || ''}
          onChange={(e) => updateField('excerpt', e.target.value)}
          placeholder="Write a brief, compelling summary of this post..."
          className="w-full h-24 p-3 bg-zinc-50 border border-zinc-150 text-xs font-medium text-zinc-700 rounded-none focus:outline-none focus:border-zinc-300 resize-none placeholder:text-zinc-300 leading-relaxed"
        />
      </div>

      {/* Publish Status */}
      <div className="space-y-2 shrink-0">
        <label className="text-[10px] font-black text-zinc-400 uppercase tracking-wider">Publish Status</label>
        <div className="relative">
          <select
            value={post.status || 'draft'}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="w-full bg-zinc-50 border border-zinc-150 rounded-none p-3 pr-8 text-xs font-bold text-zinc-700 focus:outline-none focus:border-zinc-300 appearance-none cursor-pointer"
          >
            <option value="draft">Draft (Private)</option>
            <option value="published">Published (Public)</option>
            <option value="scheduled">Scheduled</option>
            <option value="archived">Archived</option>
          </select>
          <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* URL Slug */}
      <div className="space-y-2 shrink-0">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-black text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-zinc-400" />
            <span>URL Slug</span>
          </label>
          <button 
            onClick={handleAutoSlug}
            className="text-[9px] font-bold text-purple-600 hover:text-purple-700 transition-colors uppercase tracking-wider cursor-pointer"
          >
            Auto Generate
          </button>
        </div>
        <input
          type="text"
          value={post.slug || ''}
          onChange={(e) => handleSlugChange(e.target.value)}
          placeholder="untitled-post"
          className="w-full p-3 bg-zinc-50 border border-zinc-150 text-xs font-mono font-bold text-zinc-700 rounded-none focus:outline-none focus:border-zinc-300"
        />
      </div>

      {/* Categories */}
      <div className="space-y-2 shrink-0">
        <label className="text-[10px] font-black text-zinc-400 uppercase tracking-wider">Categories</label>
        <div className="border border-zinc-150 bg-white max-h-48 overflow-y-auto no-scrollbar p-1">
          {categoriesLoading ? (
            <div className="p-3 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Loading categories...</div>
          ) : categories.length === 0 ? (
            <div className="p-3 text-xs text-zinc-450 italic">No categories available</div>
          ) : (
            categories.map((node: any) => renderCategoryNode(node))
          )}
        </div>
      </div>

      {/* Tags Autocomplete Section */}
      <div className="space-y-2 shrink-0 pb-10">
        <label className="text-[10px] font-black text-zinc-400 uppercase tracking-wider">Tags</label>
        
        {/* Selected Tags pills container */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {selectedTags.map((tName: string) => (
            <div 
              key={tName} 
              className="flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-700 border border-purple-100/50 text-[10px] font-bold uppercase tracking-wider select-none"
            >
              <span>{tName}</span>
              <button 
                onClick={() => handleRemoveTag(tName)}
                className="hover:text-rose-600 hover:bg-rose-50 rounded-none p-0.5 cursor-pointer"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            </div>
          ))}
          {selectedTags.length === 0 && (
            <span className="text-xs text-zinc-400 italic">No tags selected. Add some below.</span>
          )}
        </div>

        {/* Input box */}
        <div className="relative">
          <input
            type="text"
            value={tagQuery}
            onChange={(e) => {
              setTagQuery(e.target.value);
              setShowTagDropdown(true);
            }}
            onFocus={() => setShowTagDropdown(true)}
            placeholder="Search tags or create new..."
            className="w-full p-3 bg-zinc-50 border border-zinc-150 text-xs font-bold text-zinc-700 rounded-none focus:outline-none focus:border-zinc-300"
          />

          {/* Autocomplete Dropdown list */}
          {showTagDropdown && (tagQuery.trim().length > 0 || availableTags.length > 0) && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowTagDropdown(false)} />
              <div className="absolute left-0 right-0 mt-1 max-h-48 overflow-y-auto z-20 bg-white border border-zinc-200 shadow-lg p-1 space-y-0.5 no-scrollbar rounded-none">
                {availableTags.map((tag: any) => (
                  <button
                    key={tag.id}
                    onClick={() => handleAddTag(tag.name)}
                    className="w-full flex items-center justify-between text-left px-3 py-2 text-xs font-semibold text-zinc-700 hover:bg-purple-50/50 hover:text-purple-700 transition-colors cursor-pointer"
                  >
                    <span>{tag.name}</span>
                    <Plus className="w-3.5 h-3.5 text-zinc-400" />
                  </button>
                ))}

                {tagQuery.trim() && !tags.some(t => t.name.toLowerCase() === tagQuery.trim().toLowerCase()) && (
                  <button
                    onClick={handleCreateAndAddTag}
                    className="w-full flex items-center justify-between text-left px-3 py-2 text-xs font-bold text-purple-600 bg-purple-50/30 hover:bg-purple-50 transition-colors cursor-pointer"
                  >
                    <span>Create Tag "{tagQuery.trim()}"</span>
                    <Plus className="w-3.5 h-3.5 text-purple-600" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
