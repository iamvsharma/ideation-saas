'use client';

import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { BlogPost } from '../../../types';
import { Editor } from '@tiptap/react';

interface EditorStats {
  wordCount: number;
  charCount: number;
  readTime: number;
}

interface SEOAnalysis {
  score: number;
  checklist: {
    label: string;
    completed: boolean;
    warning?: boolean;
  }[];
}

interface EditorContextType {
  post: Partial<BlogPost>;
  editor: Editor | null;
  setEditor: (editor: Editor | null) => void;
  updateField: (field: string, value: any) => void;
  isDirty: boolean;
  isSaving: boolean;
  setIsSaving: (val: boolean) => void;
  // Advanced Derived State
  stats: EditorStats;
  seo: SEOAnalysis;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export function EditorProvider({ 
  children, 
  initialPost = {} 
}: { 
  children: React.ReactNode; 
  initialPost?: Partial<BlogPost>;
}) {
  const [post, setPost] = useState<Partial<BlogPost>>(initialPost);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Local stats state (debounced)
  const [stats, setStats] = useState<EditorStats>({ wordCount: 0, charCount: 0, readTime: 0 });
  const [seo, setSeo] = useState<SEOAnalysis>({ score: 0, checklist: [] });

  const updateField = useCallback((field: string, value: any) => {
    setPost((prev) => ({ ...prev, [field]: value }));
    setIsDirty(true);
  }, []);

  // Derived State Analysis Logic
  useEffect(() => {
    if (!editor) return;

    const analyzeContent = () => {
      const text = editor.getText();
      const html = editor.getHTML();
      
      // 1. Calculate Stats
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const chars = text.length;
      const readingTime = Math.ceil(words / 200); // Average 200 wpm

      setStats({ wordCount: words, charCount: chars, readTime: readingTime });

      // 2. Simple SEO Analysis
      const title = post.title || '';
      const checklist = [
        { label: 'Focus keyword in title', completed: title.toLowerCase().includes('saas') },
        { label: 'Content length (> 300 words)', completed: words > 300 },
        { label: 'Has images', completed: html.includes('<img') },
        { label: 'Has headings', completed: html.includes('<h2') || html.includes('<h3') },
        { label: 'Meta description length', completed: (post.seo?.description?.length || 0) > 120, warning: (post.seo?.description?.length || 0) < 50 }
      ];

      const completedCount = checklist.filter(item => item.completed).length;
      const score = Math.round((completedCount / checklist.length) * 100);

      setSeo({ score, checklist });
    };

    // Debounce the analysis to 500ms to keep editor typing smooth
    const timeoutId = setTimeout(analyzeContent, 500);
    
    return () => clearTimeout(timeoutId);
  }, [editor, editor?.getText(), post.title, post.seo?.description]);

  const value = useMemo(() => ({
    post,
    editor,
    setEditor,
    updateField,
    isDirty,
    isSaving,
    setIsSaving,
    stats,
    seo
  }), [post, editor, isDirty, isSaving, updateField, stats, seo]);

  return (
    <EditorContext.Provider value={value}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditorContext() {
  const context = useContext(EditorContext);
  if (context === undefined) {
    throw new Error('useEditorContext must be used within an EditorProvider');
  }
  return context;
}
