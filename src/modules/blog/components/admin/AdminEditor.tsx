'use client';

import React from 'react';
import { usePostEditor } from '../../hooks/use-post-editor';
import { BlogPost } from '../../types';
import { BlogEditor } from '../BlogEditor';
import { Save, Globe, Eye, Settings, Image as ImageIcon, Sparkles } from 'lucide-react';

interface AdminEditorProps {
  initialPost?: Partial<BlogPost>;
  onSave: (post: Partial<BlogPost>) => Promise<void>;
}

export const AdminEditor: React.FC<AdminEditorProps> = ({ initialPost, onSave }) => {
  const { post, updateField, isDirty } = usePostEditor(initialPost);
  const [activeTab, setActiveTab] = React.useState<'content' | 'seo' | 'settings'>('content');
  const [isSaving, setIsSaving] = React.useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave(post);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8 space-y-8">
      {/* Header Actions */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveTab('content')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'content' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            Content
          </button>
          <button 
            onClick={() => setActiveTab('seo')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'seo' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            SEO & Social
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'settings' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            Settings
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 text-zinc-500 hover:text-zinc-100 transition-colors">
            <Eye className="w-5 h-5" />
          </button>
          <button
            onClick={handleSave}
            disabled={!isDirty || isSaving}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-semibold rounded-xl transition-all duration-200"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          {activeTab === 'content' && (
            <>
              <input
                type="text"
                value={post.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="Post Title"
                className="w-full bg-transparent text-4xl font-bold text-zinc-100 outline-none placeholder:text-zinc-700"
              />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between text-zinc-500 border-b border-zinc-900 pb-2">
                  <span className="text-xs font-mono uppercase">Body Content</span>
                  <button className="flex items-center gap-1.5 text-xs hover:text-blue-400 transition-colors">
                    <Sparkles className="w-3.5 h-3.5" />
                    AI Optimize
                  </button>
                </div>
                <BlogEditor
                  content={post.content || ''}
                  onChange={(html) => updateField('content', html)}
                  placeholder="Tell your story..."
                />
              </div>
            </>
          )}

          {activeTab === 'seo' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
              <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-2xl space-y-6">
                <h3 className="text-lg font-semibold text-zinc-100">Search Preview</h3>
                <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-900 space-y-1">
                  <div className="text-blue-400 text-xl font-medium truncate">{post.seo?.title || post.title || 'Untitled Post'}</div>
                  <div className="text-emerald-500 text-sm truncate">yoursaas.com/blog/{post.slug || '...'}</div>
                  <div className="text-zinc-500 text-sm line-clamp-2">{post.seo?.description || post.excerpt || 'No description provided yet...'}</div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-zinc-500 uppercase">Meta Title</label>
                    <input 
                      type="text"
                      value={post.seo?.title || ''}
                      onChange={(e) => updateField('seo', { ...post.seo, title: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-zinc-200 outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-zinc-500 uppercase">Meta Description</label>
                    <textarea 
                      value={post.seo?.description || ''}
                      onChange={(e) => updateField('seo', { ...post.seo, description: e.target.value })}
                      rows={3}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-zinc-200 outline-none focus:border-blue-500 transition-colors resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-2xl space-y-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
              <Settings className="w-4 h-4" />
              Publishing
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Status</label>
                <select 
                  value={post.status}
                  onChange={(e) => updateField('status', e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-300 outline-none"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="scheduled">Scheduled</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Slug</label>
                <input 
                  type="text"
                  value={post.slug}
                  onChange={(e) => updateField('slug', e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-300 outline-none font-mono text-xs"
                />
              </div>
            </div>
          </div>

          <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-2xl space-y-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
              <ImageIcon className="w-4 h-4" />
              Featured Image
            </h3>
            <div className="aspect-[16/9] bg-zinc-950 border-2 border-dashed border-zinc-900 rounded-xl flex flex-col items-center justify-center text-zinc-600 hover:text-zinc-400 hover:border-zinc-800 transition-all cursor-pointer">
              {post.coverImage ? (
                <img src={post.coverImage} className="w-full h-full object-cover rounded-xl" />
              ) : (
                <>
                  <ImageIcon className="w-8 h-8 mb-2" />
                  <span className="text-xs">Upload Cover</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
