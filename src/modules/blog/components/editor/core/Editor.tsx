'use client';

import React, { useState, useEffect } from 'react';
import { useEditor, EditorContent, Editor } from '@tiptap/react';
import { FloatingMenu } from '@tiptap/react/menus';
import { BubbleMenu } from './BubbleMenu';
import { getExtensions } from './extensions';
import { Toolbar } from './Toolbar';
import { 
  Plus, Heading1, Heading2, Heading3, List, Quote, 
  ImageIcon, Code, AlignLeft, AlignCenter, AlignRight, 
  Hash, Type, Bold, Italic, Strikethrough, Link as LinkIcon
} from 'lucide-react';
import './blog-editor.css';
import 'katex/dist/katex.min.css';

interface BlogEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
  editable?: boolean;
  showToolbar?: boolean;
  onEditorInit?: (editor: Editor) => void;
}

/**
 * Production-ready Core Blog Editor Component with comprehensive block tools
 */
export const BlogEditorCore: React.FC<BlogEditorProps> = ({ 
  content, 
  onChange, 
  placeholder = 'Start writing your masterpiece...', 
  editable = true,
  showToolbar = true,
  onEditorInit
}) => {
  const [isPlusOpen, setIsPlusOpen] = useState(false);

  const editor = useEditor({
    extensions: getExtensions(placeholder),
    content,
    editable,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-zinc max-w-none focus:outline-none min-h-[500px] text-lg leading-relaxed text-zinc-900 selection:bg-purple-100 prose-h1:text-4xl prose-h1:font-extrabold prose-h2:text-3xl prose-h2:font-bold prose-h3:text-2xl prose-h3:font-bold prose-p:text-lg prose-p:leading-relaxed',
      },
    },
  });

  useEffect(() => {
    if (editor && onEditorInit) {
      onEditorInit(editor);
    }
  }, [editor, onEditorInit]);

  useEffect(() => {
    if (!editor || content === editor.getHTML()) return;
    editor.commands.setContent(content, { emitUpdate: false });
  }, [content, editor]);

  if (!editor) return null;

  return (
    <div className="w-full flex flex-col">
      {/* Grouped Toolbar - Conditional */}
      {editable && showToolbar && <Toolbar editor={editor} />}

      {/* Dynamic Floating Menu (Plus Menu) */}
      {editor && <BubbleMenu editor={editor} />}
      {editor && (
        <FloatingMenu 
          editor={editor} 
          options={{ 
            placement: 'left', 
            offset: 50,
            flip: false,
          }}
          shouldShow={({ state }) => {
            const { selection } = state;
            const { $from } = selection;
            return $from.parent.content.size === 0 && $from.parent.type.name === 'paragraph';
          }}
        >
          <div className="relative group/plus">
            <button 
              onClick={() => setIsPlusOpen(!isPlusOpen)}
              className={`w-8 h-8 border border-zinc-200 rounded-full flex items-center justify-center bg-white shadow-sm hover:border-zinc-400 transition-all ${isPlusOpen ? 'rotate-45 text-purple-600 border-purple-200 shadow-md' : 'text-zinc-400 opacity-0 group-hover/plus:opacity-100'}`}
            >
              <Plus className="w-4 h-4" />
            </button>

            {isPlusOpen && (
              <div className="absolute left-10 top-0 w-72 bg-white border border-zinc-200 rounded-2xl shadow-2xl p-2 animate-in fade-in zoom-in-95 duration-200 z-50 max-h-[400px] overflow-y-auto no-scrollbar">
                 <div className="text-[10px] font-bold text-zinc-400 px-3 py-2 uppercase tracking-widest sticky top-0 bg-white z-10">Insert Block</div>
                 
                 <PlusMenuItem 
                   icon={<Heading1 className="w-4 h-4 text-zinc-900" />} 
                   label="Heading 1" 
                   sub="Large section title"
                   onClick={() => { editor.chain().focus().toggleHeading({ level: 1 }).run(); setIsPlusOpen(false); }}
                 />
                 <PlusMenuItem 
                   icon={<Heading2 className="w-4 h-4 text-zinc-900" />} 
                   label="Heading 2" 
                   sub="Medium section title"
                   onClick={() => { editor.chain().focus().toggleHeading({ level: 2 }).run(); setIsPlusOpen(false); }}
                 />
                 <PlusMenuItem 
                   icon={<Heading3 className="w-4 h-4 text-zinc-900" />} 
                   label="Heading 3" 
                   sub="Small section title"
                   onClick={() => { editor.chain().focus().toggleHeading({ level: 3 }).run(); setIsPlusOpen(false); }}
                 />
                 <PlusMenuItem 
                   icon={<Hash className="w-4 h-4 text-zinc-900" />} 
                   label="Other Headings (H4-H6)" 
                   sub="Deeper hierarchy"
                   onClick={() => { editor.chain().focus().toggleHeading({ level: 4 }).run(); setIsPlusOpen(false); }}
                 />
                 
                 <div className="h-px bg-zinc-100 my-1 mx-2" />
                 
                 <PlusMenuItem 
                   icon={<List className="w-4 h-4 text-zinc-900" />} 
                   label="Bullet List" 
                   sub="Simple bulleted list"
                   onClick={() => { editor.chain().focus().toggleBulletList().run(); setIsPlusOpen(false); }}
                 />
                 <PlusMenuItem 
                   icon={<Quote className="w-4 h-4 text-zinc-900" />} 
                   label="Quote" 
                   sub="Capture a quote"
                   onClick={() => { editor.chain().focus().toggleBlockquote().run(); setIsPlusOpen(false); }}
                 />
                 <PlusMenuItem 
                   icon={<Code className="w-4 h-4 text-zinc-900" />} 
                   label="Code Block" 
                   sub="Code with syntax highlighting"
                   onClick={() => { editor.chain().focus().toggleCodeBlock().run(); setIsPlusOpen(false); }}
                 />
                 <PlusMenuItem 
                   icon={<ImageIcon className="w-4 h-4 text-zinc-900" />} 
                   label="Image" 
                   sub="Upload from local"
                   onClick={() => { 
                      const url = window.prompt('Enter image URL');
                      if (url) editor.chain().focus().setImage({ src: url }).run();
                      setIsPlusOpen(false); 
                   }}
                 />

                 <div className="h-px bg-zinc-100 my-1 mx-2" />
                 
                 <PlusMenuItem 
                   icon={<AlignLeft className="w-4 h-4 text-zinc-900" />} 
                   label="Align Left" 
                   sub="Standard left alignment"
                   onClick={() => { editor.chain().focus().setTextAlign('left').run(); setIsPlusOpen(false); }}
                 />
                 <PlusMenuItem 
                   icon={<AlignCenter className="w-4 h-4 text-zinc-900" />} 
                   label="Align Center" 
                   sub="Centered text"
                   onClick={() => { editor.chain().focus().setTextAlign('center').run(); setIsPlusOpen(false); }}
                 />
              </div>
            )}
          </div>
        </FloatingMenu>
      )}

      {/* Editor Surface */}
      <div 
        className="cursor-text pt-4 blog-editor-surface" 
        onClick={() => editor.chain().focus().run()}
      >
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};

const PlusMenuItem = ({ icon, label, sub, onClick }: { icon: React.ReactNode; label: string; sub: string; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center gap-3 p-2 hover:bg-zinc-50 rounded-xl transition-all group text-left"
  >
    <div className="w-10 h-10 bg-zinc-50 group-hover:bg-white border border-zinc-100 rounded-lg flex items-center justify-center shadow-sm shrink-0">
      {icon}
    </div>
    <div className="flex flex-col min-w-0">
      <span className="text-sm font-bold text-zinc-900 leading-none">{label}</span>
      <span className="text-[10px] text-zinc-400 mt-1 truncate">{sub}</span>
    </div>
  </button>
);
