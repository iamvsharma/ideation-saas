'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Plus, X, GripVertical, ChevronsDown, ChevronsUp } from 'lucide-react';
import { useEditorContext } from '../context/EditorContext';
import { SectionItem } from './types';

// Import sub-components
import { WritingCockpit } from './components/WritingCockpit';
import { OutlineSearch } from './components/OutlineSearch';
import { OutlineH2Item } from './components/OutlineH2Item';
import { OutlineH3Item } from './components/OutlineH3Item';
import { EmptyState } from './components/EmptyState';

export const EditorLeftSidebar = ({ onHide }: { onHide?: () => void }) => {
  const { editor } = useEditorContext();
  const [sections, setSections] = useState<SectionItem[]>([]);
  const [activeHeadingPos, setActiveHeadingPos] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());

  // Parse headings and active heading from the Tiptap editor dynamically on update/selection
  useEffect(() => {
    if (!editor) return;

    const updateOutline = () => {
      // 1. Gather all headings in a flat list
      const flatHeadings: { text: string; level: number; pos: number; nodeSize: number }[] = [];
      editor.state.doc.descendants((node, pos) => {
        if (node.type.name === 'heading') {
          flatHeadings.push({
            text: node.textContent || '',
            level: Number(node.attrs.level) || 2,
            pos,
            nodeSize: node.nodeSize,
          });
          return false; // Skip traversing children of the heading block
        }
        return true;
      });

      // 2. Compute word counts for each heading and build the section tree
      const sectionList: SectionItem[] = [];
      let currentSection: SectionItem | null = null;

      flatHeadings.forEach((heading, i) => {
        const start = heading.pos + heading.nodeSize;
        const end = (i < flatHeadings.length - 1) ? flatHeadings[i + 1].pos : editor.state.doc.content.size;
        
        // Count words in the body text range of this heading
        const textContent = editor.state.doc.textBetween(start, end, ' ');
        const wordCount = textContent.trim() ? textContent.trim().split(/\s+/).filter(Boolean).length : 0;

        if (heading.level === 2) {
          // It's a main section (H2)
          currentSection = {
            text: heading.text,
            level: heading.level,
            pos: heading.pos,
            nodeSize: heading.nodeSize,
            wordCount,
            subSections: [],
          };
          sectionList.push(currentSection);
        } else if (heading.level > 2) {
          // It's a sub-section
          const subSec = {
            text: heading.text,
            level: heading.level,
            pos: heading.pos,
            nodeSize: heading.nodeSize,
            wordCount,
          };
          
          if (currentSection) {
            currentSection.subSections.push(subSec);
          } else {
            // H3 without a parent H2
            currentSection = {
              text: '',
              level: 2,
              pos: -1,
              nodeSize: 0,
              wordCount: 0,
              subSections: [subSec],
            };
            sectionList.push(currentSection);
          }
        }
      });

      setSections(sectionList);
    };

    // Initial load
    updateOutline();

    // Listen to updates
    editor.on('update', updateOutline);
    
    return () => {
      editor.off('update', updateOutline);
    };
  }, [editor]);

  // Listen to scroll events & selection changes to update the active heading highlight (Scroll-Spy)
  useEffect(() => {
    if (!editor || sections.length === 0) return;

    // Flatten sections to list of all active headings to search for visible element
    const allHeadings: { pos: number }[] = [];
    sections.forEach(s => {
      if (s.pos !== -1) allHeadings.push({ pos: s.pos });
      s.subSections.forEach(sub => allHeadings.push({ pos: sub.pos }));
    });

    if (allHeadings.length === 0) return;

    const scrollContainer = editor.view.dom.closest('main') || window;

    const handleScroll = () => {
      let activeHeading: { pos: number } | null = null;

      for (const heading of allHeadings) {
        const domNode = editor.view.nodeDOM(heading.pos);
        if (domNode instanceof HTMLElement) {
          const rect = domNode.getBoundingClientRect();
          // If the heading has scrolled past or is near the top of the viewport (within 160px of top)
          if (rect.top <= 160) {
            activeHeading = heading;
          } else {
            break;
          }
        }
      }

      if (activeHeading) {
        setActiveHeadingPos(activeHeading.pos);
      } else if (allHeadings.length > 0) {
        setActiveHeadingPos(allHeadings[0].pos);
      }
    };

    const handleSelectionUpdate = () => {
      const { selection } = editor.state;
      const { $from } = selection;
      let activeHeading: { pos: number } | null = null;

      for (let i = allHeadings.length - 1; i >= 0; i--) {
        if (allHeadings[i].pos <= $from.pos) {
          activeHeading = allHeadings[i];
          break;
        }
      }
      
      if (activeHeading) {
        setActiveHeadingPos(activeHeading.pos);
      }
    };

    // Initial check
    handleScroll();

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    editor.on('selectionUpdate', handleSelectionUpdate);

    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
      editor.off('selectionUpdate', handleSelectionUpdate);
    };
  }, [editor, sections]);

  // Click handler to scroll to and focus heading
  const handleHeadingClick = (pos: number) => {
    if (!editor || pos === -1) return;
    
    // Focus editor and place selection at the heading start position
    editor.chain()
      .focus()
      .setTextSelection(pos + 1)
      .scrollIntoView()
      .run();
  };

  // Add heading/section helper
  const handleAddHeading = (level: number = 2) => {
    if (!editor) return;

    editor.chain()
      .focus()
      .insertContent([
        {
          type: 'heading',
          attrs: { level },
          content: [{ type: 'text', text: level === 2 ? 'New Section' : 'New Sub-section' }]
        },
        {
          type: 'paragraph',
          content: []
        }
      ])
      .scrollIntoView()
      .run();
  };

  // Add sub-section immediately following a specific parent heading
  const handleAddSubSection = (parentPos: number, parentSize: number) => {
    if (!editor) return;
    editor.chain()
      .focus()
      .insertContentAt(parentPos + parentSize, [
        {
          type: 'heading',
          attrs: { level: 3 },
          content: [{ type: 'text', text: 'New Sub-section' }]
        },
        {
          type: 'paragraph',
          content: []
        }
      ])
      .scrollIntoView()
      .run();
  };

  // Delete heading/section helper
  const handleDeleteHeading = (pos: number, nodeSize: number) => {
    if (!editor) return;
    editor.chain()
      .focus()
      .deleteRange({ from: pos, to: pos + nodeSize })
      .run();
  };

  // Move H2 section up or down in the document
  const handleMoveSection = (sIndex: number, direction: 'up' | 'down') => {
    if (!editor || filteredSections.length === 0) return;
    
    const targetSection = filteredSections[sIndex];
    const mainIndex = sections.findIndex(s => s.pos === targetSection.pos);
    if (mainIndex === -1) return;

    const targetMainIndex = direction === 'up' ? mainIndex - 1 : mainIndex + 1;
    if (targetMainIndex < 0 || targetMainIndex >= sections.length) return;

    const currentSec = sections[mainIndex];
    const destSec = sections[targetMainIndex];

    const currentStart = currentSec.pos;
    const currentEnd = (mainIndex < sections.length - 1) ? sections[mainIndex + 1].pos : editor.state.doc.content.size;

    const destStart = destSec.pos;
    const destEnd = (targetMainIndex < sections.length - 1) ? sections[targetMainIndex + 1].pos : editor.state.doc.content.size;

    const sectionSlice = editor.state.doc.slice(currentStart, currentEnd);

    if (direction === 'up') {
      editor.view.dispatch(
        editor.state.tr
          .delete(currentStart, currentEnd)
          .insert(destStart, sectionSlice.content)
      );
    } else {
      editor.view.dispatch(
        editor.state.tr
          .insert(destEnd, sectionSlice.content)
          .delete(currentStart, currentEnd)
      );
    }

    editor.commands.focus();
  };

  // Toggle collapsed section set
  const toggleSection = (text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCollapsedSections(prev => {
      const next = new Set(prev);
      if (next.has(text)) {
        next.delete(text);
      } else {
        next.add(text);
      }
      return next;
    });
  };

  // Filter sections by search text query
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return sections;

    return sections.map(section => {
      const matchesSection = section.text.toLowerCase().includes(searchQuery.toLowerCase());
      const filteredSubs = section.subSections.filter(sub => 
        sub.text.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      if (matchesSection || filteredSubs.length > 0) {
        return {
          ...section,
          subSections: filteredSubs
        };
      }
      return null;
    }).filter(Boolean) as SectionItem[];
  }, [sections, searchQuery]);

  // Helper to sum the word count of a parent section (H2 + its H3 sub-sections)
  const getSectionTotalWords = (section: SectionItem) => {
    let total = section.wordCount;
    section.subSections.forEach(sub => {
      total += sub.wordCount;
    });
    return total;
  };

  // Check if all expandable sections are collapsed
  const areAllCollapsed = useMemo(() => {
    const h2Sections = sections.filter(s => s.pos !== -1 && s.subSections.length > 0);
    if (h2Sections.length === 0) return false;
    return h2Sections.every(s => collapsedSections.has(s.text));
  }, [sections, collapsedSections]);

  const handleToggleAllSections = () => {
    const h2Sections = sections.filter(s => s.pos !== -1 && s.subSections.length > 0);
    if (h2Sections.length === 0) return;

    if (areAllCollapsed) {
      // Expand all
      setCollapsedSections(new Set());
    } else {
      // Collapse all
      const allTexts = new Set<string>();
      h2Sections.forEach(s => allTexts.add(s.text));
      setCollapsedSections(allTexts);
    }
  };

  const hasSections = sections.length > 0;

  return (
    <div className="h-full flex flex-col bg-[#F9FAFB]">
      {/* Title Header */}
      <div className="p-5 pb-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-purple-500 rounded-none animate-pulse" />
          <h2 className="text-[11px] font-black text-zinc-400 uppercase tracking-[0.2em]">Content Outline</h2>
        </div>
        <div className="flex gap-2">
          {sections.some(s => s.subSections.length > 0) && (
            <button
              onClick={handleToggleAllSections}
              className="text-zinc-450 hover:text-zinc-900 transition-colors cursor-pointer"
              title={areAllCollapsed ? "Expand All Sections" : "Collapse All Sections"}
            >
              {areAllCollapsed ? (
                <ChevronsDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronsUp className="w-3.5 h-3.5" />
              )}
            </button>
          )}
          <button 
            onClick={() => handleAddHeading(2)}
            title="Add Section"
            className="p-1 hover:bg-zinc-100 rounded text-zinc-450 hover:text-zinc-900 transition-colors shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          {onHide && (
            <button 
              onClick={onHide}
              title="Close Sidebar"
              className="p-1 hover:bg-zinc-100 rounded text-zinc-450 hover:text-zinc-900 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Writing Stats Widget */}
      <WritingCockpit />

      {/* Filter / Search Bar */}
      {hasSections && (
        <OutlineSearch value={searchQuery} onChange={setSearchQuery} />
      )}

      {/* Main Outline Area */}
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {!hasSections ? (
          <EmptyState type="no-headings" onAddHeading={() => handleAddHeading(2)} />
        ) : filteredSections.length === 0 ? (
          <EmptyState type="no-search-results" />
        ) : (
          <div className="w-full flex-1 overflow-y-auto px-4 pb-20 space-y-3.5 no-scrollbar">
            {filteredSections.map((section, sIndex) => {
              const isSectionActive = section.pos === activeHeadingPos;
              const isCollapsed = collapsedSections.has(section.text);
              const sectionTotalWords = getSectionTotalWords(section);

              return (
                <div key={`${section.pos}-${sIndex}`} className="space-y-1">
                  {/* H2 parent header */}
                  <OutlineH2Item
                    section={section}
                    sIndex={sIndex}
                    isSectionActive={isSectionActive}
                    isCollapsed={isCollapsed}
                    sectionTotalWords={sectionTotalWords}
                    isFirst={sIndex === 0}
                    isLast={sIndex === filteredSections.length - 1}
                    onHeadingClick={handleHeadingClick}
                    onToggleCollapse={toggleSection}
                    onMoveSection={handleMoveSection}
                    onAddSubSection={handleAddSubSection}
                    onDeleteHeading={handleDeleteHeading}
                  />

                  {/* Children (H3+ nested sub-sections) */}
                  {section.subSections.length > 0 && !isCollapsed && (
                    <div className="ml-6 pl-3 border-l border-zinc-200/60 space-y-1.5 mt-1 mb-2 relative">
                      {section.subSections.map((sub, subIndex) => {
                        const isSubActive = sub.pos === activeHeadingPos;

                        return (
                          <OutlineH3Item
                            key={`${sub.pos}-${subIndex}`}
                            sub={sub}
                            subIndex={subIndex}
                            isSubActive={isSubActive}
                            onHeadingClick={handleHeadingClick}
                            onDeleteHeading={handleDeleteHeading}
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer action */}
      <div className="p-4 border-t border-zinc-100 bg-white shrink-0">
        <button 
          onClick={() => handleAddHeading(2)}
          className="w-full flex items-center justify-between p-2.5 bg-white hover:bg-zinc-50 border border-zinc-200 rounded-none text-xs font-bold text-zinc-700 shadow-sm hover:shadow transition-all group cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Plus className="w-3.5 h-3.5 text-purple-600 group-hover:scale-110 transition-transform" />
            <span>Add New Section</span>
          </div>
          <GripVertical className="w-3.5 h-3.5 text-zinc-300 group-hover:text-zinc-450 transition-colors" />
        </button>
      </div>
    </div>
  );
};
