'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, FileText, Folder, Hash, Users, 
  BarChart3, Activity, Percent, Sparkles, MousePointerClick, 
  Mail, Target, Share2, Settings, Sliders, Cpu, 
  Plus, Bell, Search, ChevronDown, Menu, X, ArrowRight, Brain
} from 'lucide-react';
import { ThemeProvider } from '@/design-system/components';

interface SidebarItem {
  name: string;
  href: string;
  icon: React.ReactNode;
}

interface SidebarGroup {
  title: string;
  items: SidebarItem[];
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const menuGroups: SidebarGroup[] = [
    {
      title: 'Content',
      items: [
        { name: 'Blog Posts', href: '/admin/blog', icon: <FileText className="w-4 h-4" /> },
        { name: 'Categories', href: '/admin/categories', icon: <Folder className="w-4 h-4" /> },
        { name: 'Tags', href: '/admin/tags', icon: <Hash className="w-4 h-4" /> },
        { name: 'Authors', href: '/admin/authors', icon: <Users className="w-4 h-4" /> },
      ],
    },
    {
      title: 'Analytics',
      items: [
        { name: 'Overview', href: '/admin/analytics/overview', icon: <BarChart3 className="w-4 h-4" /> },
        { name: 'Traffic', href: '/admin/analytics/traffic', icon: <Activity className="w-4 h-4" /> },
        { name: 'Engagement', href: '/admin/analytics/engagement', icon: <Percent className="w-4 h-4" /> },
        { name: 'SEO', href: '/admin/analytics/seo', icon: <Sparkles className="w-4 h-4" /> },
      ],
    },
    {
      title: 'Growth',
      items: [
        { name: 'CTAs', href: '/admin/growth/ctas', icon: <MousePointerClick className="w-4 h-4" /> },
        { name: 'Newsletter', href: '/admin/growth/newsletter', icon: <Mail className="w-4 h-4" /> },
        { name: 'Leads', href: '/admin/growth/leads', icon: <Target className="w-4 h-4" /> },
        { name: 'Social Sharing', href: '/admin/growth/social', icon: <Share2 className="w-4 h-4" /> },
      ],
    },
    {
      title: 'Settings',
      items: [
        { name: 'Blog Settings', href: '/admin/settings/blog', icon: <Settings className="w-4 h-4" /> },
        { name: 'SEO Settings', href: '/admin/settings/seo', icon: <Sliders className="w-4 h-4" /> },
        { name: 'Integrations', href: '/admin/settings/integrations', icon: <Cpu className="w-4 h-4" /> },
      ],
    },
  ];

  const notifications = [
    { id: 1, text: 'New subscriber alex@example.com', time: '1d ago' },
    { id: 2, text: 'Post updated: How AI is Revolutionizing SaaS', time: '5h ago' },
    { id: 3, text: 'New post published successfully', time: '2h ago' },
  ];

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-zinc-50/50 flex text-zinc-900 font-sans selection:bg-purple-100 selection:text-purple-900">
      
      {/* 1. Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-40 bg-white border-r border-zinc-200/80 flex flex-col justify-between transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-0 -translate-x-full md:w-20 md:translate-x-0'
        }`}
      >
        <div className="flex flex-col flex-1 overflow-y-auto no-scrollbar py-6 px-4">
          {/* Logo Header */}
          <div className="flex items-center gap-2 px-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-purple-600 flex items-center justify-center shadow-md shadow-purple-500/20 shrink-0">
              <Brain className="w-5 h-5 text-white" />
            </div>
            {sidebarOpen && (
              <span className="font-bold text-lg tracking-tight text-zinc-900">
                SaaS<span className="text-purple-600">Starter</span>
              </span>
            )}
          </div>

