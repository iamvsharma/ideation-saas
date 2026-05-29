import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react';

import { 
  Type, Image as ImageIcon, Box, Share2, Table as TableIcon, 
  Layout as LayoutIcon, FileText, Search, Star, MessageSquare, Plus,
  Sparkles, History, TrendingUp, Cpu, Settings, X, MousePointer2, 
  Keyboard, Command, List, ListOrdered, CheckSquare, Quote, 
  Terminal, Divide, Video as VideoIcon, ChevronRight, Palette,
  CaseSensitive as CaseIcon, Wand2, Sliders, Layers, Sun,
  ChevronDown, AtSign, Hash, BookOpen, AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Indent as IndentIcon, Outdent, Columns as ColumnsIcon, MoveHorizontal,
  ChevronUp, Lightbulb, Flame, Book, HelpCircle, Sigma,
  AlertTriangle, CheckCircle, XCircle, Info,
  Type as FontIcon, Ruler as RulerIcon, Link as LinkIcon
} from 'lucide-react';

/**
 * Universal Command Hub - Ultra Premium Explorer
 */
export const CommandList = forwardRef((props: any, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All Commands');
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<any>({
    'Text Highlight': '#fef08a',
    'Text Color': '#000000',
    'Font Weight': 400,
    'Case Transform': 'none',
    'Text Opacity': 1.0,
    'Letter Spacing': '0',
    'Gradient Text': 'linear-gradient(to right, #f97316, #ef4444)',
    'Variable': '{{username}}',
    'Alignment': 'center',
    'Indentation': 'indent',
    'Line Height': '1.5',
    'Paragraph Spacing': { top: '16px', bottom: '16px' },
    'Columns': 2,
    'Text Wrap': 'none',
    'Bullet List': 'disc',
    'Numbered List': 'decimal',
    'Callout': 'info',
    'Font Family': 'Inter',
    'Word Spacing': 'normal',
  });

  const allItems = props.items;
  
  // High-fidelity categories
  const categories = [
    { name: 'All Commands', icon: <Box className="w-4 h-4" />, shortcut: '⌘K' },
    { name: 'Text', icon: <Type className="w-4 h-4" /> },
    { name: 'Formatting', icon: <Box className="w-4 h-4" /> }, // Standard icons
    { name: 'Lists', icon: <List className="w-4 h-4" /> },
    { name: 'Media', icon: <ImageIcon className="w-4 h-4" /> },
    { name: 'Blocks', icon: <Box className="w-4 h-4" /> },
    { name: 'Insert', icon: <Plus className="w-4 h-4" /> },
    { name: 'Advanced', icon: <Sigma className="w-4 h-4" /> },
    { name: 'AI Tools', icon: <Sparkles className="w-4 h-4 text-purple-500" />, badge: 'New' },
    { name: 'Layout', icon: <LayoutIcon className="w-4 h-4" /> },
    { name: 'Tables', icon: <TableIcon className="w-4 h-4" /> },
    { name: 'Layouts', icon: <LayoutIcon className="w-4 h-4" /> },
    { name: 'Embeds', icon: <Share2 className="w-4 h-4" /> },
    { name: 'Widgets', icon: <MessageSquare className="w-4 h-4" /> },
    { name: 'Templates', icon: <FileText className="w-4 h-4" /> },
    { name: 'Shortcuts', icon: <Keyboard className="w-4 h-4" /> },
  ];

  const tabs = ['All', 'Recent', 'Popular', 'Basic', 'Advanced'];

  const filteredItems = allItems.filter((i: any) => {
    if (activeCategory !== 'All Commands' && i.category !== activeCategory) return false;
    // Add tab filtering logic here if needed (Recent/Popular tags)
    return true;
  });

  const selectItem = (index: number) => {
    const item = filteredItems[index];
    if (item) {
      const option = selectedOptions[item.title];
      if (item.title === 'Text Highlight') props.command({ ...item, color: option });
      else if (item.title === 'Text Color') props.command({ ...item, color: option });
      else if (item.title === 'Font Weight') props.command({ ...item, weight: option });
      else if (item.title === 'Case Transform') props.command({ ...item, transform: option });
      else if (item.title === 'Text Opacity') props.command({ ...item, value: option });
      else if (item.title === 'Letter Spacing') props.command({ ...item, spacing: option });
      else if (item.title === 'Gradient Text') props.command({ ...item, gradient: option });
      else if (item.title === 'Variable') props.command({ ...item, variable: option });
      else if (item.title === 'Alignment') props.command({ ...item, align: option });
      else if (item.title === 'Indentation') props.command({ ...item, type: option });
      else if (item.title === 'Line Height') props.command({ ...item, height: option });
      else if (item.title === 'Paragraph Spacing') props.command({ ...item, spacing: option });
      else if (item.title === 'Columns') props.command({ ...item, count: option });
      else if (item.title === 'Text Wrap') props.command({ ...item, float: option });
      else if (item.title === 'Bullet List' || item.title === 'Numbered List') props.command({ ...item, listStyleType: option });
      else if (item.title === 'Callout') props.command({ ...item, type: option });
      else if (item.title === 'Font Family') props.command({ ...item, font: option });
      else if (item.title === 'Word Spacing') props.command({ ...item, spacing: option });
      else props.command(item);
    }
  };

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: { event: KeyboardEvent }) => {
      if (event.key === 'ArrowUp') {
        setSelectedIndex((selectedIndex + filteredItems.length - 1) % filteredItems.length);
        return true;
      }
      if (event.key === 'ArrowDown') {
        setSelectedIndex((selectedIndex + 1) % filteredItems.length);
        return true;
      }
      if (event.key === 'Enter') {
        selectItem(selectedIndex);
        return true;
      }
      return false;
    },
  }));

  const [isAnimate, setIsAnimate] = useState(false);

  useEffect(() => {
    const currentCategoryHasItems = allItems.some((i: any) => i.category === activeCategory);
    if (!currentCategoryHasItems && activeCategory !== 'All Commands' && allItems.length > 0) {
      setActiveCategory('All Commands');
    }
    setSelectedIndex(0);
  }, [props.items]);

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimate(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const activeItem = filteredItems[selectedIndex] || allItems[0];

  return (
    <div className={`bg-white border border-zinc-200 rounded-2xl shadow-[0_30px_90px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col w-[1100px] h-[750px] transition-all duration-150 ease-out transform font-sans ${
      isAnimate ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
    }`}>
      {/* Header Panel */}
      <div className="h-[70px] border-b border-zinc-100 flex items-center px-6 gap-8 bg-white shrink-0">
        <div className="relative w-[280px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Search commands..." 
            className="w-full bg-zinc-50 border-none rounded-lg py-2 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-purple-500/10 transition-all outline-none"
            autoFocus
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-zinc-400">⌘K</span>
        </div>

        <div className="flex items-center gap-1 bg-zinc-50 p-1 rounded-xl">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                activeTab === tab ? 'bg-white text-purple-600 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
            <span>Universal Search</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-[210px] border-r border-zinc-100 bg-zinc-50/20 p-3 overflow-y-auto no-scrollbar shrink-0">
          <div className="space-y-0.5">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-[13px] font-semibold transition-all group ${
                  activeCategory === cat.name 
                    ? 'bg-purple-50 text-purple-700 shadow-sm' 
                    : 'text-zinc-500 hover:bg-zinc-100/80 hover:text-zinc-900'
                }`}
              >
                <div className={`transition-colors ${activeCategory === cat.name ? 'text-purple-600' : 'text-zinc-400 group-hover:text-zinc-600'}`}>
                  {cat.icon}
                </div>
                <span className="flex-1 text-left">{cat.name}</span>
                {cat.badge && (
                  <span className="bg-purple-100 text-purple-600 text-[9px] px-1.5 py-0.5 rounded-full uppercase font-black">
                    {cat.badge}
                  </span>
                )}
                {cat.shortcut && (
                  <span className="text-[10px] text-purple-400 font-bold opacity-60 group-hover:opacity-100">
                    {cat.shortcut}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="mt-8 p-4 bg-purple-50 rounded-2xl border border-purple-100 space-y-3 relative overflow-hidden group cursor-pointer hover:bg-purple-100/50 transition-all">
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
              <Sparkles className="w-16 h-16" />
            </div>
            <div className="flex items-center gap-2 text-purple-600">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-wider">AI Write</span>
            </div>
            <p className="text-[11px] text-purple-800/70 leading-relaxed font-bold">
              Write, improve and generate content using AI.
            </p>
            <div className="flex items-center justify-end">
              <ChevronRight className="w-4 h-4 text-purple-400" />
            </div>
          </div>
        </div>

        {/* Center List */}
        <div className="w-[410px] border-r border-zinc-100 overflow-y-auto p-4 flex flex-col gap-5 scroll-smooth no-scrollbar shrink-0">
          {['Text', 'Formatting', 'Layout', 'Insert', 'Media', 'Blocks', 'Tables', 'Widgets', 'Layouts', 'Templates', 'Advanced'].map(catGroup => {
            const groupItems = filteredItems.filter((i: any) => i.category === catGroup);
            if (groupItems.length === 0) return null;

            return (
              <div key={catGroup} className="space-y-1">
                <h4 className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] px-3 mb-1">{catGroup}</h4>
                {groupItems.map((item: any) => {
                  const globalIndex = filteredItems.indexOf(item);
                  return (
                    <button
                      key={`${item.title}-${item.category}`}
                      onClick={() => selectItem(globalIndex)}
                      onMouseEnter={() => setSelectedIndex(globalIndex)}
                      className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-xl transition-all duration-100 ease-out transform group ${
                        globalIndex === selectedIndex 
                          ? 'bg-purple-50/70 text-purple-700 shadow-sm ring-1 ring-purple-100 translate-x-1' 
                          : 'hover:bg-zinc-50/40 text-zinc-600'
                      }`}
                    >
                      <div className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-2xl text-zinc-800 font-black transition-transform duration-100 ${
                        globalIndex === selectedIndex ? 'scale-105' : ''
                      }`}>
                        {item.icon}
                      </div>
                      <div className="flex flex-col text-left flex-1">
                        <span className="text-sm font-semibold tracking-tight">{item.title}</span>
                        <span className="text-xs text-zinc-400 font-medium leading-tight mt-0.5">{item.description}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        {item.shortcuts && (
                          <div className="flex items-center gap-0.5">
                            {item.shortcuts.map((key: string) => (
                              <span key={key} className="bg-white border border-zinc-200 text-zinc-500 text-[10px] font-black px-1.5 py-0.5 rounded min-w-[18px] text-center shadow-sm">
                                {key}
                              </span>
                            ))}
                          </div>
                        )}
                        <Star className={`w-4 h-4 transition-colors ${globalIndex === selectedIndex ? 'text-amber-400' : 'text-zinc-100 group-hover:text-zinc-300'}`} />
                      </div>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Right Preview Panel */}
        <div className="flex-1 bg-zinc-50/10 p-8 shrink-0 flex flex-col overflow-hidden">
          {activeItem ? (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500 flex flex-col h-full">
              <div className="flex flex-col items-center text-center gap-2 mb-4">
                <div className="w-16 h-16 bg-white border border-zinc-100 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.06)] flex items-center justify-center text-4xl font-semibold text-purple-600">
                  {activeItem.title.charAt(0)}
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-semibold text-zinc-900 tracking-tight leading-none">{activeItem.title}</h3>
                  <p className="text-[12px] text-zinc-500 font-medium px-8 leading-relaxed opacity-70 line-clamp-2">{activeItem.description}</p>
                </div>
              </div>

              <div className="bg-white border border-zinc-100 rounded-3xl p-5 shadow-sm mb-4 flex-1 flex flex-col justify-center min-h-0 overflow-hidden">
                <div className="h-32 bg-zinc-50 rounded-2xl flex flex-col items-center justify-center gap-3 border border-zinc-100 overflow-hidden relative shrink-0">
                  <div className="absolute top-3 left-5 text-[8px] font-black text-zinc-400 uppercase tracking-widest">Visual Archetype</div>
                  
                  {/* Dynamic Preview Switcher */}
                  {activeItem.title === 'Text Highlight' ? (
                    <div className="relative">
                      <div className="absolute inset-0 -rotate-1 scale-x-110 opacity-30 blur-[2px]" style={{ backgroundColor: selectedOptions['Text Highlight'] }} />
                      <div className="relative text-2xl font-black text-zinc-900">Marked Content</div>
                    </div>
                  ) : activeItem.title === 'Text Color' ? (
                    <div className="text-5xl font-black transition-colors" style={{ color: selectedOptions['Text Color'] }}>Aa</div>
                  ) : activeItem.title === 'Font Weight' ? (
                    <div className="text-5xl transition-all" style={{ fontWeight: selectedOptions['Font Weight'] }}>Thickness</div>
                  ) : activeItem.title === 'Case Transform' ? (
                    <div className="text-3xl font-bold transition-all" style={{ textTransform: selectedOptions['Case Transform'] }}>typography</div>
                  ) : activeItem.title === 'Text Opacity' ? (
                    <div className="text-4xl font-black text-zinc-900 transition-opacity" style={{ opacity: selectedOptions['Text Opacity'] }}>Faded Text</div>
                  ) : activeItem.title === 'Letter Spacing' ? (
                    <div className="text-3xl font-black text-zinc-900 transition-all" style={{ letterSpacing: selectedOptions['Letter Spacing'] }}>SPACING</div>
                  ) : activeItem.title === 'Gradient Text' ? (
                    <div className="text-5xl font-black" style={{ 
                      backgroundImage: selectedOptions['Gradient Text'],
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      display: 'inline-block'
                    }}>Gradient</div>
                  ) : activeItem.title === 'Hyperlink' || activeItem.title === 'Email Link' ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="text-blue-500 font-bold underline flex items-center gap-1.5 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">
                        <LinkIcon className="w-3 h-3" /> https://example.com
                      </div>
                    </div>
                  ) : activeItem.title === 'Hashtag' ? (
                    <div className="text-zinc-500 font-black flex items-center gap-1 bg-zinc-100 px-3 py-1.5 rounded-full">
                      <Hash className="w-4 h-4 text-zinc-400" /> ideation
                    </div>
                  ) : activeItem.title === 'Mention User' || activeItem.title === 'Reference Page' ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="text-purple-600 font-bold flex items-center gap-1.5 bg-purple-50 px-4 py-2 rounded-xl border border-purple-100">
                        {activeItem.title === 'Mention User' ? <AtSign className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
                        {activeItem.title === 'Mention User' ? 'Vaibhav' : 'Marketing Plan'}
                      </div>
                    </div>
                  ) : activeItem.title === 'Variable' ? (
                    <div className="text-indigo-600 font-black bg-indigo-50 border border-indigo-200 px-4 py-2 rounded-xl flex items-center gap-2">
                      <Sigma className="w-4 h-4" />
                      {selectedOptions['Variable']}
                    </div>
                  ) : activeItem.title === 'Alignment' ? (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-40 space-y-2">
                        <div className={`h-1.5 w-full bg-zinc-200 rounded-full ${selectedOptions['Alignment'] === 'center' ? 'mx-auto w-3/4' : selectedOptions['Alignment'] === 'right' ? 'ml-auto w-3/4' : ''}`} />
                        <div className={`h-1.5 w-full bg-zinc-100 rounded-full ${selectedOptions['Alignment'] === 'center' ? 'mx-auto w-1/2' : selectedOptions['Alignment'] === 'right' ? 'ml-auto w-1/2' : ''}`} />
                      </div>
                    </div>
                  ) : activeItem.title === 'Indentation' ? (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded bg-zinc-50 border border-zinc-200 flex items-center justify-center">
                        <IndentIcon className="w-5 h-5 text-zinc-400" />
                      </div>
                      <div className="space-y-2 flex-1 pt-2">
                        <div className="h-1.5 w-full bg-zinc-200 rounded-full" />
                        <div className="h-1.5 w-3/4 bg-zinc-100 rounded-full" />
                      </div>
                    </div>
                  ) : activeItem.title === 'Line Height' ? (
                    <div className="flex flex-col gap-2 scale-75">
                      <div className="h-1 w-40 bg-zinc-200 rounded-full" />
                      <div className="h-1 w-40 bg-zinc-200 rounded-full" style={{ marginTop: `${(parseFloat(selectedOptions['Line Height']) - 1) * 20}px` }} />
                      <div className="h-1 w-32 bg-zinc-100 rounded-full" style={{ marginTop: `${(parseFloat(selectedOptions['Line Height']) - 1) * 20}px` }} />
                    </div>
                  ) : activeItem.title === 'Paragraph Spacing' ? (
                    <div className="flex flex-col items-center gap-4">
                      <div className="h-8 w-40 bg-zinc-100 rounded-lg border border-zinc-200 flex items-center justify-center text-[8px] font-black uppercase text-zinc-300">Block A</div>
                      <div className="w-full border-y border-dashed border-purple-200 flex items-center justify-center py-2 bg-purple-50/30 text-[8px] font-black text-purple-400 tracking-widest uppercase">
                        {selectedOptions['Paragraph Spacing'].top} Spacing
                      </div>
                      <div className="h-8 w-40 bg-zinc-100 rounded-lg border border-zinc-200 flex items-center justify-center text-[8px] font-black uppercase text-zinc-300">Block B</div>
                    </div>
                  ) : activeItem.title === 'Columns' ? (
                    <div className="flex gap-4 w-48">
                      {[...Array(selectedOptions['Columns'])].map((_, i) => (
                        <div key={i} className="flex-1 space-y-2">
                          <div className="h-1.5 w-full bg-zinc-200 rounded-full" />
                          <div className="h-1.5 w-full bg-zinc-100 rounded-full" />
                          <div className="h-1.5 w-3/4 bg-zinc-50 rounded-full" />
                        </div>
                      ))}
                    </div>
                  ) : activeItem.title === 'Bullet List' ? (
                    <div className="space-y-2 w-40">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className={`w-1.5 h-1.5 rounded-full bg-zinc-400 ${selectedOptions['Bullet List'] === 'circle' ? 'bg-transparent border border-zinc-400' : selectedOptions['Bullet List'] === 'square' ? 'rounded-none' : ''}`} />
                          <div className={`h-1.5 bg-zinc-200 rounded-full ${i === 0 ? 'w-full' : i === 1 ? 'w-3/4' : 'w-1/2'}`} />
                        </div>
                      ))}
                    </div>
                  ) : activeItem.title === 'Numbered List' ? (
                    <div className="space-y-2 w-40">
                      {['1.', '2.', '3.'].map((label, i) => {
                        const style = selectedOptions['Numbered List'];
                        const text = style === 'lower-alpha' ? ['a.', 'b.', 'c.'][i] : style === 'upper-alpha' ? ['A.', 'B.', 'C.'][i] : style === 'lower-roman' ? ['i.', 'ii.', 'iii.'][i] : label;
                        return (
                          <div key={i} className="flex items-center gap-3">
                            <span className="text-[10px] font-black text-zinc-400 w-4">{text}</span>
                            <div className={`h-1.5 bg-zinc-200 rounded-full ${i === 0 ? 'w-full' : i === 1 ? 'w-3/4' : 'w-1/2'}`} />
                          </div>
                        );
                      })}
                    </div>
                  ) : activeItem.title === 'Checklist' ? (
                    <div className="space-y-2 w-40">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className={`w-3.5 h-3.5 rounded border border-zinc-300 flex items-center justify-center ${i === 0 ? 'bg-emerald-500 border-emerald-500' : 'bg-white'}`}>
                            {i === 0 && <CheckSquare className="w-2.5 h-2.5 text-white" />}
                          </div>
                          <div className={`h-1.5 bg-zinc-200 rounded-full ${i === 0 ? 'w-full opacity-40' : i === 1 ? 'w-3/4' : 'w-1/2'}`} />
                        </div>
                      ))}
                    </div>
                  ) : activeItem.title === 'Toggle List' ? (
                    <div className="space-y-2 w-40">
                      <div className="flex items-center gap-2">
                        <ChevronRight className="w-3 h-3 text-indigo-500 rotate-90" />
                        <div className="h-2 w-24 bg-zinc-300 rounded-full" />
                      </div>
                      <div className="pl-5 space-y-1.5 border-l border-zinc-100">
                        <div className="h-1 w-full bg-zinc-200 rounded-full" />
                        <div className="h-1 w-3/4 bg-zinc-100 rounded-full" />
                      </div>
                    </div>
                  ) : activeItem.title === 'Pull Quote' ? (
                    <div className="flex flex-col items-center gap-2 py-4">
                      <div className="text-4xl text-zinc-100 font-serif absolute top-0 left-0">“</div>
                      <div className="text-base font-black italic text-center px-6 leading-tight text-zinc-900">
                        Design is not just what it looks like and feels like. Design is how it works.
                      </div>
                      <div className="text-[10px] font-bold text-zinc-400 mt-2">— Steve Jobs</div>
                    </div>
                  ) : activeItem.title === 'Callout' ? (
                    <div className={`w-48 p-4 rounded-xl border-l-4 flex gap-3 ${
                      selectedOptions['Callout'] === 'warning' ? 'bg-amber-50 border-amber-400' :
                      selectedOptions['Callout'] === 'success' ? 'bg-emerald-50 border-emerald-400' :
                      selectedOptions['Callout'] === 'error' ? 'bg-rose-50 border-rose-400' :
                      'bg-blue-50 border-blue-400'
                    }`}>
                      {selectedOptions['Callout'] === 'warning' ? <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" /> :
                       selectedOptions['Callout'] === 'success' ? <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> :
                       selectedOptions['Callout'] === 'error' ? <XCircle className="w-4 h-4 text-rose-500 shrink-0" /> :
                       <Info className="w-4 h-4 text-blue-500 shrink-0" />}
                      <div className="space-y-1.5 flex-1">
                        <div className={`h-1 w-full rounded-full ${
                          selectedOptions['Callout'] === 'warning' ? 'bg-amber-200' :
                          selectedOptions['Callout'] === 'success' ? 'bg-emerald-200' :
                          selectedOptions['Callout'] === 'error' ? 'bg-rose-200' :
                          'bg-blue-200'
                        }`} />
                        <div className={`h-1 w-3/4 rounded-full ${
                          selectedOptions['Callout'] === 'warning' ? 'bg-amber-100' :
                          selectedOptions['Callout'] === 'success' ? 'bg-emerald-100' :
                          selectedOptions['Callout'] === 'error' ? 'bg-rose-100' :
                          'bg-blue-100'
                        }`} />
                      </div>
                    </div>
                  ) : activeItem.title === 'Summary / TL;DR' ? (
                    <div className="w-48 bg-zinc-900 rounded-xl p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 blur-2xl rounded-full" />
                      <div className="flex items-center gap-2 mb-3">
                        <Lightbulb className="w-3 h-3 text-amber-400" />
                        <div className="text-[6px] font-black uppercase text-zinc-500 tracking-widest">TL;DR SUMMARY</div>
                      </div>
                      <div className="space-y-1.5">
                        <div className="h-1 w-full bg-zinc-700 rounded-full" />
                        <div className="h-1 w-3/4 bg-zinc-800 rounded-full" />
                      </div>
                    </div>
                  ) : activeItem.title === 'Definition' ? (
                    <div className="w-48 bg-indigo-50/50 rounded-xl p-4 border border-indigo-100">
                      <div className="text-[8px] font-black text-indigo-500 uppercase tracking-wider mb-2">Definition</div>
                      <div className="h-2 w-12 bg-zinc-400 rounded-full mb-3" />
                      <div className="space-y-1.5">
                        <div className="h-1 w-full bg-zinc-300 rounded-full" />
                        <div className="h-1 w-5/6 bg-zinc-200 rounded-full" />
                      </div>
                    </div>
                  ) : activeItem.title === 'FAQ / Q&A' ? (
                    <div className="w-48 bg-white rounded-xl p-4 border border-zinc-100 shadow-sm space-y-4">
                      <div className="flex gap-2">
                        <div className="w-5 h-5 rounded bg-zinc-900 text-white text-[8px] font-black flex items-center justify-center">Q</div>
                        <div className="h-1.5 w-full bg-zinc-300 rounded-full mt-2" />
                      </div>
                      <div className="pl-7 space-y-1.5">
                        <div className="h-1 w-full bg-zinc-100 rounded-full" />
                        <div className="h-1 w-3/4 bg-zinc-50 rounded-full" />
                      </div>
                    </div>
                  ) : activeItem.title === 'Preformatted' ? (
                    <div className="w-40 bg-zinc-50 rounded-xl p-4 border border-zinc-200 font-mono text-[8px] text-zinc-500 leading-relaxed">
                      RAW TEXT PREVIEW<br/>
                      NO FORMATTING<br/>
                      PRESERVED WHITESPACE
                    </div>
                  ) : activeItem.title === 'Text Wrap' ? (
                    <div className="relative w-48 h-24 bg-zinc-50 rounded-xl border border-zinc-100 overflow-hidden p-3">
                      <div className={`w-12 h-12 bg-purple-100 rounded-lg border border-purple-200 absolute ${selectedOptions['Text Wrap'] === 'right' ? 'top-3 right-3' : 'top-3 left-3'} ${selectedOptions['Text Wrap'] === 'none' ? 'relative mx-auto' : ''}`} />
                      <div className="space-y-1.5 pt-1">
                        {[...Array(6)].map((_, i) => (
                          <div key={i} className={`h-1 bg-zinc-200 rounded-full ${selectedOptions['Text Wrap'] === 'none' ? 'w-full' : 'w-3/4'} ${selectedOptions['Text Wrap'] === 'left' ? 'ml-auto' : ''}`} />
                        ))}
                      </div>
                    </div>
                  ) : activeItem.category === 'Tables' ? (
                    <div className="grid grid-cols-3 gap-1.5 w-28">
                      {[...Array(9)].map((_, i) => (
                        <div key={i} className="h-3 bg-zinc-200/50 rounded-sm" />
                      ))}
                    </div>
                  ) : activeItem.title.includes('Heading') ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className={`font-black text-zinc-900 leading-none ${
                        activeItem.title.includes('1') ? 'text-4xl' : 
                        activeItem.title.includes('2') ? 'text-3xl' : 
                        activeItem.title.includes('3') ? 'text-2xl' : 
                        activeItem.title.includes('4') ? 'text-xl' : 
                        activeItem.title.includes('5') ? 'text-lg' : 
                        'text-base'
                      }`}>
                        Aa
                      </div>
                      <div className="w-16 h-1 bg-zinc-300 rounded-full" />
                    </div>
                  ) : activeItem.title === 'Quote' ? (
                    <div className="flex gap-3 items-start w-32">
                      <div className="w-1 h-12 bg-purple-500 rounded-full" />
                      <div className="space-y-2 flex-1 mt-1">
                        <div className="h-1.5 w-full bg-zinc-200 rounded-full" />
                        <div className="h-1.5 w-3/4 bg-zinc-100 rounded-full" />
                      </div>
                    </div>
                  ) : activeItem.title === 'Bold' ? (
                    <div className="text-5xl font-black text-zinc-900 drop-shadow-sm">B</div>
                  ) : activeItem.title === 'Italic' ? (
                    <div className="text-5xl font-black italic text-zinc-900 drop-shadow-sm">I</div>
                  ) : activeItem.title === 'Inline Code' ? (
                    <div className="bg-zinc-100 px-4 py-2 rounded-lg border border-zinc-200 font-mono text-zinc-600 text-lg">
                      const hub = true;
                    </div>
                  ) : activeItem.title === 'Code Block' ? (
                    <div className="w-40 bg-zinc-900 rounded-xl p-3 shadow-lg border border-white/10">
                      <div className="flex gap-1 mb-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      </div>
                      <div className="space-y-1.5 opacity-40">
                        <div className="h-1 w-3/4 bg-purple-400 rounded-full" />
                        <div className="h-1 w-full bg-blue-400 rounded-full" />
                      </div>
                    </div>
                  ) : activeItem.title === 'Font Family' ? (
                    <div className="flex flex-col items-center gap-3">
                      <div className={`text-4xl font-black ${
                        selectedOptions['Font Family'] === 'serif' ? 'font-serif' :
                        selectedOptions['Font Family'] === 'monospace' ? 'font-mono' :
                        'font-sans'
                      } text-zinc-900 transition-all duration-300`}>
                        {selectedOptions['Font Family'].charAt(0).toUpperCase()}
                      </div>
                      <div className="h-1 w-16 bg-zinc-200 rounded-full" />
                    </div>
                  ) : activeItem.title === 'Word Spacing' ? (
                    <div className="w-48 h-24 bg-zinc-50 rounded-xl flex items-center justify-center border border-zinc-100 overflow-hidden px-4">
                      <div className="flex gap-1 items-center">
                        <div className="w-4 h-4 bg-zinc-300 rounded" />
                        <div className="h-0.5 bg-zinc-200 rounded-full transition-all duration-300" 
                             style={{ width: selectedOptions['Word Spacing'] === 'normal' ? '4px' : selectedOptions['Word Spacing'] === '-0.05em' ? '1px' : selectedOptions['Word Spacing'] === '0.1em' ? '12px' : '24px' }} />
                        <div className="w-4 h-4 bg-zinc-300 rounded" />
                        <div className="h-0.5 bg-zinc-200 rounded-full transition-all duration-300" 
                             style={{ width: selectedOptions['Word Spacing'] === 'normal' ? '4px' : selectedOptions['Word Spacing'] === '-0.05em' ? '1px' : selectedOptions['Word Spacing'] === '0.1em' ? '12px' : '24px' }} />
                        <div className="w-4 h-4 bg-zinc-300 rounded" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <div className="text-3xl font-black text-zinc-900/10">
                        {activeItem.icon}
                      </div>
                      <div className="w-16 h-1 bg-zinc-200 rounded-full opacity-60" />
                    </div>
                  )}
                </div>

                <div className="space-y-3 mt-4">
                  {activeItem.title === 'Text Highlight' || activeItem.title === 'Text Color' ? (
                    <div className="space-y-3">
                      <span className="text-[8px] font-black uppercase text-zinc-400 tracking-[0.1em]">Select {activeItem.title === 'Text Highlight' ? 'Marker' : 'Color'}</span>
                      <div className="grid grid-cols-5 gap-2">
                        {activeItem.colors?.map((c: any) => (
                          <button
                            key={c.value}
                            onClick={() => setSelectedOptions({ ...selectedOptions, [activeItem.title]: c.value })}
                            className={`w-8 h-8 rounded-full border-2 transition-all ${
                              selectedOptions[activeItem.title] === c.value ? 'border-purple-500 scale-110 shadow-md' : 'border-white shadow-sm'
                            }`}
                            style={{ backgroundColor: c.value }}
                          />
                        ))}
                      </div>
                    </div>
                  ) : activeItem.title === 'Font Weight' || activeItem.title === 'Font Size' || activeItem.title === 'Text Opacity' || activeItem.title === 'Letter Spacing' || activeItem.title === 'Line Height' || activeItem.title === 'Columns' ? (
                    <div className="space-y-3">
                      <span className="text-[8px] font-black uppercase text-zinc-400 tracking-[0.1em]">Adjust {activeItem.title.split(' ')[activeItem.title.split(' ').length - 1]}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeItem.options?.map((opt: any, i: number) => (
                          <button
                            key={typeof opt === 'object' ? (opt.name || opt.value || i) : opt}
                            onClick={() => setSelectedOptions({ ...selectedOptions, [activeItem.title]: typeof opt === 'object' ? opt.value : opt })}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-black border transition-all ${
                              (typeof opt === 'object' ? selectedOptions[activeItem.title] === opt.value : selectedOptions[activeItem.title] === opt) ? 'bg-purple-600 text-white border-purple-600 shadow-md' : 'bg-white text-zinc-600 border-zinc-200'
                            }`}
                          >
                            {typeof opt === 'object' ? opt.name : opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : activeItem.title === 'Case Transform' || activeItem.title === 'Gradient Text' || activeItem.title === 'Variable' || activeItem.title === 'Alignment' || activeItem.title === 'Indentation' || activeItem.title === 'Text Wrap' || activeItem.title === 'Bullet List' || activeItem.title === 'Numbered List' || activeItem.title === 'Callout' || activeItem.title === 'Font Family' || activeItem.title === 'Word Spacing' ? (
                    <div className="space-y-3">
                      <span className="text-[8px] font-black uppercase text-zinc-400 tracking-[0.1em]">Select {activeItem.title.includes('List') ? 'Style' : activeItem.title === 'Callout' ? 'Variant' : activeItem.title === 'Font Family' ? 'Typeface' : activeItem.title === 'Word Spacing' ? 'Spacing' : activeItem.title.split(' ')[0]}</span>
                      <div className="flex flex-col gap-1.5">
                        {activeItem.options?.map((opt: any) => (
                          <button
                            key={opt.value}
                            onClick={() => setSelectedOptions({ ...selectedOptions, [activeItem.title]: opt.value })}
                            className={`w-full px-4 py-2 rounded-xl text-[11px] font-bold text-left border transition-all flex items-center justify-between ${
                              selectedOptions[activeItem.title] === opt.value ? 'bg-purple-50 text-purple-700 border-purple-200' : 'bg-white text-zinc-600 border-zinc-100 hover:bg-zinc-50'
                            }`}
                          >
                            {opt.name}
                            {selectedOptions[activeItem.title] === opt.value && <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : activeItem.title === 'Paragraph Spacing' ? (
                    <div className="space-y-3">
                      <span className="text-[8px] font-black uppercase text-zinc-400 tracking-[0.1em]">Select Preset</span>
                      <div className="flex flex-col gap-1.5">
                        {activeItem.options?.map((opt: any) => (
                          <button
                            key={opt.name}
                            onClick={() => setSelectedOptions({ ...selectedOptions, [activeItem.title]: opt.value })}
                            className={`w-full px-4 py-2 rounded-xl text-[11px] font-bold text-left border transition-all flex items-center justify-between ${
                              selectedOptions[activeItem.title].top === opt.value.top ? 'bg-purple-50 text-purple-700 border-purple-200' : 'bg-white text-zinc-600 border-zinc-100 hover:bg-zinc-50'
                            }`}
                          >
                            {opt.name}
                            {selectedOptions[activeItem.title].top === opt.value.top && <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <>
                      <span className="text-[8px] font-black uppercase text-zinc-400 tracking-[0.1em]">Example Usage</span>
                      <div className="bg-zinc-50 p-3 rounded-xl border border-dashed border-zinc-200 text-[10px] text-zinc-500 font-medium italic leading-relaxed">
                        "{activeItem.example || 'No example available for this command.'}"
                      </div>
                    </>
                  )}
                </div>
              </div>

              <button 
                onClick={() => selectItem(selectedIndex)}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3.5 rounded-2xl shadow-xl shadow-purple-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2.5 text-sm shrink-0"
              >
                <Plus className="w-4 h-4 stroke-[2.5px]" />
                Apply {activeItem.title}
              </button>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-zinc-400 opacity-60 italic gap-6">
              <div className="w-20 h-20 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-300">
                <MousePointer2 className="w-10 h-10" />
              </div>
              <span className="text-sm font-bold px-12">Select any command from the hub to see a visual preview</span>
            </div>
          )}
        </div>
      </div>

      {/* Footer Quick Insert Bar */}
      <div className="h-[100px] border-t border-zinc-100 bg-zinc-50/50 flex flex-col px-8 py-4 shrink-0 relative overflow-hidden">
        <div className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-4">Quick Block Insertion</div>
        <div className="flex items-center gap-3">
          {[
            { n: 'Image', i: <ImageIcon className="w-4 h-4" /> },
            { n: 'Video', i: <VideoIcon className="w-4 h-4" /> },
            { n: 'Table', i: <TableIcon className="w-4 h-4" /> },
            { n: 'List', i: <List className="w-4 h-4" /> },
            { n: 'Todo', i: <CheckSquare className="w-4 h-4" /> },
            { n: 'Quote', i: <Quote className="w-4 h-4" /> },
            { n: 'Code', i: <Terminal className="w-4 h-4" /> },
            { n: 'Divider', i: <Divide className="w-4 h-4" /> },
          ].map(q => (
            <button key={q.n} className="bg-white border border-zinc-200 rounded-xl px-3.5 py-1.5 flex items-center gap-2.5 text-xs font-semibold text-zinc-700 hover:shadow-lg hover:scale-105 hover:border-purple-200 transition-all">
              <span className="text-purple-600">{q.i}</span> {q.n}
            </button>
          ))}
          <button className="ml-auto flex items-center gap-2 text-zinc-400 text-[10px] font-black uppercase tracking-widest hover:text-zinc-600 transition-colors">
            <TrendingUp className="w-3 h-3" /> All Shortcuts
          </button>
        </div>
        
        <div className="absolute bottom-6 right-10 flex items-center gap-8 text-[9px] font-black text-zinc-300 uppercase tracking-[0.3em] pointer-events-none select-none">
          <div className="flex items-center gap-2"><History className="w-3.5 h-3.5" /> Navigate</div>
          <div className="flex items-center gap-2"><Command className="w-3.5 h-3.5 text-purple-400" /> Select</div>
          <div className="flex items-center gap-2"><X className="w-3.5 h-3.5" /> Close Hub</div>
        </div>
      </div>
    </div>
  );
});

CommandList.displayName = 'CommandList';
