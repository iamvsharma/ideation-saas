'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Search, Sun, Moon, Github, Laptop, Smartphone, Tablet, Menu, X,
  Layers, Play, Check, ChevronDown, MessageSquare, AlertCircle, Sparkles
} from 'lucide-react';

const COMPONENT_LIST = [
  { name: 'Box', category: 'Layout', desc: 'Generic layout primitive' },
  { name: 'Flex', category: 'Layout', desc: 'Flexbox containers' },
  { name: 'Grid', category: 'Layout', desc: 'CSS Grid containers' },
  { name: 'Stack', category: 'Layout', desc: 'Vertical/Horizontal flow alignment' },
  { name: 'Inline', category: 'Layout', desc: 'Wrapping inline-flex flows' },
  { name: 'Container', category: 'Layout', desc: 'Centered content constraints' },
  { name: 'Spacer', category: 'Layout', desc: 'Custom layout padding offsets' },
  { name: 'Divider', category: 'Layout', desc: 'Visual thematic breaks' },
  { name: 'Heading', category: 'Typography', desc: 'Document hierarchy headers' },
  { name: 'Text', category: 'Typography', desc: 'Configurable body spans/labels' },
  { name: 'Button', category: 'Form Controls', desc: 'Actions & loading states' },
  { name: 'Input', category: 'Form Controls', desc: 'Text entries' },
  { name: 'Select', category: 'Form Controls', desc: 'Dropdown selectors' },
  { name: 'Checkbox', category: 'Form Controls', desc: 'Binary controls' },
  { name: 'Switch', category: 'Form Controls', desc: 'Toggle sliders' },
  { name: 'Avatar', category: 'Data Display', desc: 'Profile symbols/images' },
  { name: 'Badge', category: 'Data Display', desc: 'Tags & metadata indicators' },
  { name: 'Card', category: 'Data Display', desc: 'Grouped structural containers' },
  { name: 'Alert', category: 'Overlays & Feedback', desc: 'Status notification bars' },
  { name: 'Dialog', category: 'Overlays & Feedback', desc: 'Modal overlay panels' },
  { name: 'Tooltip', category: 'Overlays & Feedback', desc: 'Interactive element labels' }
];