          {/* Dashboard Main Link */}
          <Link 
            href="/admin"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 mb-6 ${
              pathname === '/admin' 
                ? 'bg-purple-50 text-purple-700 shadow-sm shadow-purple-100' 
                : 'text-zinc-500 hover:text-zinc-950 hover:bg-zinc-50'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            {sidebarOpen && <span>Dashboard</span>}
          </Link>

          {/* Grouped Menu List */}
          <nav className="space-y-6">
            {menuGroups.map((group) => (
              <div key={group.title} className="space-y-2">
                {sidebarOpen ? (
                  <h3 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest px-3">
                    {group.title}
                  </h3>
                ) : (
                  <div className="h-px bg-zinc-150 mx-2" />
                )}
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        title={!sidebarOpen ? item.name : undefined}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          isActive 
                            ? 'bg-zinc-100 text-zinc-950 font-bold' 
                            : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50'
                        }`}
                      >
                        <div className={`shrink-0 ${isActive ? 'text-zinc-950' : 'text-zinc-400'}`}>
                          {item.icon}
                        </div>
                        {sidebarOpen && <span>{item.name}</span>}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom Banner Section */}
        {sidebarOpen ? (
          <div className="p-4 border-t border-zinc-100 bg-zinc-50/50 m-4 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl -mr-6 -mt-6 transition-all group-hover:scale-125" />
            <div className="flex items-start gap-3 relative z-10">
              <div className="p-2 bg-purple-100 text-purple-700 rounded-xl">
                <Sparkles className="w-4 h-4 animate-pulse" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-zinc-800 leading-none">AI Assistant</span>
                <span className="text-[10px] text-zinc-400 mt-1 truncate">Generate ideas & outlines</span>
                <Link 
                  href="/admin/blog/new" 
                  className="flex items-center gap-1 text-[10px] font-bold text-purple-600 hover:text-purple-700 mt-2 transition-colors"
                >
                  Create post <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 border-t border-zinc-100 flex justify-center">
            <Link 
              href="/admin/blog/new"
              className="p-2 bg-purple-100 text-purple-700 rounded-full hover:bg-purple-200 transition-colors"
              title="AI Content Assistant"
            >
              <Sparkles className="w-4 h-4" />
            </Link>
          </div>
        )}
      </aside>

      {/* 2. Main Page Shell Wrapper */}
      <div 
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${
          sidebarOpen ? 'pl-64' : 'pl-0 md:pl-20'
        }`}
      >
        
        {/* Top Header */}
        <header className="sticky top-0 z-30 h-16 bg-white/80 backdrop-blur-md border-b border-zinc-200/80 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Global Search */}
            <div className="relative max-w-md w-full hidden md:block">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                placeholder="Search posts, categories, authors..."
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl pl-10 pr-12 py-2 text-sm focus:outline-none focus:border-zinc-300 focus:bg-white transition-all font-medium text-zinc-700 placeholder:text-zinc-400"
              />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 bg-white border border-zinc-200 text-zinc-400 font-mono text-[9px] rounded-md shadow-sm pointer-events-none select-none">
                ⌘K
              </kbd>
            </div>
          </div>

          {/* Action Tools */}
          <div className="flex items-center gap-4">
            
            {/* New Post CTA Button */}
            <Link 
              href="/admin/blog/new"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl transition-all shadow-sm shadow-purple-500/10 hover:shadow-md cursor-pointer hover:-translate-y-0.5"
            >
              <Plus className="w-4 h-4" />
              New Post
            </Link>

            {/* Notifications panel */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfileDropdown(false);
                }}
                className="p-2 rounded-xl border border-zinc-200 text-zinc-500 hover:text-zinc-950 hover:bg-zinc-50 relative transition-all cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-rose-500 border-2 border-white rounded-full flex items-center justify-center text-[8px] font-bold text-white">
                  3
                </span>
              </button>

              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setShowNotifications(false)} />
                  <div className="absolute right-0 mt-2 w-80 bg-white border border-zinc-200 rounded-2xl shadow-xl py-2 z-40 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-100">
                      <span className="text-xs font-bold text-zinc-900">Notifications</span>
                      <button className="text-[10px] font-bold text-purple-600 hover:text-purple-700">Mark all as read</button>
                    </div>
                    <div className="divide-y divide-zinc-50">
                      {notifications.map((n) => (
                        <div key={n.id} className="px-4 py-3 hover:bg-zinc-50/50 transition-colors flex flex-col">
                          <span className="text-xs text-zinc-700 font-medium">{n.text}</span>
                          <span className="text-[10px] text-zinc-400 mt-1">{n.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowProfileDropdown(!showProfileDropdown);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-3 text-left p-1 pr-3 border border-zinc-200 rounded-full hover:bg-zinc-50 transition-all cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-xs font-bold text-purple-700 border border-purple-200">
                  JD
                </div>
                <div className="hidden lg:flex flex-col min-w-0">
                  <span className="text-xs font-bold text-zinc-900 leading-none truncate">John Doe</span>
                  <span className="text-[9px] text-zinc-400 mt-0.5 leading-none">Admin</span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400 shrink-0 hidden lg:block" />
              </button>

              {showProfileDropdown && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setShowProfileDropdown(false)} />
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-zinc-200 rounded-2xl shadow-xl py-2 z-40 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-2 border-b border-zinc-100 flex flex-col">
                      <span className="text-xs font-bold text-zinc-900">John Doe</span>
                      <span className="text-[10px] text-zinc-400 truncate">john.doe@example.com</span>
                    </div>
                    <Link href="/admin/profile" className="block px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 font-medium">My Profile</Link>
                    <Link href="/admin/settings/blog" className="block px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 font-medium">System Settings</Link>
                    <div className="h-px bg-zinc-100 my-1" />
                    <button className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 font-medium">Log out</button>
                  </div>
                </>
              )}
            </div>

          </div>
        </header>

        {/* Page Content Panel */}
        <div className="flex-1">
          {children}
        </div>

      </div>

    </div>
    </ThemeProvider>
  );
}
