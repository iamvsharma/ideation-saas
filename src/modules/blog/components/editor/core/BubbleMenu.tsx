import { BubbleMenu as TiptapBubbleMenu } from '@tiptap/react/menus';
import { Editor } from '@tiptap/react';
import { 
  Bold, Italic, Underline as UnderlineIcon, 
  Strikethrough, Link as LinkIcon, Highlighter,
  Type, ChevronDown, Heading1, Heading2, Heading3
} from 'lucide-react';
import React from 'react';
import { promptForLink } from './utils';

interface BubbleMenuProps {
  editor: Editor;
}

export const BubbleMenu: React.FC<BubbleMenuProps> = ({ editor }) => {
  if (!editor) return null;

  return (
    <TiptapBubbleMenu 
      editor={editor} 
      className="flex items-center gap-0.5 bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl p-1 animate-in fade-in zoom-in-95 duration-200"
    >
      <BubbleButton 
        onClick={() => editor.chain().focus().toggleBold().run()}
        active={editor.isActive('bold')}
      >
        <Bold className="w-4 h-4" />
      </BubbleButton>
      
      <BubbleButton 
        onClick={() => editor.chain().focus().toggleItalic().run()}
        active={editor.isActive('italic')}
      >
        <Italic className="w-4 h-4" />
      </BubbleButton>

      <BubbleButton 
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        active={editor.isActive('underline')}
      >
        <UnderlineIcon className="w-4 h-4" />
      </BubbleButton>

      <BubbleButton 
        onClick={() => editor.chain().focus().toggleStrike().run()}
        active={editor.isActive('strike')}
      >
        <Strikethrough className="w-4 h-4" />
      </BubbleButton>

      <div className="w-[1px] h-4 bg-zinc-800 mx-1" />

      <BubbleButton 
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        active={editor.isActive('heading', { level: 1 })}
      >
        <Heading1 className="w-4 h-4" />
      </BubbleButton>
      
      <BubbleButton 
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        active={editor.isActive('heading', { level: 2 })}
      >
        <Heading2 className="w-4 h-4" />
      </BubbleButton>

      <BubbleButton 
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        active={editor.isActive('heading', { level: 3 })}
      >
        <Heading3 className="w-4 h-4" />
      </BubbleButton>

      <div className="w-[1px] h-4 bg-zinc-800 mx-1" />

      <BubbleButton 
        onClick={() => promptForLink(editor)}
        active={editor.isActive('link')}
      >
        <LinkIcon className="w-4 h-4" />
      </BubbleButton>

      <BubbleButton 
        onClick={() => editor.chain().focus().toggleHighlight().run()}
        active={editor.isActive('highlight')}
      >
        <Highlighter className="w-4 h-4" />
      </BubbleButton>

      <div className="w-[1px] h-4 bg-zinc-800 mx-1" />

      <BubbleButton 
        onClick={() => (editor as any).chain().focus().setTextTransform('uppercase').run()}
        active={editor.isActive('textTransform', { transform: 'uppercase' })}
      >
        <span className="text-[10px] font-bold">AA</span>
      </BubbleButton>
    </TiptapBubbleMenu>
  );
};

const BubbleButton = ({ children, onClick, active }: { children: React.ReactNode, onClick: () => void, active?: boolean }) => (
  <button
    type="button"
    onClick={onClick}
    className={`
      p-1.5 rounded-lg transition-all
      ${active 
        ? 'bg-zinc-800 text-purple-400' 
        : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
      }
    `}
  >
    {children}
  </button>
);
