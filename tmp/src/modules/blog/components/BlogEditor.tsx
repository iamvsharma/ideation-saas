'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useEditorContext } from './editor/context/EditorContext';

const BlogEditorCore = dynamic(
  () => import('./editor/core/Editor').then((mod) => mod.BlogEditorCore),
  { ssr: false }
);

interface BlogEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
  editable?: boolean;
}

/**
 * Workspace Wrapper for the Blog Editor
 * Connects the Core Editor to the App's Context.
 */
export const BlogEditor: React.FC<BlogEditorProps> = ({ 
  content, 
  onChange, 
  placeholder, 
  editable = true 
}) => {
  const { setEditor } = useEditorContext();

  return (
    <div className="relative w-full">
      <BlogEditorCore
        content={content}
        onChange={onChange}
        placeholder={placeholder}
        editable={editable}
        showToolbar={false} // Toolbar is managed by EditorCanvas in this workspace
        onEditorInit={setEditor}
      />
    </div>
  );
};
