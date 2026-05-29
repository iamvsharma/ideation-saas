'use client';

import React, { useState } from 'react';
import { 
  ChevronLeft, Layout, Home, FileText, BarChart2, 
  Settings, MessageSquare, Plus, X, Edit3, 
  Eye, Save, Send, Sparkles, Bold, Italic, 
  Underline, Strikethrough, Code, Link2, 
  Image as ImageIcon, Video, Table, Quote, 
  List, ListOrdered, MoreHorizontal, CheckCircle2,
  AlertCircle, Search, Info, Tag, MousePointer2,
  Target, Share2, Globe, Clock, ChevronDown
} from 'lucide-react';

export const BlogWorkspace: React.FC = () => {
  const [activeSidebar, setActiveSidebar] = useState<'seo' | 'ai' | 'details' | 'comments'>('seo');
  const [isLeftSidebarOpen, setLeftSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen w-full bg-[#F9FAFB] text-zinc-900 font-sans overflow-hidden">
      {/* Far Left Navigation Rail */}
      <div className="w-[60px] flex flex-col items-center py-4 bg-white border-r border-zinc-200">
        <div className="mb-8">
          <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
            <Home className="w-5 h-5 text-white" />
          </div>
        </div>
        
        <div className="flex flex-col gap-6">
          <NavIcon icon={<Layout className="w-5 h-5" />} active />
          <NavIcon icon={<FileText className="w-5 h-5" />} />
          <NavIcon icon={<BarChart2 className="w-5 h-5" />} />
          <NavIcon icon={<Settings className="w-5 h-5" />} />
          <NavIcon icon={<MessageSquare className="w-5 h-5" />} />
        </div>

        <div className="mt-auto flex flex-col gap-6">
          <NavIcon icon={<Info className="w-5 h-5" />} />
          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-[10px] font-bold text-white uppercase">
            AP
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Top Header */}
        <header className="h-[60px] bg-white border-b border-zinc-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors font-medium text-sm">
              <ChevronLeft className="w-4 h-4" />
              Back to Posts
            </button>
            <div className="h-4 w-px bg-zinc-200 mx-2" />
            <div className="flex items-center gap-2">
              <h1 className="font-semibold text-zinc-900 truncate max-w-[400px]">
                The Ultimate Guide to Building a SaaS in 2024
              </h1>
              <Edit3 className="w-3.5 h-3.5 text-zinc-400 cursor-pointer hover:text-zinc-600" />
            </div>
            <div className="flex items-center gap-2 ml-4">
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[11px] font-bold rounded uppercase tracking-wider">
                Draft
              </span>
              <span className="text-xs text-zinc-400">Saved 2m ago</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <HeaderButton icon={<Eye className="w-4 h-4" />}>Preview</HeaderButton>
            <HeaderButton icon={<Save className="w-4 h-4" />}>Save Draft</HeaderButton>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm">
              Publish
            </button>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Left Sidebar - Content Outline */}
          {isLeftSidebarOpen && (
            <aside className="w-[280px] bg-[#F9FAFB] border-r border-zinc-200 flex flex-col shrink-0">
              <div className="p-5 flex items-center justify-between">
                <h2 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">Content Outline</h2>
                <div className="flex gap-2">
                  <Plus className="w-4 h-4 text-zinc-400 cursor-pointer" />
                  <X className="w-4 h-4 text-zinc-400 cursor-pointer" onClick={() => setLeftSidebarOpen(false)} />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-2 pb-20">
                <OutlineItem label="Introduction" active />
                <OutlineItem label="What is a SaaS?" sub />
                <OutlineItem label="Why SaaS is the Future?" sub />
                
                <OutlineItem label="1. Why Build a SaaS in 2024?" />
                <OutlineItem label="Market Trends" sub status="ready" />
                <OutlineItem label="Key Opportunities" sub status="ready" />
                <OutlineItem label="Challenges to Consider" sub status="todo" />

                <OutlineItem label="2. Planning Your SaaS" />
                <OutlineItem label="Validate Your Idea" sub />
                <OutlineItem label="Define Your MVP" sub />
                <OutlineItem label="Choose the Right Tech Stack" sub />

                <OutlineItem label="3. Building Your SaaS" />
                <OutlineItem label="Frontend Development" sub />
                <OutlineItem label="Backend Development" sub />
                <OutlineItem label="Database Design" sub />
                
                <OutlineItem label="Conclusion" />
              </div>

              <div className="p-4 border-t border-zinc-200">
                <button className="w-full flex items-center justify-between p-3 bg-white border border-zinc-200 rounded-xl text-sm font-medium text-zinc-600 hover:border-zinc-300 transition-all shadow-sm">
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-zinc-200 rounded-md flex items-center justify-center">
                      <Plus className="w-3 h-3" />
                    </div>
                    Add New Section
                  </span>
                  <div className="flex gap-0.5">
                    <div className="w-1 h-1 bg-zinc-300 rounded-full" />
                    <div className="w-1 h-1 bg-zinc-300 rounded-full" />
                    <div className="w-1 h-1 bg-zinc-300 rounded-full" />
                  </div>
                </button>
              </div>
            </aside>
          )}

          {/* Center Editor Canvas */}
          <main className="flex-1 overflow-y-auto bg-white flex flex-col items-center scroll-smooth">
            {/* Editor Toolbar */}
            <div className="w-full max-w-[800px] mt-8 mb-4 flex items-center justify-between p-2 bg-[#F9FAFB] border border-zinc-200 rounded-xl">
              <div className="flex items-center gap-1">
                <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-white rounded-lg transition-all text-sm font-medium text-zinc-700">
                  Heading 1
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                </button>
                <div className="w-px h-4 bg-zinc-200 mx-1" />
                <ToolbarIcon icon={<Bold className="w-4 h-4" />} />
                <ToolbarIcon icon={<Italic className="w-4 h-4" />} />
                <ToolbarIcon icon={<Underline className="w-4 h-4" />} />
                <ToolbarIcon icon={<Strikethrough className="w-4 h-4" />} />
                <ToolbarIcon icon={<Code className="w-4 h-4" />} />
                <div className="w-px h-4 bg-zinc-200 mx-1" />
                <ToolbarIcon icon={<Link2 className="w-4 h-4" />} />
                <ToolbarIcon icon={<ImageIcon className="w-4 h-4" />} />
                <ToolbarIcon icon={<Video className="w-4 h-4" />} />
                <ToolbarIcon icon={<Table className="w-4 h-4" />} />
                <ToolbarIcon icon={<Quote className="w-4 h-4" />} />
                <div className="w-px h-4 bg-zinc-200 mx-1" />
                <ToolbarIcon icon={<List className="w-4 h-4" />} />
                <ToolbarIcon icon={<ListOrdered className="w-4 h-4" />} />
                <ToolbarIcon icon={<MoreHorizontal className="w-4 h-4" />} />
              </div>

              <button className="flex items-center gap-2 px-4 py-1.5 bg-white border border-zinc-200 rounded-lg text-sm font-semibold text-purple-600 shadow-sm hover:shadow-md transition-all">
                <Sparkles className="w-3.5 h-3.5" />
                AI Write
              </button>
            </div>

            {/* Editor Surface */}
            <div className="w-full max-w-[800px] px-12 py-10 space-y-8">
              <h1 className="text-4xl font-extrabold text-zinc-900 tracking-tight leading-tight">
                The Ultimate Guide to Building a SaaS in 2024
              </h1>
              
              <p className="text-lg text-zinc-500 leading-relaxed">
                A complete step-by-step guide to building, launching and scaling a successful SaaS product in 2024 and beyond.
              </p>

              {/* Image Block Mockup */}
              <div className="relative group">
                <div className="aspect-[16/9] bg-gradient-to-br from-purple-100 to-blue-50 rounded-2xl overflow-hidden border border-zinc-100 shadow-xl relative">
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-full h-full bg-zinc-100/50 flex items-center justify-center overflow-hidden">
                         <div className="w-3/4 h-3/4 bg-white rounded-xl shadow-2xl p-6 relative">
                            <div className="flex gap-2 mb-6">
                               <div className="w-3 h-3 rounded-full bg-red-400" />
                               <div className="w-3 h-3 rounded-full bg-amber-400" />
                               <div className="w-3 h-3 rounded-full bg-emerald-400" />
                            </div>
                            <div className="space-y-4">
                               <div className="h-4 w-1/3 bg-zinc-100 rounded-full" />
                               <div className="grid grid-cols-2 gap-4">
                                  <div className="h-24 bg-zinc-50 rounded-lg" />
                                  <div className="h-24 bg-zinc-50 rounded-lg" />
                               </div>
                               <div className="h-32 bg-purple-50 rounded-lg border border-purple-100" />
                            </div>
                            <div className="absolute bottom-4 left-6 right-6">
                               <div className="h-2 w-full bg-zinc-100 rounded-full" />
                            </div>
                         </div>
                      </div>
                   </div>
                   
                   {/* Tool Overlay */}
                   <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="flex bg-white/90 backdrop-blur shadow-lg rounded-lg border border-zinc-200/50 overflow-hidden">
                        <button className="p-2 hover:bg-zinc-100 border-r border-zinc-200"><ImageIcon className="w-4 h-4 text-zinc-600" /></button>
                        <button className="p-2 hover:bg-zinc-100 border-r border-zinc-200"><MousePointer2 className="w-4 h-4 text-zinc-600" /></button>
                        <button className="p-2 hover:bg-zinc-100 border-r border-zinc-200"><Edit3 className="w-4 h-4 text-zinc-600" /></button>
                        <button className="p-2 hover:bg-zinc-100"><X className="w-4 h-4 text-zinc-600" /></button>
                      </div>
                   </div>
                </div>
                <div className="mt-3 text-center">
                  <span className="text-sm text-zinc-400">Add caption (optional)</span>
                </div>
              </div>

              {/* Callout Block */}
              <div className="bg-purple-50 border border-purple-100 rounded-xl p-5 flex items-start gap-4 relative group">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                </div>
                <p className="text-zinc-700 leading-relaxed">
                  Building a SaaS product is one of the most rewarding ways to create a sustainable business in 2024. This guide will walk you through everything you need to know.
                </p>
                <button className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-zinc-400 hover:text-zinc-600">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Content Section */}
              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-4 group relative">
                   <div className="absolute -left-8 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-6 h-6 border border-zinc-200 rounded flex items-center justify-center bg-white cursor-pointer hover:bg-zinc-50">
                        <Plus className="w-3.5 h-3.5 text-zinc-400" />
                      </div>
                   </div>
                   <h2 className="text-3xl font-bold text-zinc-900">1. Why Build a SaaS in 2024?</h2>
                </div>
                
                <p className="text-lg text-zinc-600 leading-relaxed">
                  The SaaS industry continues to grow exponentially, offering immense opportunities for entrepreneurs and businesses.
                </p>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-zinc-900">Market Trends</h3>
                  <p className="text-lg text-zinc-600 leading-relaxed">
                    SaaS adoption is at an all-time high. According to recent reports, the global SaaS market is expected to reach <span className="text-purple-600 font-bold">$720 billion</span> by 2028.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Info Bar */}
            <div className="w-full max-w-[800px] border-t border-zinc-100 py-6 flex items-center justify-between text-xs font-medium text-zinc-400 px-4">
              <div className="flex items-center gap-6">
                <span>Words: <span className="text-zinc-600">1,246</span></span>
                <span>Characters: <span className="text-zinc-600">8,927</span></span>
                <span>Reading Time: <span className="text-zinc-600">6 min</span></span>
              </div>
              <div className="flex items-center gap-2 text-emerald-500">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Auto-saved
              </div>
            </div>
          </main>

          {/* Right Sidebar - Tools */}
          <aside className="w-[320px] bg-white border-l border-zinc-200 flex flex-col shrink-0 overflow-y-auto">
            <div className="flex border-b border-zinc-100">
              <Tab label="SEO" active={activeSidebar === 'seo'} onClick={() => setActiveSidebar('seo')} />
              <Tab label="AI Assistant" active={activeSidebar === 'ai'} onClick={() => setActiveSidebar('ai')} />
              <Tab label="Details" active={activeSidebar === 'details'} onClick={() => setActiveSidebar('details')} />
              <Tab label="Comments" badge="12" active={activeSidebar === 'comments'} onClick={() => setActiveSidebar('comments')} />
              <div className="px-3 flex items-center border-l border-zinc-100">
                <X className="w-4 h-4 text-zinc-400 cursor-pointer" />
              </div>
            </div>

            <div className="p-6 space-y-8 pb-20">
              {/* SEO Score Card */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">SEO Score</h3>
                  <Info className="w-3.5 h-3.5 text-zinc-400" />
                </div>
                <div className="flex items-center gap-6 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                  <div className="relative w-16 h-16">
                    <svg className="w-full h-full" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="16" fill="none" stroke="#E5E7EB" strokeWidth="3" />
                      <circle cx="18" cy="18" r="16" fill="none" stroke="#10B981" strokeWidth="3" strokeDasharray="78, 100" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-lg font-bold text-zinc-900 leading-none">78</span>
                      <span className="text-[8px] text-zinc-400 uppercase">/100</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-zinc-900 mb-1">Good job! 🎉</div>
                    <div className="text-xs text-zinc-500 leading-tight">Your content is well-optimized for search engines.</div>
                    <button className="mt-2 text-xs font-bold text-purple-600 flex items-center gap-1">
                      View full report <Send className="w-3 h-3 rotate-[-45deg]" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Focus Keywords */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Focus Keyword</h3>
                  <Edit3 className="w-3.5 h-3.5 text-zinc-400 cursor-pointer" />
                </div>
                <div className="flex items-center justify-between bg-[#F5F3FF] border border-[#DDD6FE] px-3 py-2 rounded-lg">
                  <span className="text-sm font-medium text-[#7C3AED]">build saas</span>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-zinc-400">1.2%</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                </div>
              </div>

              {/* Google Preview */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Google Preview</h3>
                <div className="space-y-1">
                  <div className="text-[10px] text-zinc-400 truncate">https://yoursite.com/blog/build-saas-2024</div>
                  <div className="text-sm font-medium text-purple-600 hover:underline cursor-pointer line-clamp-2">
                    The Ultimate Guide to Building a SaaS in 2024
                  </div>
                  <div className="text-xs text-zinc-500 line-clamp-2">
                    A complete step-by-step guide to building and scaling a successful SaaS product in 2024.
                  </div>
                </div>
              </div>

              {/* SEO Checklist */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">SEO Checklist</h3>
                  <span className="text-[10px] font-bold text-zinc-400">4 / 6</span>
                </div>
                <div className="space-y-3">
                   <CheckItem label="Focus keyword in title" checked />
                   <CheckItem label="Focus keyword in description" checked />
                   <CheckItem label="Focus keyword in heading" checked />
                   <CheckItem label="Internal links" checked />
                   <CheckItem label="Image alt text" />
                   <CheckItem label="Meta description length" warning />
                </div>
              </div>

              {/* Content Stats */}
              <div className="space-y-4 pt-2">
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Content Stats</h3>
                <div className="grid grid-cols-2 gap-3">
                   <StatBox value="1,246" label="Words" />
                   <StatBox value="8,927" label="Characters" />
                   <StatBox value="6 min" label="Read Time" />
                   <StatBox value="Good" label="Readability" color="emerald" />
                </div>
              </div>
            </div>
          </aside>

          {/* Far Right Sidebar - Icon Bar */}
          <aside className="w-[60px] bg-white border-l border-zinc-200 flex flex-col items-center py-6 gap-6 shrink-0">
             <SideIcon icon={<Settings className="w-5 h-5" />} label="General" />
             <SideIcon icon={<BarChart2 className="w-5 h-5" />} label="SEO" active />
             <SideIcon icon={<Sparkles className="w-5 h-5" />} label="AI Write" />
             <SideIcon icon={<Target className="w-5 h-5" />} label="CTA" />
             <SideIcon icon={<ImageIcon className="w-5 h-5" />} label="Media" />
             <SideIcon icon={<Tag className="w-5 h-5" />} label="Tags" />
          </aside>
        </div>
      </div>
    </div>
  );
};

// Sub-components for better organization
const NavIcon = ({ icon, active = false }: { icon: React.ReactNode; active?: boolean }) => (
  <button className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${active ? 'bg-purple-50 text-purple-600 shadow-sm border border-purple-100' : 'text-zinc-400 hover:text-zinc-600 hover:bg-zinc-50'}`}>
    {icon}
  </button>
);

const HeaderButton = ({ children, icon }: { children: React.ReactNode; icon: React.ReactNode }) => (
  <button className="flex items-center gap-2 px-3 py-2 text-zinc-600 hover:text-zinc-900 font-medium text-sm transition-colors border border-transparent hover:border-zinc-200 rounded-lg">
    {icon}
    {children}
  </button>
);

const OutlineItem = ({ label, active = false, sub = false, status }: { label: string; active?: boolean; sub?: boolean; status?: 'ready' | 'todo' }) => (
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
);

const ToolbarIcon = ({ icon, active = false }: { icon: React.ReactNode; active?: boolean }) => (
  <button className={`p-1.5 rounded-md transition-all ${active ? 'bg-purple-100 text-purple-600' : 'text-zinc-400 hover:text-zinc-900 hover:bg-white'}`}>
    {icon}
  </button>
);

const Tab = ({ label, active, badge, onClick }: { label: string; active: boolean; badge?: string; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`
      flex-1 px-4 py-4 text-[11px] font-bold uppercase tracking-wider relative transition-all
      ${active ? 'text-purple-600' : 'text-zinc-400 hover:text-zinc-600'}
    `}
  >
    <span className="flex items-center justify-center gap-1.5">
      {label}
      {badge && <span className="text-[9px] bg-zinc-100 text-zinc-500 px-1 rounded">{badge}</span>}
    </span>
    {active && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600 shadow-[0_-2px_8px_rgba(124,58,237,0.3)]" />}
  </button>
);

const CheckItem = ({ label, checked = false, warning = false }: { label: string; checked?: boolean; warning?: boolean }) => (
  <div className="flex items-center justify-between gap-3 group">
    <div className="flex items-center gap-2.5 min-w-0">
      {checked ? (
        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
      ) : warning ? (
        <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
      ) : (
        <div className="w-4 h-4 border border-zinc-200 rounded-full shrink-0" />
      )}
      <span className={`text-xs ${checked ? 'text-zinc-500' : 'text-zinc-700 font-medium'} truncate`}>{label}</span>
    </div>
    {checked && <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />}
    {!checked && warning && <div className="w-1.5 h-1.5 border border-zinc-300 rounded-full shrink-0" />}
    {!checked && !warning && <X className="w-3.5 h-3.5 text-red-500 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />}
  </div>
);

const StatBox = ({ value, label, color = 'zinc' }: { value: string; label: string; color?: 'zinc' | 'emerald' }) => (
  <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-100 flex flex-col gap-1">
    <span className={`text-sm font-bold ${color === 'emerald' ? 'text-emerald-600' : 'text-zinc-900'}`}>{value}</span>
    <span className="text-[10px] text-zinc-400 font-medium">{label}</span>
  </div>
);

const SideIcon = ({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) => (
  <div className="flex flex-col items-center gap-1 group cursor-pointer">
    <div className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${active ? 'bg-purple-50 text-purple-600 border border-purple-100 shadow-sm' : 'text-zinc-400 hover:text-zinc-900 hover:bg-zinc-50'}`}>
      {icon}
    </div>
    <span className={`text-[9px] font-bold uppercase tracking-tighter ${active ? 'text-purple-600' : 'text-zinc-300 group-hover:text-zinc-500'}`}>{label}</span>
  </div>
);
