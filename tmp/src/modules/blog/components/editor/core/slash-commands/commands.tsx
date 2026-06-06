import { Extension } from '@tiptap/core';
import Suggestion from '@tiptap/suggestion';
import { ReactRenderer } from '@tiptap/react';
import { PluginKey } from '@tiptap/pm/state';
import tippy from 'tippy.js';
import { CommandList } from './CommandList';
import { 
  List, ListOrdered, Image as ImageIcon, Terminal, 
  Quote, Minus, Heading1, Heading2, Heading3, Heading4, Heading5, Heading6, 
  AlignLeft, AlignCenter, AlignRight, AlignJustify, CheckSquare, 
  Indent as IndentIcon, Outdent, RotateCcw,
  Highlighter, Superscript as SuperscriptIcon, Subscript as SubscriptIcon, 
  CaseUpper, CaseLower, CaseSensitive as CaseIcon, Eraser, MoveHorizontal, Type,
  Link as LinkIcon, Link2Off, ExternalLink, Anchor as AnchorIcon, Mail, Phone, Download, Flag,
  Youtube as YoutubeIcon, Video as VideoIcon, Twitter, Instagram, Map, Codepen, Figma, Share2, Music,
  Table as TableIcon, ListTree,
  Megaphone, ChevronRight, ChevronUp, ChevronDown, Divide,
  Info, AlertTriangle, CheckCircle, XCircle, Lightbulb, StickyNote, Sigma, Workflow,
  Scissors, Activity, Star, QrCode, Calendar,
  BarChart3, Smile, FileText,
  Bold, Italic, Underline, Strikethrough, Code,
  AtSign, Hash, BookOpen, Columns as ColumnsIcon, Flame, Book, HelpCircle,
  Palette, Sliders, Layers, Sun, Wand2, Layout as LayoutIcon,
  Type as FontIcon, Ruler as RulerIcon
} from 'lucide-react';
import React from 'react';

export const SlashCommands = Extension.create({
  name: 'slashCommands',

  addOptions() {
    return {
      suggestion: {
        char: '/',
        command: ({ editor, range, props }: any) => {
          props.command({ editor, range, ...props });
        },
      },
    };
  },

  addProseMirrorPlugins() {
    return [
      Suggestion({
        editor: this.editor,
        ...this.options.suggestion,
        pluginKey: new PluginKey('slashCommands'),
      }),
    ];
  },
});