export default function AcmeUILayout({ children }: { children: React.ReactNode }) {
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});

  const toggleCategory = (category: string) => {
    setCollapsedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Prevent hydration errors
  useEffect(() => {
    setMounted(true);
  }, []);

  // CMD+K shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus input when search palette is opened
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 80);
    }
  }, [isSearchOpen]);

  if (!mounted) return null;

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const SIDEBAR_ITEMS: Record<string, { name: string; description: string; href?: string; badge?: string }[]> = {
    'Getting Started': [
      { name: 'Introduction', description: 'Vision, Community', href: '/acme-ui/introduction#vision' },
      { name: 'Installation', description: 'Package Setup', href: '/acme-ui/introduction#installation' },
      { name: 'Styling & Configuration', description: 'Tailwind & theme setup', href: '/acme-ui/introduction#styling-configuration' },
      { name: 'Playground', description: 'Interactive Code Editor', href: '/acme-ui#playground', badge: 'New' }
    ],
    'Layout': [
      { name: 'Box', description: 'Generic layout primitive', href: '/acme-ui/box' },
      { name: 'Flex', description: 'Flexbox containers' },
      { name: 'Grid', description: 'CSS Grid containers' },
      { name: 'Stack', description: 'Vertical/Horizontal flow alignment' },
      { name: 'Inline', description: 'Wrapping inline-flex flows' },
      { name: 'Container', description: 'Centered content constraints' },
      { name: 'Spacer', description: 'Custom layout padding offsets' },
      { name: 'Divider', description: 'Visual thematic breaks' }
    ],
    'Typography': [
      { name: 'Heading', description: 'Document hierarchy headers' },
      { name: 'Text', description: 'Configurable body spans/labels' }
    ],
    'Form Controls': [
      { name: 'Button', description: 'Actions & loading states' },
      { name: 'Input', description: 'Text entries' },
      { name: 'Select', description: 'Dropdown selectors' },
      { name: 'Checkbox', description: 'Binary controls' },
      { name: 'Switch', description: 'Toggle sliders' }
    ],
    'Data Display': [
      { name: 'Avatar', description: 'Profile symbols/images' },
      { name: 'Badge', description: 'Tags & metadata indicators' },
      { name: 'Card', description: 'Grouped structural containers' }
    ],
    'Overlays & Feedback': [
      { name: 'Alert', description: 'Status notification bars' },
      { name: 'Dialog', description: 'Modal overlay panels' },
      { name: 'Tooltip', description: 'Interactive element labels' }
    ],
    'Theming': [
      { name: 'Design Tokens', description: 'Color grids, Spacings', href: '/acme-ui/introduction#design-tokens' },
      { name: 'Theme Customization', description: 'White-label styling rules', href: '/acme-ui/introduction#theme-customization' }
    ]
  };

  const filteredComponents = COMPONENT_LIST.filter(comp =>
    comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    comp.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    comp.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-200">

      {/* 1. Global Navigation Top Header */}
      <header className="sticky top-0 z-45 w-full border-b border-zinc-200 bg-white/80 dark:border-zinc-800 dark:bg-zinc-900/80 backdrop-blur-md">
        <div className="w-full pl-2 pr-[5px] h-16 flex items-center justify-between gap-4">

          {/* Logo & Version Selector */}
          <div className="flex items-center gap-6">
            <button
              className="md:hidden p-2 -ml-2 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Brand Logo */}
            <Link href="/acme-ui" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-md shadow-indigo-500/20 text-white font-black text-sm tracking-tighter">
                A
              </div>
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-zinc-50 dark:to-zinc-300 bg-clip-text text-transparent">
                Acme UI
              </span>
            </Link>

            {/* Version Badge Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 bg-zinc-100 dark:bg-zinc-800 rounded-full transition-all">
                v1.0.0
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <div className="absolute left-0 mt-1 hidden group-hover:block w-32 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-xl py-1 text-xs text-zinc-600 dark:text-zinc-300">
                <button className="w-full text-left px-3 py-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-medium">v1.0.0 (Latest)</button>
                <button className="w-full text-left px-3 py-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-800 opacity-60">v0.9.8</button>
                <button className="w-full text-left px-3 py-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-800 opacity-60">v0.8.0</button>
              </div>
            </div>
          </div>

          {/* Center Search Input Box */}
          <div className="flex-1 max-w-md hidden md:block">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="w-full h-10 px-3 flex items-center justify-between text-left text-sm text-zinc-400 dark:text-zinc-500 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 rounded-xl transition-all shadow-inner"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-zinc-400 dark:text-zinc-500" />
                <span>Search components...</span>
              </div>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 font-mono text-[10px] font-bold text-zinc-500 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Right Toolbar Actions */}
          <div className="flex items-center">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="md:hidden p-2 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all"
              aria-label="Toggle theme"
            >
              {resolvedTheme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all"
            >
              <Github className="w-5 h-5" />
            </a>

            <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 flex items-center justify-center font-bold text-xs text-zinc-700 dark:text-zinc-400">
              A
            </div>
          </div>

        </div>
      </header>

      {/* 2. Page Content Layout Container */}
      <div className="flex-1 w-full flex items-start relative pl-2 pr-[5px]">

        {/* Left Sticky Sidebar Menu (Large Screen) */}
        <aside className="w-64 h-[calc(100vh-4rem)] sticky top-16 hidden md:block border-r border-zinc-200 dark:border-zinc-800 overflow-y-auto px-4 py-8">
          <nav className="space-y-6">
            {Object.entries(SIDEBAR_ITEMS).map(([section, items]) => {
              const isCollapsed = collapsedCategories[section];
              return (
                <div key={section} className="space-y-1.5">
                  <button
                    onClick={() => toggleCategory(section)}
                    className="w-full flex items-center justify-between px-3 py-1 text-[11px] font-bold text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors duration-150 text-left"
                  >
                    <span>{section}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 transition-transform duration-200 ${isCollapsed ? '-rotate-90' : ''}`} />
                  </button>
                  {!isCollapsed && (
                    <ul className="space-y-0.5">
                      {items.map((item) => {
                        const isPageActive = item.href && (pathname === item.href || (item.href !== '/acme-ui' && pathname.startsWith(item.href)));
                        return (
                          <li key={item.name}>
                            {item.href ? (
                              <Link
                                href={item.href}
                                className={`flex flex-col items-start px-3 py-2 rounded-lg transition-all ${isPageActive
                                  ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400'
                                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-200'
                                  }`}
                              >
                                <div className="flex items-center justify-between w-full">
                                  <span className="text-xs font-semibold">{item.name}</span>
                                  {item.badge && (
                                    <span className="px-1.5 py-0.5 text-[9px] font-bold bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400 rounded-md">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                {item.description && (
                                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5 font-normal leading-normal">
                                    {item.description}
                                  </span>
                                )}
                              </Link>
                            ) : (
                              <button
                                onClick={() => {
                                  setIsSearchOpen(true);
                                  setSearchQuery(item.name);
                                }}
                                className="w-full flex flex-col items-start px-3 py-2 rounded-lg text-left text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-200 transition-all"
                              >
                                <span className="text-xs font-semibold">{item.name}</span>
                                {item.description && (
                                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5 font-normal leading-normal">
                                    {item.description}
                                  </span>
                                )}
                              </button>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Flyout Sidebar Menu Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex animate-fade-in">
            <div
              className="fixed inset-0 bg-zinc-900/60 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-72 max-w-[85vw] h-full bg-white dark:bg-zinc-900 p-6 flex flex-col gap-6 overflow-y-auto border-r border-zinc-200 dark:border-zinc-805 shadow-2xl animate-in slide-in-from-left duration-250">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-lg tracking-tight">Acme UI</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-zinc-500 hover:text-zinc-800 dark:text-zinc-450 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsSearchOpen(true);
                  }}
                  className="w-full h-10 px-3 flex items-center gap-2 text-left text-sm text-zinc-400 dark:text-zinc-500 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl"
                >
                  <Search className="w-4 h-4 text-zinc-400" />
                  <span>Search components...</span>
                </button>
              </div>

              <nav className="space-y-6">
                {Object.entries(SIDEBAR_ITEMS).map(([section, items]) => {
                  const isCollapsed = collapsedCategories[section];
                  return (
                    <div key={section} className="space-y-1">
                      <button
                        onClick={() => toggleCategory(section)}
                        className="w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-bold text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors duration-150 text-left"
                      >
                        <span>{section}</span>
                        <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 transition-transform duration-200 ${isCollapsed ? '-rotate-90' : ''}`} />
                      </button>
                      {!isCollapsed && (
                        <ul className="space-y-0.5">
                          {items.map((item) => {
                            const isPageActive = item.href && pathname === item.href;
                            return (
                              <li key={item.name}>
                                <Link
                                  href={item.href || '#'}
                                  onClick={() => {
                                    if (!item.href) {
                                      setMobileMenuOpen(false);
                                      setIsSearchOpen(true);
                                      setSearchQuery(item.name);
                                    } else {
                                      setMobileMenuOpen(false);
                                    }
                                  }}
                                  className={`flex flex-col items-start px-3 py-2 rounded-lg transition-all ${isPageActive
                                    ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400'
                                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-200'
                                    }`}
                                >
                                  <div className="flex items-center justify-between w-full">
                                    <span className="text-xs font-semibold">{item.name}</span>
                                    {item.badge && (
                                      <span className="px-1.5 py-0.5 text-[9px] font-bold bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400 rounded-md">
                                        {item.badge}
                                      </span>
                                    )}
                                  </div>
                                  {item.description && (
                                    <span className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5 font-normal leading-normal">
                                      {item.description}
                                    </span>
                                  )}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </nav>
            </div>
          </div>
        )}

        {/* Render child pages */}
        <div className="flex-1 min-w-0">
          {children}
        </div>

      </div>

      {/* 5. INTERACTIVE CMD+K SEARCH COMMAND PALETTE OVERLAY */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
          <div
            className="fixed inset-0 bg-zinc-950/60 backdrop-blur-xs"
            onClick={() => {
              setIsSearchOpen(false);
              setSearchQuery('');
            }}
          />

          <div className="relative w-full max-w-lg mx-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[350px]">

            <div className="flex items-center gap-3 px-4 border-b border-zinc-200 dark:border-zinc-800 h-12 shrink-0">
              <Search className="w-5 h-5 text-zinc-400 dark:text-zinc-500" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search components or documentation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 text-sm bg-transparent border-0 outline-hidden focus:ring-0 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400"
              />
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery('');
                }}
                className="p-1 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-2">
              {filteredComponents.length > 0 ? (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest px-3 py-1">
                    Components ({filteredComponents.length})
                  </div>
                  {filteredComponents.map((comp) => (
                    <button
                      key={comp.name}
                      onClick={() => {
                        alert(`Viewing component: ${comp.name}\n${comp.desc}`);
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all group"
                    >
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                          {comp.name}
                        </div>
                        <div className="text-[10px] text-zinc-400 max-w-[340px] truncate">
                          {comp.desc}
                        </div>
                      </div>
                      <span className="text-[9px] font-bold bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full text-zinc-500 uppercase tracking-wider">
                        {comp.category}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center space-y-2">
                  <AlertCircle className="w-8 h-8 text-zinc-400 mx-auto" />
                  <div className="text-xs font-bold text-zinc-500">No results found for "{searchQuery}"</div>
                  <p className="text-[10px] text-zinc-400 max-w-[240px] mx-auto leading-normal">
                    Try searching for layout primitives like "Box", "Flex", or "Grid".
                  </p>
                </div>
              )}
            </div>

            <div className="h-9 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 px-4 flex items-center justify-between text-[10px] text-zinc-400 select-none shrink-0">
              <div className="flex items-center gap-3">
                <span><kbd className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded border border-zinc-200 dark:border-zinc-700">↑↓</kbd> Navigate</span>
                <span><kbd className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded border border-zinc-200 dark:border-zinc-700">Enter</kbd> Select</span>
              </div>
              <span><kbd className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded border border-zinc-200 dark:border-zinc-700">ESC</kbd> Close</span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
