'use client';

import React, { useState, useEffect } from 'react';
import { Info, CheckCircle2, AlertCircle, Search, Sparkles, Sliders, Globe, Code, Link2 } from 'lucide-react';
import { useEditorContext } from '../../context/EditorContext';
import { useSeoStore } from '@/modules/seo/store/seoStore';
import { SerpPreview } from '@/modules/seo/components/SerpPreview';
import { SchemaEditor } from '@/modules/seo/components/SchemaEditor';
import { InternalLinking } from '@/modules/seo/components/InternalLinking';
import { slugify } from '@taxonomy/index';

export const SEOPanel = () => {
  const { post, editor, updateField: updatePostField } = useEditorContext();
  const store = useSeoStore();
  const [activeTab, setActiveTab] = useState<'checklist' | 'serp' | 'ai' | 'schema' | 'linking'>('checklist');
  const [isEditingKeyword, setIsEditingKeyword] = useState(false);
  const [tempKeyword, setTempKeyword] = useState('');

  // 1. Sync editor values into Zustand store on change
  useEffect(() => {
    store.setPostState({
      title: post.seo?.title || post.title || '',
      description: post.seo?.description || post.excerpt || '',
      content: editor ? editor.getHTML() : '',
      slug: post.slug || '',
      focusKeyword: post.seo?.keywords?.[0] || '',
      canonicalUrl: post.seo?.canonicalUrl || '',
      robotsMeta: post.seo?.robotsMeta || 'index, follow',
      jsonLdSchema: post.metadata?.jsonLdSchema
    });
  }, [
    post.title,
    post.excerpt,
    post.slug,
    post.seo?.title,
    post.seo?.description,
    post.seo?.keywords,
    post.seo?.canonicalUrl,
    post.seo?.robotsMeta,
    editor?.getHTML()
  ]);

  // 2. Action wrappers that sync both store & editor context fields
  const handleKeywordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    store.updateField("focusKeyword", tempKeyword);
    updatePostField("seo", {
      ...post.seo,
      keywords: tempKeyword ? [tempKeyword] : []
    });
    setIsEditingKeyword(false);
  };

  const handleMetaTitleChange = (val: string) => {
    store.updateField("title", val);
    updatePostField("seo", {
      ...post.seo,
      title: val
    });
  };

  const handleMetaDescChange = (val: string) => {
    store.updateField("description", val);
    updatePostField("seo", {
      ...post.seo,
      description: val
    });
  };

  const handleCanonicalUrlChange = (val: string) => {
    store.updateField("canonicalUrl", val);
    updatePostField("seo", {
      ...post.seo,
      canonicalUrl: val
    });
  };

  const handleRobotsMetaChange = (val: string) => {
    store.updateField("robotsMeta", val);
    updatePostField("seo", {
      ...post.seo,
      robotsMeta: val
    });
  };

  const handleSlugChange = (val: string) => {
    const formatted = val.toLowerCase().replace(/\s+/g, '-');
    store.updateField("slug", formatted);
    updatePostField("slug", formatted);
  };

  const handleAIApplyMeta = async () => {
    await store.generateMetaAI();
    // Fetch newly generated tags from store and propagate to editor context
    const updatedState = useSeoStore.getState();
    updatePostField("seo", {
      ...post.seo,
      title: updatedState.title,
      description: updatedState.description
    });
  };

  // Sync schema changes to post.metadata for persistence
  useEffect(() => {
    if (store.jsonLdSchema) {
      updatePostField("metadata", {
        ...post.metadata,
        jsonLdSchema: store.jsonLdSchema
      });
    }
  }, [store.jsonLdSchema]);

  return (
    <div className="p-6 space-y-6 flex-1 flex flex-col min-h-0 overflow-y-auto no-scrollbar animate-in fade-in duration-200">
      {/* 1. Overall SEO Score Banner */}
      <div className="space-y-3 shrink-0">
        <div className="flex items-center justify-between">
          <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-wider">SEO Score</h3>
          <Info className="w-3.5 h-3.5 text-zinc-400" />
        </div>
        <div className="flex items-center gap-6 p-4 bg-zinc-50 border border-zinc-150 rounded-none shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
          <div className="relative w-16 h-16 shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="16" fill="none" stroke="#E5E7EB" strokeWidth="3" className="dark:stroke-zinc-800" />
              <circle 
                cx="18" 
                cy="18" 
                r="16" 
                fill="none" 
                stroke={store.score > 70 ? '#10B981' : store.score > 40 ? '#F59E0B' : '#EF4444'} 
                strokeWidth="3" 
                strokeDasharray={`${store.score}, 100`} 
                strokeLinecap="square"
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-black text-zinc-950 dark:text-zinc-50 leading-none">{store.score}</span>
              <span className="text-[8px] text-zinc-400 uppercase font-bold mt-0.5">/100</span>
            </div>
          </div>
          <div>
            <div className="text-xs font-black text-zinc-900 dark:text-zinc-100 mb-1">
              {store.score > 70 ? 'Excellent Optimization! 🎉' : store.score > 40 ? 'Making Progress! 🚀' : 'Needs Optimization 🛠️'}
            </div>
            <div className="text-[10px] text-zinc-500 leading-normal font-medium">Your content SEO guidelines update in real-time as you write.</div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Focus Keyword Widget */}
      <div className="space-y-3 shrink-0">
        <div className="flex items-center justify-between">
          <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-wider">Focus Keyword</h3>
          {!isEditingKeyword && (
            <button 
              onClick={() => {
                setTempKeyword(store.focusKeyword);
                setIsEditingKeyword(true);
              }}
              className="text-[9px] font-bold text-purple-600 hover:text-purple-700 transition-colors uppercase tracking-wider cursor-pointer"
            >
              {store.focusKeyword ? 'Edit keyword' : 'Add keyword'}
            </button>
          )}
        </div>
        
        {isEditingKeyword ? (
          <form onSubmit={handleKeywordSubmit} className="flex gap-2">
            <input
              type="text"
              value={tempKeyword}
              onChange={(e) => setTempKeyword(e.target.value)}
              placeholder="e.g. cpython"
              className="flex-1 p-2 bg-zinc-50 border border-zinc-150 text-xs font-bold text-zinc-700 rounded-none focus:outline-none focus:border-zinc-300 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-100"
              autoFocus
            />
            <button 
              type="submit"
              className="px-3 bg-zinc-900 hover:bg-black text-white text-[10px] font-bold uppercase tracking-wider rounded-none cursor-pointer dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              Save
            </button>
            <button 
              type="button"
              onClick={() => setIsEditingKeyword(false)}
              className="px-2.5 bg-white border border-zinc-200 text-zinc-500 text-[10px] font-bold uppercase tracking-wider rounded-none cursor-pointer hover:bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
            >
              Cancel
            </button>
          </form>
        ) : (
          <div className="flex items-center justify-between p-3.5 bg-white border border-zinc-150 rounded-none shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
            {store.focusKeyword ? (
              <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{store.focusKeyword}</span>
            ) : (
              <span className="text-xs text-zinc-350 italic font-medium">No keyword set</span>
            )}
            {store.focusKeyword && (
              <div className="text-[9px] font-mono font-bold text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded-none dark:bg-purple-950/30 dark:text-purple-400">
                Density: {store.keywordDensity}%
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. Multi-Tab Core SEO Panel */}
      <div className="space-y-4 flex-1 flex flex-col min-h-0">
        {/* Navigation Tabs */}
        <div className="flex border-b border-border/60 shrink-0 text-[10px] uppercase font-bold tracking-wider text-muted-foreground overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('checklist')}
            className={`flex items-center gap-1 py-2 px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'checklist' ? 'border-primary text-foreground' : 'border-transparent hover:text-foreground'
            }`}
          >
            <Sliders className="w-3 h-3" />
            Checklist
          </button>
          <button
            onClick={() => setActiveTab('serp')}
            className={`flex items-center gap-1 py-2 px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'serp' ? 'border-primary text-foreground' : 'border-transparent hover:text-foreground'
            }`}
          >
            <Globe className="w-3 h-3" />
            SERP
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`flex items-center gap-1 py-2 px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'ai' ? 'border-primary text-foreground' : 'border-transparent hover:text-foreground'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            AI Write
          </button>
          <button
            onClick={() => setActiveTab('schema')}
            className={`flex items-center gap-1 py-2 px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'schema' ? 'border-primary text-foreground' : 'border-transparent hover:text-foreground'
            }`}
          >
            <Code className="w-3 h-3" />
            Schema
          </button>
          <button
            onClick={() => setActiveTab('linking')}
            className={`flex items-center gap-1 py-2 px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'linking' ? 'border-primary text-foreground' : 'border-transparent hover:text-foreground'
            }`}
          >
            <Link2 className="w-3 h-3" />
            Linking
          </button>
        </div>

        {/* Tab Content Canvas */}
        <div className="flex-1 min-h-0 overflow-y-auto pr-1 space-y-4">
          
          {/* TAB 1: RULES AUDITS CHECKLIST */}
          {activeTab === 'checklist' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">SEO Metrics Checklist</h4>
                <span className="text-[10px] font-mono font-bold text-zinc-400">
                  {store.checks.filter(i => i.passed).length} / {store.checks.length} Passed
                </span>
              </div>
              <div className="space-y-2 border border-border bg-white dark:bg-zinc-900/40 p-3">
                {store.checks.map((item, idx) => (
                  <CheckItem key={idx} label={item.message} checked={item.passed} warning={item.type === "basic" && !item.passed} />
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: SERP PREVIEW & METADATA EDITORS */}
          {activeTab === 'serp' && (
            <div className="space-y-5">
              <SerpPreview />
              
              {/* Editable Fields */}
              <div className="space-y-3.5 pt-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">SEO Meta Title</label>
                  <input
                    type="text"
                    value={store.title}
                    onChange={(e) => handleMetaTitleChange(e.target.value)}
                    placeholder="Enter meta title..."
                    className="w-full p-2 bg-card border border-border/80 text-xs font-medium rounded-none focus:outline-none focus:border-primary/40"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">SEO Meta Description</label>
                  <textarea
                    value={store.description}
                    onChange={(e) => handleMetaDescChange(e.target.value)}
                    placeholder="Enter meta description summary..."
                    rows={3}
                    className="w-full p-2 bg-card border border-border/80 text-xs font-medium rounded-none focus:outline-none focus:border-primary/40 resize-none"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">URL Slug</label>
                    <button
                      type="button"
                      onClick={() => {
                        if (post.title) {
                          handleSlugChange(slugify(post.title));
                        }
                      }}
                      className="text-[9px] font-bold text-purple-600 hover:text-purple-700 transition-colors uppercase tracking-wider cursor-pointer"
                    >
                      Auto Generate
                    </button>
                  </div>
                  <input
                    type="text"
                    value={store.slug}
                    onChange={(e) => handleSlugChange(e.target.value)}
                    placeholder="untitled-post"
                    className="w-full p-2 bg-card border border-border/80 text-xs font-mono font-bold rounded-none focus:outline-none focus:border-primary/40"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Canonical URL</label>
                  <input
                    type="text"
                    value={store.canonicalUrl}
                    onChange={(e) => handleCanonicalUrlChange(e.target.value)}
                    placeholder="https://yourdomain.com/blog/..."
                    className="w-full p-2 bg-card border border-border/80 text-xs font-medium rounded-none focus:outline-none focus:border-primary/40"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Robots Meta Directives</label>
                  <select
                    value={store.robotsMeta}
                    onChange={(e) => handleRobotsMetaChange(e.target.value)}
                    className="w-full p-2 bg-card border border-border/80 text-xs font-medium rounded-none focus:outline-none focus:border-primary/40 cursor-pointer"
                  >
                    <option value="index, follow">Index, Follow (Default)</option>
                    <option value="noindex, follow">Noindex, Follow (Exclude from search, follow links)</option>
                    <option value="index, nofollow">Index, Nofollow (Include in search, hide links)</option>
                    <option value="noindex, nofollow">Noindex, Nofollow (Complete exclusion)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: AI METADATA GENERATOR */}
          {activeTab === 'ai' && (
            <div className="space-y-4">
              <div className="space-y-1.5 p-4 border border-[#a78bfa]/20 bg-[#f5f3ff] dark:bg-[#1e1b4b]/20 text-xs rounded-none">
                <h4 className="font-bold flex items-center gap-1.5 text-purple-700 dark:text-purple-350">
                  <Sparkles className="w-4 h-4 text-purple-500" />
                  AI SEO Metadata Copywriter
                </h4>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Generate fully optimized, search-safe Meta Titles and Meta Descriptions using your active content and focus keyword parameters.
                </p>
              </div>

              <button
                onClick={handleAIApplyMeta}
                disabled={store.isGeneratingMeta || !post.title}
                className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed rounded-none"
              >
                {store.isGeneratingMeta ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Compiling Optimized Metas...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate AI Meta Tags</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* TAB 4: JSON-LD SCHEMA BUILDER */}
          {activeTab === 'schema' && <SchemaEditor />}

          {/* TAB 5: FUZZY INTERNAL LINK SUGGESTIONS */}
          {activeTab === 'linking' && <InternalLinking />}

        </div>
      </div>
    </div>
  );
};

const CheckItem = ({ label, checked = false, warning = false }: { label: string; checked?: boolean; warning?: boolean }) => (
  <div className="flex items-start justify-between gap-3 py-1 px-0.5">
    <div className="flex items-start gap-2.5 min-w-0">
      {checked ? (
        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
      ) : warning ? (
        <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
      ) : (
        <div className="w-3.5 h-3.5 border border-border shrink-0 mt-1 rounded-none" />
      )}
      <span className={`text-xs leading-normal ${checked ? 'text-zinc-400 line-through' : 'text-zinc-700 dark:text-zinc-300 font-medium'}`}>{label}</span>
    </div>
  </div>
);