export const suggestionSettings = {
  items: ({ query }: { query: string }) => {
    return [
      {
        title: 'Paragraph',
        description: 'Just start writing with plain text.',
        category: 'Text',
        shortcuts: ['P'],
        useIn: ['Empty line', 'After text'],
        example: 'Type /p or select this command to insert plain text.',
        icon: <Type className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setNode('paragraph').run();
        },
      },
      {
        title: 'Heading 1',
        description: 'Big section heading.',
        category: 'Text',
        shortcuts: ['⌘', '1'],
        useIn: ['Empty line'],
        example: 'Type /h1 or select this command to insert Heading 1',
        icon: <Heading1 className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setNode('heading', { level: 1 }).run();
        },
      },
      {
        title: 'Heading 2',
        description: 'Medium section heading.',
        category: 'Text',
        shortcuts: ['⌘', '2'],
        useIn: ['Empty line'],
        example: 'Type /h2 or select this command to insert Heading 2',
        icon: <Heading2 className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setNode('heading', { level: 2 }).run();
        },
      },
      {
        title: 'Heading 3',
        description: 'Small section heading.',
        category: 'Text',
        shortcuts: ['⌘', '3'],
        useIn: ['Empty line'],
        example: 'Type /h3 or select this command to insert Heading 3',
        icon: <Heading3 className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setNode('heading', { level: 3 }).run();
        },
      },
      {
        title: 'Heading 4',
        description: 'Extra small section heading.',
        category: 'Text',
        shortcuts: ['⌘', '4'],
        useIn: ['Empty line'],
        example: 'Type /h4 or select this command to insert Heading 4',
        icon: <Heading4 className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setNode('heading', { level: 4 }).run();
        },
      },
      {
        title: 'Heading 5',
        description: 'Sub-section heading.',
        category: 'Text',
        shortcuts: ['⌘', '5'],
        useIn: ['Empty line'],
        example: 'Type /h5 or select this command to insert Heading 5',
        icon: <Heading5 className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setNode('heading', { level: 5 }).run();
        },
      },
      {
        title: 'Heading 6',
        description: 'Minor section heading.',
        category: 'Text',
        shortcuts: ['⌘', '6'],
        useIn: ['Empty line'],
        example: 'Type /h6 or select this command to insert Heading 6',
        icon: <Heading6 className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setNode('heading', { level: 6 }).run();
        },
      },
      {
        title: 'Bullet List',
        description: 'Create a simple bulleted list.',
        category: 'Lists',
        shortcuts: ['B'],
        useIn: ['Empty line'],
        example: 'Type /ul or select this command to insert Bulleted List',
        icon: <List className="w-4 h-4 text-zinc-400" />,
        options: [
          { name: 'Default', value: 'disc' },
          { name: 'Circle', value: 'circle' },
          { name: 'Square', value: 'square' },
        ],
        command: ({ editor, range, listStyleType }: any) => {
          editor.chain().focus().deleteRange(range).toggleBulletList().updateAttributes('bulletList', { listStyleType: listStyleType || 'disc' }).run();
        },
      },
      {
        title: 'Numbered List',
        description: 'Create a list with numbering.',
        category: 'Lists',
        shortcuts: ['N'],
        useIn: ['Empty line'],
        example: 'Type /ol or select this command to insert Numbered List',
        icon: <ListOrdered className="w-4 h-4 text-zinc-400" />,
        options: [
          { name: '1, 2, 3', value: 'decimal' },
          { name: 'a, b, c', value: 'lower-alpha' },
          { name: 'A, B, C', value: 'upper-alpha' },
          { name: 'i, ii, iii', value: 'lower-roman' },
        ],
        command: ({ editor, range, listStyleType }: any) => {
          editor.chain().focus().deleteRange(range).toggleOrderedList().updateAttributes('orderedList', { listStyleType: listStyleType || 'decimal' }).run();
        },
      },
      {
        title: 'Checklist',
        description: 'Track tasks with checkboxes.',
        category: 'Lists',
        useIn: ['Empty line'],
        example: 'Type /todo or select this command to insert Checklist',
        icon: <CheckSquare className="w-4 h-4 text-emerald-500" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).toggleTaskList().run();
        },
      },
      {
        title: 'Toggle List',
        description: 'Collapsible content blocks.',
        category: 'Lists',
        useIn: ['Empty line'],
        example: 'Type /toggle or select this command to insert Toggle List',
        icon: <ChevronRight className="w-4 h-4 text-indigo-500" />,
        command: ({ editor, range }: any) => {
          (editor as any).chain().focus().deleteRange(range).insertContent({ type: 'toggle', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Toggle content here...' }] }] }).run();
        },
      },
      {
        title: 'Blockquote',
        description: 'Insert a standard quotation.',
        category: 'Blocks',
        shortcuts: ['Q'],
        useIn: ['Empty line'],
        example: 'Type /quote or select this command to insert Blockquote',
        icon: <Quote className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).toggleBlockquote().run();
        },
      },
      {
        title: 'Pull Quote',
        description: 'Large, centered highlight quote.',
        category: 'Blocks',
        useIn: ['Empty line'],
        example: 'Type /pull or select this command to insert Pull Quote',
        icon: <Quote className="w-4 h-4 text-purple-500" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setPullquote().run();
        },
      },
      {
        title: 'Callout',
        description: 'Highlighted information box.',
        category: 'Blocks',
        useIn: ['Empty line'],
        example: 'Type /callout or select this command to insert Callout',
        icon: <StickyNote className="w-4 h-4 text-amber-500" />,
        options: [
          { name: 'Info', value: 'info', icon: <Info className="w-3 h-3" /> },
          { name: 'Warning', value: 'warning', icon: <AlertTriangle className="w-3 h-3" /> },
          { name: 'Success', value: 'success', icon: <CheckCircle className="w-3 h-3" /> },
          { name: 'Error', value: 'error', icon: <XCircle className="w-3 h-3" /> },
        ],
        command: ({ editor, range, type }: any) => {
          editor.chain().focus().deleteRange(range).setCallout(type).run();
        },
      },
      {
        title: 'Code Block',
        description: 'Code snippet with syntax highlighting.',
        category: 'Blocks',
        shortcuts: ['C'],
        useIn: ['Empty line'],
        example: 'Type /code or select this command to insert Code Block',
        icon: <Terminal className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).toggleCodeBlock().run();
        },
      },
      {
        title: 'Preformatted',
        description: 'Raw text block.',
        category: 'Blocks',
        useIn: ['Empty line'],
        example: 'Type /pre or select this command to insert Preformatted Block',
        icon: <FileText className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setPreformatted().run();
        },
      },

      {
        title: 'Summary / TL;DR',
        description: 'Add a high-impact takeaway box.',
        category: 'Blocks',
        icon: <Lightbulb className="w-4 h-4 text-amber-500" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setSummary().run();
        },
      },
      {
        title: 'Key Points',
        description: 'Highlight essential takeaways.',
        category: 'Blocks',
        icon: <Flame className="w-4 h-4 text-orange-500" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setCallout('tip').run();
        },
      },
      {
        title: 'Definition',
        description: 'Define terms and concepts.',
        category: 'Blocks',
        icon: <Book className="w-4 h-4 text-indigo-500" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setDefinition().run();
        },
      },
      {
        title: 'FAQ / Q&A',
        description: 'Structured question and answer.',
        category: 'Blocks',
        icon: <HelpCircle className="w-4 h-4 text-blue-500" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).setFAQ().run();
        },
      },
      {
        title: 'Bold',
        description: 'Make text stand out.',
        category: 'Formatting',
        shortcuts: ['⌘', 'B'],
        useIn: ['Text selection'],
        example: 'Highlight text and type /bold or select this command.',
        icon: <Bold className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).toggleBold().run();
        },
      },
      {
        title: 'Italic',
        description: 'Emphasize text.',
        category: 'Formatting',
        shortcuts: ['⌘', 'I'],
        useIn: ['Text selection'],
        example: 'Highlight text and type /italic or select this command.',
        icon: <Italic className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).toggleItalic().run();
        },
      },
      {
        title: 'Underline',
        description: 'Add an underline.',
        category: 'Formatting',
        shortcuts: ['⌘', 'U'],
        useIn: ['Text selection'],
        example: 'Highlight text and type /underline or select this command.',
        icon: <Underline className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).toggleUnderline().run();
        },
      },
      {
        title: 'Strikethrough',
        description: 'Cross out text.',
        category: 'Formatting',
        shortcuts: ['⇧', '⌘', 'S'],
        useIn: ['Text selection'],
        example: 'Highlight text and type /strike or select this command.',
        icon: <Strikethrough className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).toggleStrike().run();
        },
      },
      {
        title: 'Inline Code',
        description: 'Format text as code.',
        category: 'Formatting',
        shortcuts: ['⌘', 'E'],
        useIn: ['Text selection'],
        example: 'Highlight text and type /code or select this command.',
        icon: <Code className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).toggleCode().run();
        },
      },
      {
        title: 'Text Highlight',
        description: 'Emphasize text with color.',
        category: 'Formatting',
        shortcuts: ['⇧', '⌘', 'H'],
        useIn: ['Text selection'],
        example: 'Select text and pick a highlight color from the right panel.',
        icon: <Highlighter className="w-4 h-4 text-purple-400" />,
        colors: [
          { name: 'Yellow', value: '#fef08a', text: 'text-yellow-600', bg: 'bg-yellow-100' },
          { name: 'Purple', value: '#f3e8ff', text: 'text-purple-600', bg: 'bg-purple-100' },
          { name: 'Blue', value: '#dbeafe', text: 'text-blue-600', bg: 'bg-blue-100' },
          { name: 'Green', value: '#dcfce7', text: 'text-green-600', bg: 'bg-green-100' },
          { name: 'Red', value: '#fee2e2', text: 'text-red-600', bg: 'bg-red-100' },
        ],
        command: ({ editor, range, color }: any) => {
          editor.chain().focus().deleteRange(range).setHighlight({ color: color || '#fef08a' }).run();
        },
      },
      {
        title: 'Text Color',
        description: 'Change the color of selected text.',
        category: 'Formatting',
        icon: <Palette className="w-4 h-4 text-rose-400" />,
        colors: [
          { name: 'Black', value: '#000000', class: 'bg-black' },
          { name: 'Gray', value: '#71717a', class: 'bg-zinc-500' },
          { name: 'Red', value: '#ef4444', class: 'bg-red-500' },
          { name: 'Orange', value: '#f97316', class: 'bg-orange-500' },
          { name: 'Green', value: '#22c55e', class: 'bg-green-500' },
          { name: 'Blue', value: '#3b82f6', class: 'bg-blue-500' },
          { name: 'Purple', value: '#a855f7', class: 'bg-purple-500' },
          { name: 'Pink', value: '#ec4899', class: 'bg-pink-500' },
        ],
        command: ({ editor, range, color }: any) => {
          editor.chain().focus().deleteRange(range).setColor(color).run();
        },
      },
      {
        title: 'Font Weight',
        description: 'Set custom text thickness.',
        category: 'Formatting',
        icon: <Type className="w-4 h-4 text-zinc-900" />,
        options: [100, 200, 300, 400, 500, 600, 700, 800, 900],
        command: ({ editor, range, weight }: any) => {
          editor.chain().focus().deleteRange(range).setFontWeight(weight).run();
        },
      },
      {
        title: 'Case Transform',
        description: 'Change text capitalization.',
        category: 'Formatting',
        icon: <CaseIcon className="w-4 h-4 text-zinc-500" />,
        options: [
          { name: 'Uppercase', value: 'uppercase' },
          { name: 'Lowercase', value: 'lowercase' },
          { name: 'Capitalize', value: 'capitalize' },
          { name: 'Normal', value: 'none' },
        ],
        command: ({ editor, range, transform }: any) => {
          editor.chain().focus().deleteRange(range).setTextTransform(transform).run();
        },
      },
      {
        title: 'Text Opacity',
        description: 'Make text faded or transparent.',
        category: 'Formatting',
        icon: <Sun className="w-4 h-4 text-zinc-300" />,
        options: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
        command: ({ editor, range, value }: any) => {
          editor.chain().focus().deleteRange(range).setOpacity(value).run();
        },
      },
      {
        title: 'Letter Spacing',
        description: 'Adjust space between characters.',
        category: 'Formatting',
        icon: <Sliders className="w-4 h-4 text-zinc-500" />,
        options: ['-0.05em', '0', '0.05em', '0.1em', '0.15em', '0.2em'],
        command: ({ editor, range, spacing }: any) => {
          editor.chain().focus().deleteRange(range).setLetterSpacing(spacing).run();
        },
      },
      {
        title: 'Font Family',
        description: 'Change text typeface.',
        category: 'Formatting',
        icon: <FontIcon className="w-4 h-4 text-zinc-500" />,
        options: [
          { name: 'Sans (Inter)', value: 'Inter' },
          { name: 'Serif', value: 'serif' },
          { name: 'Monospace', value: 'monospace' },
          { name: 'Display (Outfit)', value: 'Outfit' },
        ],
        command: ({ editor, range, font }: any) => {
          editor.chain().focus().deleteRange(range).setFontFamily(font).run();
        },
      },
      {
        title: 'Font Size',
        description: 'Adjust text dimensions.',
        category: 'Formatting',
        icon: <Type className="w-4 h-4 text-zinc-500" />,
        options: ['12px', '14px', '16px', '18px', '20px', '24px', '32px', '48px'],
        command: ({ editor, range, size }: any) => {
          editor.chain().focus().deleteRange(range).setFontSize(size).run();
        },
      },
      {
        title: 'Word Spacing',
        description: 'Set space between words.',
        category: 'Formatting',
        icon: <RulerIcon className="w-4 h-4 text-zinc-500" />,
        options: [
          { name: 'Normal', value: 'normal' },
          { name: 'Tight', value: '-0.05em' },
          { name: 'Wide', value: '0.1em' },
          { name: 'Extra Wide', value: '0.25em' },
        ],
        command: ({ editor, range, spacing }: any) => {
          editor.chain().focus().deleteRange(range).setWordSpacing(spacing).run();
        },
      },
      {
        title: 'Gradient Text',
        description: 'Apply premium color gradients.',
        category: 'Formatting',
        icon: <Wand2 className="w-4 h-4 text-purple-600" />,
        options: [
          { name: 'Sunset', value: 'linear-gradient(to right, #f97316, #ef4444)' },
          { name: 'Ocean', value: 'linear-gradient(to right, #3b82f6, #2dd4bf)' },
          { name: 'Purple Rain', value: 'linear-gradient(to right, #8b5cf6, #ec4899)' },
          { name: 'Midnight', value: 'linear-gradient(to right, #1e293b, #334155)' },
          { name: 'Gold', value: 'linear-gradient(to right, #fbbf24, #d97706)' },
        ],
        command: ({ editor, range, gradient }: any) => {
          editor.chain().focus().deleteRange(range).setGradient(gradient).run();
        },
      },

      // Media
      {
        title: 'Image',
        description: 'Upload or embed an image.',
        category: 'Media',
        shortcuts: ['I'],
        useIn: ['Empty line'],
        example: 'Type /image or select this command to insert Image',
        icon: <ImageIcon className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          const url = window.prompt('Enter image URL');
          if (url) editor.chain().focus().deleteRange(range).setImage({ src: url }).run();
        },
      },
      {
        title: 'Video',
        description: 'Embed a video from a URL.',
        category: 'Media',
        shortcuts: ['V'],
        useIn: ['Empty line'],
        example: 'Type /video or select this command to insert Video',
        icon: <VideoIcon className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          const url = window.prompt('Enter Video URL:');
          if (url) editor.chain().focus().deleteRange(range).setVideo({ src: url }).run();
        },
      },

      // Embeds

      // Embeds
      {
        title: 'YouTube',
        description: 'Embed a YouTube video.',
        category: 'Embeds',
        shortcuts: ['Y'],
        useIn: ['Empty line'],
        example: 'Type /yt or select this command to insert YouTube',
        icon: <YoutubeIcon className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          const url = window.prompt('Enter YouTube URL:');
          if (url) editor.chain().focus().deleteRange(range).setYoutubeVideo({ src: url }).run();
        },
      },

      // Layout & Alignment
      {
        title: 'Alignment',
        description: 'Set text horizontal alignment.',
        category: 'Layout',
        icon: <AlignCenter className="w-4 h-4 text-zinc-500" />,
        options: [
          { name: 'Left', value: 'left', icon: <AlignLeft className="w-3 h-3" /> },
          { name: 'Center', value: 'center', icon: <AlignCenter className="w-3 h-3" /> },
          { name: 'Right', value: 'right', icon: <AlignRight className="w-3 h-3" /> },
          { name: 'Justify', value: 'justify', icon: <AlignJustify className="w-3 h-3" /> },
        ],
        command: ({ editor, range, align }: any) => {
          editor.chain().focus().deleteRange(range).setTextAlign(align).run();
        },
      },
      {
        title: 'Indentation',
        description: 'Adjust text margin.',
        category: 'Layout',
        icon: <IndentIcon className="w-4 h-4 text-zinc-500" />,
        options: [
          { name: 'Increase Indent', value: 'indent', icon: <IndentIcon className="w-3 h-3" /> },
          { name: 'Decrease Indent', value: 'outdent', icon: <Outdent className="w-3 h-3" /> },
        ],
        command: ({ editor, range, type }: any) => {
          if (type === 'indent') editor.chain().focus().deleteRange(range).indent().run();
          else editor.chain().focus().deleteRange(range).outdent().run();
        },
      },
      {
        title: 'Line Height',
        description: 'Adjust space between lines.',
        category: 'Layout',
        icon: <Type className="w-4 h-4 text-zinc-500" />,
        options: ['1.0', '1.2', '1.5', '1.8', '2.0'],
        command: ({ editor, range, height }: any) => {
          editor.chain().focus().deleteRange(range).setLineHeight(height).run();
        },
      },
      {
        title: 'Paragraph Spacing',
        description: 'Set space between blocks.',
        category: 'Layout',
        icon: <MoveHorizontal className="w-4 h-4 text-zinc-500" />,
        options: [
          { name: 'Tight', value: { top: '4px', bottom: '4px' } },
          { name: 'Normal', value: { top: '16px', bottom: '16px' } },
          { name: 'Wide', value: { top: '32px', bottom: '32px' } },
        ],
        command: ({ editor, range, spacing }: any) => {
          editor.chain().focus().deleteRange(range).setParagraphSpacing(spacing.top, spacing.bottom).run();
        },
      },
      {
        title: 'Columns',
        description: 'Split text into columns.',
        category: 'Layout',
        icon: <ColumnsIcon className="w-4 h-4 text-indigo-500" />,
        options: [
          { name: '2 Columns', value: 2 },
          { name: '3 Columns', value: 3 },
        ],
        command: ({ editor, range, count }: any) => {
          editor.chain().focus().deleteRange(range).setColumns(count).run();
        },
      },
      {
        title: 'Text Wrap',
        description: 'Wrap text around images.',
        category: 'Layout',
        icon: <LayoutIcon className="w-4 h-4 text-zinc-500" />,
        options: [
          { name: 'Wrap Left', value: 'left' },
          { name: 'Wrap Right', value: 'right' },
          { name: 'No Wrap', value: 'none' },
        ],
        command: ({ editor, range, float }: any) => {
          editor.chain().focus().deleteRange(range).updateAttributes('image', { float }).run();
        },
      },

      // Inline Elements
      {
        title: 'Hyperlink',
        description: 'Add a web link or URL.',
        category: 'Insert',
        icon: <LinkIcon className="w-4 h-4 text-blue-500" />,
        command: ({ editor, range }: any) => {
          const url = window.prompt('Enter URL:');
          if (url) editor.chain().focus().deleteRange(range).setLink({ href: url }).run();
        },
      },
      {
        title: 'Email Link',
        description: 'Add a clickable email address.',
        category: 'Insert',
        icon: <Mail className="w-4 h-4 text-rose-400" />,
        command: ({ editor, range }: any) => {
          const email = window.prompt('Enter Email:');
          if (email) editor.chain().focus().deleteRange(range).setLink({ href: `mailto:${email}` }).run();
        },
      },
      {
        title: 'Mention User',
        description: 'Tag a team member.',
        category: 'Insert',
        icon: <AtSign className="w-4 h-4 text-purple-500" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).insertContent('@').run();
        },
      },
      {
        title: 'Reference Page',
        description: 'Link to another document.',
        category: 'Insert',
        icon: <BookOpen className="w-4 h-4 text-emerald-500" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).insertContent('[[').run();
        },
      },
      {
        title: 'Hashtag',
        description: 'Add a topic tag.',
        category: 'Insert',
        icon: <Hash className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).insertContent('#').run();
        },
      },
      {
        title: 'Emoji Picker',
        description: 'Insert an icon or emoji.',
        category: 'Insert',
        icon: <Smile className="w-4 h-4 text-amber-500" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).insertContent(':').run();
        },
      },
      {
        title: 'Variable',
        description: 'Insert dynamic placeholder.',
        category: 'Advanced',
        icon: <Sigma className="w-4 h-4 text-indigo-500" />,
        options: [
          { name: 'User Name', value: '{{username}}' },
          { name: 'Current Date', value: '{{date}}' },
          { name: 'Post Title', value: '{{title}}' },
          { name: 'Word Count', value: '{{word_count}}' },
        ],
        command: ({ editor, range, variable }: any) => {
          editor.chain().focus().deleteRange(range).insertContent(variable || '{{variable}}').run();
        },
      },

      // Tables
      {
        title: 'Table',
        description: 'Insert a data table.',
        category: 'Tables',
        shortcuts: ['Tab'],
        useIn: ['Empty line'],
        example: 'Type /table or select this command to insert Table',
        icon: <TableIcon className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
        },
      },

      // Widgets
      {
        title: 'Poll',
        description: 'Interactive reader feedback.',
        category: 'Widgets',
        useIn: ['Empty line'],
        example: 'Type /poll or select this command to insert Poll',
        icon: <BarChart3 className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          (editor as any).chain().focus().deleteRange(range).setPoll().run();
        },
      },

      // Layouts
      {
        title: 'Toggle Section',
        description: 'Expandable content area.',
        category: 'Layouts',
        useIn: ['Empty line'],
        example: 'Type /toggle or select this command to insert Toggle',
        icon: <ChevronRight className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          (editor as any).chain().focus().deleteRange(range).toggleDetails().run();
        },
      },

      // Templates
      {
        title: 'Blog Post',
        description: 'Template for a structured blog post.',
        category: 'Templates',
        useIn: ['Empty line'],
        example: 'Type /template or select this command to insert Blog Post Template',
        icon: <FileText className="w-4 h-4 text-zinc-400" />,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range)
            .insertContent('<h1>Blog Post Title</h1><p>Start writing your introduction here...</p><h2>First Section</h2><p>Content goes here.</p>')
            .run();
        },
      },
    ].filter(item => item.title.toLowerCase().includes(query.toLowerCase()));
  },

  render: () => {
    let component: any;
    let popup: any;

    return {
      onStart: (props: any) => {
        component = new ReactRenderer(CommandList, {
          props,
          editor: props.editor,
        });

        if (!props.clientRect) {
          return;
        }

        popup = tippy('body', {
          getReferenceClientRect: props.clientRect,
          appendTo: () => document.body,
          content: component.element,
          showOnCreate: true,
          interactive: true,
          trigger: 'manual',
          placement: 'bottom-start',
        });
      },

      onUpdate(props: any) {
        component?.updateProps(props);

        if (!props.clientRect || !popup) {
          return;
        }

        requestAnimationFrame(() => {
          popup[0]?.setProps({
            getReferenceClientRect: props.clientRect,
          });
        });
      },

      onKeyDown(props: any) {
        if (props.event.key === 'Escape') {
          popup?.[0]?.hide();
          return true;
        }

        return component?.ref?.onKeyDown(props);
      },

      onExit() {
        if (popup) {
          popup[0].destroy();
        }
        component?.destroy();
      },
    };
  },
};
