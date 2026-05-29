'use client';

import React, { useRef, useState } from 'react';
import { Editor } from '@tiptap/react';
import { 
  Bold, Italic, Underline as UnderlineIcon, Strikethrough, 
  Code, Heading1, Heading2, Heading3, AlignLeft, 
  AlignCenter, AlignRight, List, ListOrdered, 
  Link as LinkIcon, ImageIcon, Type, Quote, 
  ChevronDown, Terminal, Hash, CheckSquare, 
  Indent as IndentIcon, Outdent, RotateCcw,
  Highlighter, Eraser, Superscript as SuperscriptIcon, Subscript as SubscriptIcon,
  CaseUpper, CaseLower, CaseSensitive, MoveHorizontal,
  Link2Off, ExternalLink, Flag,
  Divide, ChevronRight
} from 'lucide-react';
import { promptForLink, handleImageUpload } from './utils';

interface ToolbarProps {
  editor: Editor | null;
}

export const Toolbar: React.FC<ToolbarProps> = ({ editor }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showHeadings, setShowHeadings] = useState(false);

  if (!editor) return null;

  const onImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = await handleImageUpload(file);
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const currentHeading = () => {
    if (editor.isActive('heading', { level: 1 })) return 'H1';
    if (editor.isActive('heading', { level: 2 })) return 'H2';
    if (editor.isActive('heading', { level: 3 })) return 'H3';
    if (editor.isActive('heading', { level: 4 })) return 'H4';
    if (editor.isActive('heading', { level: 5 })) return 'H5';
    if (editor.isActive('heading', { level: 6 })) return 'H6';
    return <Type className="w-4 h-4" />;
  };

  return (
    <div className="sticky top-0 z-30 w-full flex flex-wrap items-center gap-1 p-2 bg-white/90 backdrop-blur-md border border-zinc-200 rounded-2xl shadow-sm mb-8 transition-all">
      {/* Group 1: Structure & Headings Dropdown */}
      <div className="flex items-center gap-1 pr-2 border-r border-zinc-100">
        <div className="relative">
          <button 
            onClick={() => setShowHeadings(!showHeadings)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-xs font-bold ${showHeadings ? 'bg-zinc-100' : 'hover:bg-zinc-50'}`}
          >
            {currentHeading()}
            <ChevronDown className={`w-3 h-3 transition-transform ${showHeadings ? 'rotate-180' : ''}`} />
          </button>
          
          {showHeadings && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-zinc-200 rounded-xl shadow-2xl py-1 z-50 min-w-[140px] animate-in fade-in slide-in-from-top-1">
              {[1, 2, 3, 4, 5, 6].map((level) => (
                <button
                  key={level}
                  onClick={() => {
                    editor.chain().focus().toggleHeading({ level: level as any }).run();
                    setShowHeadings(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                    editor.isActive('heading', { level }) ? 'bg-purple-50 text-purple-600 font-bold' : 'hover:bg-zinc-50 text-zinc-600'
                  }`}
                >
                  Heading {level}
                </button>
              ))}
              <button
                onClick={() => {
                  editor.chain().focus().setParagraph().run();
                  setShowHeadings(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  editor.isActive('paragraph') ? 'bg-purple-50 text-purple-600 font-bold' : 'hover:bg-zinc-50 text-zinc-600'
                }`}
              >
                Paragraph
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Group 2: Text Formatting */}
      <div className="flex items-center gap-1 px-2 border-r border-zinc-100">
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive('bold')}
          ariaLabel="Bold"
        >
          <Bold className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive('italic')}
          ariaLabel="Italic"
        >
          <Italic className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          active={editor.isActive('underline')}
          ariaLabel="Underline"
        >
          <UnderlineIcon className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleStrike().run()}
          active={editor.isActive('strike')}
          ariaLabel="Strikethrough"
        >
          <Strikethrough className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleCode().run()}
          active={editor.isActive('code')}
          ariaLabel="Inline Code"
        >
          <Code className="w-4 h-4" />
        </ToolbarButton>
      </div>

      {/* Group 3: Alignment */}
      <div className="flex items-center gap-1 px-2 border-r border-zinc-100">
        <ToolbarButton 
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          active={editor.isActive({ textAlign: 'left' })}
          ariaLabel="Align Left"
        >
          <AlignLeft className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          active={editor.isActive({ textAlign: 'center' })}
          ariaLabel="Align Center"
        >
          <AlignCenter className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          active={editor.isActive({ textAlign: 'right' })}
          ariaLabel="Align Right"
        >
          <AlignRight className="w-4 h-4" />
        </ToolbarButton>
      </div>

      {/* Group 4: Blocks */}
      <div className="flex items-center gap-1 px-2 border-r border-zinc-100">
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive('bulletList')}
          ariaLabel="Bullet List"
        >
          <List className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive('orderedList')}
          ariaLabel="Ordered List"
        >
          <ListOrdered className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          active={editor.isActive('blockquote')}
          ariaLabel="Blockquote"
        >
          <Quote className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          active={editor.isActive('codeBlock')}
          ariaLabel="Code Block"
        >
          <Terminal className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleTaskList().run()}
          active={editor.isActive('taskList')}
          ariaLabel="Task List"
        >
          <CheckSquare className="w-4 h-4" />
        </ToolbarButton>
      </div>

      {/* Group 5: Indentation */}
      <div className="flex items-center gap-1 px-2 border-r border-zinc-100">
        <ToolbarButton 
          onClick={() => editor.chain().focus().indent().run()}
          ariaLabel="Increase Indent"
        >
          <IndentIcon className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().outdent().run()}
          ariaLabel="Decrease Indent"
        >
          <Outdent className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().resetIndent().run()}
          ariaLabel="Reset Indent"
        >
          <RotateCcw className="w-4 h-4" />
        </ToolbarButton>
      </div>

      {/* Group 6: Advanced Formatting */}
      <div className="flex items-center gap-1 px-2 border-r border-zinc-100">
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleHighlight().run()}
          active={editor.isActive('highlight')}
          ariaLabel="Highlight"
        >
          <Highlighter className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleSuperscript().run()}
          active={editor.isActive('superscript')}
          ariaLabel="Superscript"
        >
          <SuperscriptIcon className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().toggleSubscript().run()}
          active={editor.isActive('subscript')}
          ariaLabel="Subscript"
        >
          <SubscriptIcon className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}
          ariaLabel="Clear Formatting"
        >
          <Eraser className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          ariaLabel="Divider"
        >
          <Divide className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => (editor as any).chain().focus().toggleDetails().run()}
          ariaLabel="Toggle Block"
        >
          <ChevronRight className="w-4 h-4" />
        </ToolbarButton>
      </div>

      {/* Group 7: Typography & Case */}
      <div className="flex items-center gap-1 px-2 border-r border-zinc-100">
        <ToolbarButton 
          onClick={() => (editor as any).chain().focus().setTextTransform('uppercase').run()}
          active={editor.isActive('textTransform', { transform: 'uppercase' })}
          ariaLabel="Uppercase"
        >
          <CaseUpper className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => (editor as any).chain().focus().setTextTransform('lowercase').run()}
          active={editor.isActive('textTransform', { transform: 'lowercase' })}
          ariaLabel="Lowercase"
        >
          <CaseLower className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => (editor as any).chain().focus().setTextTransform('capitalize').run()}
          active={editor.isActive('textTransform', { transform: 'capitalize' })}
          ariaLabel="Capitalize"
        >
          <CaseSensitive className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => (editor as any).chain().focus().setFontSize('1.5em').run()}
          active={editor.isActive('fontSize', { size: '1.5em' })}
          ariaLabel="Big Text"
        >
          <Type className="w-4 h-4" />
        </ToolbarButton>
      </div>

      {/* Group 8: Media */}
      <div className="flex items-center gap-1 px-2">
        <ToolbarButton 
          onClick={() => promptForLink(editor)}
          active={editor.isActive('link')}
          ariaLabel="Insert Link"
        >
          <LinkIcon className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => promptForLink(editor, { target: '_blank' })}
          active={editor.isActive('link', { target: '_blank' })}
          ariaLabel="New Tab Link"
        >
          <ExternalLink className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => (editor as any).chain().focus().setAnchor(window.prompt('Anchor ID:') || '').run()}
          ariaLabel="Set Anchor"
        >
          <Flag className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => editor.chain().focus().unsetLink().run()}
          ariaLabel="Unlink"
        >
          <Link2Off className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton 
          onClick={() => fileInputRef.current?.click()}
          ariaLabel="Insert Image"
        >
          <ImageIcon className="w-4 h-4" />
        </ToolbarButton>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*" 
          onChange={onImageChange}
        />
      </div>
    </div>
  );
};

interface ToolbarButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  ariaLabel: string;
}

const ToolbarButton: React.FC<ToolbarButtonProps> = ({ 
  children, 
  onClick, 
  active = false, 
  disabled = false,
  ariaLabel 
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={ariaLabel}
    className={`
      p-2 rounded-lg transition-all 
      ${active 
        ? 'bg-purple-100 text-purple-600' 
        : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
      }
      disabled:opacity-30 disabled:cursor-not-allowed
    `}
  >
    {children}
  </button>
);
