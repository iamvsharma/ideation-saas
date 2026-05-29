'use client';

import React, { useState } from 'react';
import { X, Monitor, Tablet, Smartphone, Calendar, Clock, ArrowLeft } from 'lucide-react';
import { useEditorContext } from '../context/EditorContext';
import { BlogCTA } from '../../public/BlogCTA';
import { NewsletterSignup } from '../../public/NewsletterSignup';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({ isOpen, onClose }) => {
  const { post, stats } = useEditorContext();
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  if (!isOpen) return null;

  // Simple reading time estimation
  const readingTime = stats.readTime || 1;

  // Simulated content parts (matching public page splitting)
  const contentParts = (post.content || '').split('</h2>');
  const hasMultipleParts = contentParts.length > 1;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-zinc-950/95 backdrop-blur-md animate-in fade-in duration-200">
      {/* Control Bar */}
      <header className="h-[64px] border-b border-zinc-800 px-6 flex items-center justify-between bg-zinc-900/50 text-white shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors font-bold text-xs uppercase tracking-wider cursor-pointer bg-transparent border-none outline-none"
          >
            <ArrowLeft className="w-4 h-4" />
            Exit Preview
          </button>
          <div className="h-4 w-px bg-zinc-800" />
          <span className="text-[10px] font-black uppercase bg-purple-500/20 text-purple-300 px-2 py-0.5 tracking-wider border border-purple-500/30">
            Live Preview Mode
          </span>
        </div>

        {/* Device Switchers */}
        <div className="flex items-center bg-zinc-900 border border-zinc-800 p-1">
          <button
            onClick={() => setDevice('desktop')}
            className={`p-2 cursor-pointer transition-colors border-none outline-none ${device === 'desktop' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            title="Desktop View"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDevice('tablet')}
            className={`p-2 cursor-pointer transition-colors border-none outline-none ${device === 'tablet' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            title="Tablet View"
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDevice('mobile')}
            className={`p-2 cursor-pointer transition-colors border-none outline-none ${device === 'mobile' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            title="Mobile View"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>

        <button 
          onClick={onClose}
          className="p-1.5 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none outline-none"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      {/* Viewport Area */}
      <div className="flex-1 flex items-center justify-center p-6 bg-zinc-900/30 overflow-hidden">
        <div 
          className={`h-full transition-all duration-300 ease-out overflow-y-auto no-scrollbar bg-zinc-950 shadow-2xl border border-zinc-800 ${
            device === 'desktop' 
              ? 'w-full max-w-[1280px]' 
              : device === 'tablet' 
              ? 'w-[768px] max-h-[1024px]' 
              : 'w-[375px] max-h-[750px]'
          }`}
        >
          {/* Simulated Public Blog View */}
          <article className="min-h-full text-zinc-100 pt-16 pb-20 px-6 md:px-12 relative overflow-x-hidden">
            {/* Background Ambient Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-blue-500/5 blur-[100px] rounded-full -z-10 pointer-events-none" />

            <div className="max-w-3xl mx-auto">
              <header className="mb-12">
                {post.categories && post.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.categories.map((cat: string) => (
                      <span key={cat} className="px-2 py-0.5 bg-purple-500/10 text-purple-400 text-[9px] font-black uppercase tracking-wider border border-purple-500/20">
                        {cat}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-6 text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-6 font-mono">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(post.publishedAt || post.createdAt || new Date()).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    {readingTime} min read
                  </div>
                </div>

                <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
                  {post.title || 'Untitled Post'}
                </h1>

                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 overflow-hidden shadow-xl" />
                  <div className="text-left">
                    <div className="text-xs font-bold text-zinc-200">Founding Team</div>
                    <div className="text-[10px] text-zinc-500 font-medium">Expert Insights</div>
                  </div>
                </div>
              </header>

              {/* Main Content Area */}
              <div className="w-full">
                {hasMultipleParts ? (
                  <>
                    <div 
                      className="prose prose-invert prose-zinc max-w-none prose-sm md:prose-base
                      prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight 
                      prose-p:text-zinc-400 prose-p:leading-relaxed 
                      prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
                      prose-strong:text-zinc-100 prose-code:text-blue-300
                      prose-img:rounded-none prose-img:border prose-img:border-zinc-800"
                      dangerouslySetInnerHTML={{ __html: contentParts[0] + '</h2>' }} 
                    />
                    <div className="my-8">
                      <BlogCTA variant="middle" />
                    </div>
                    <div 
                      className="prose prose-invert prose-zinc max-w-none prose-sm md:prose-base
                      prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight 
                      prose-p:text-zinc-400 prose-p:leading-relaxed 
                      prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
                      prose-strong:text-zinc-100 prose-code:text-blue-300
                      prose-img:rounded-none prose-img:border prose-img:border-zinc-800"
                      dangerouslySetInnerHTML={{ __html: contentParts.slice(1).join('</h2>') }} 
                    />
                  </>
                ) : (
                  <div 
                    className="prose prose-invert prose-zinc max-w-none prose-sm md:prose-base
                    prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight 
                    prose-p:text-zinc-400 prose-p:leading-relaxed 
                    prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
                    prose-strong:text-zinc-100 prose-code:text-blue-300
                    prose-img:rounded-none prose-img:border prose-img:border-zinc-800"
                    dangerouslySetInnerHTML={{ __html: post.content || '<p class="text-zinc-500 italic">No content written yet...</p>' }} 
                  />
                )}
              </div>

              {/* Tags List */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-12 mb-8">
                  {post.tags.map((tag: string) => (
                    <span key={tag} className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 text-[10px] uppercase tracking-wider font-bold text-zinc-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Newsletter & Footer mock */}
              <div className="mt-16 pt-8 border-t border-zinc-900">
                <NewsletterSignup />
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
