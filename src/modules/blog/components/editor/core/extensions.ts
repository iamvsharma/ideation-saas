import StarterKit from '@tiptap/starter-kit';
import BulletList from '@tiptap/extension-bullet-list';
import OrderedList from '@tiptap/extension-ordered-list';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import TextAlign from '@tiptap/extension-text-align';
import Placeholder from '@tiptap/extension-placeholder';
import { SlashCommands, suggestionSettings } from './slash-commands/commands';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import { Extension, Mark, Node, mergeAttributes } from '@tiptap/core';
import { PluginKey } from '@tiptap/pm/state';
import Highlight from '@tiptap/extension-highlight';
import Superscript from '@tiptap/extension-superscript';
import Subscript from '@tiptap/extension-subscript';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import Youtube from '@tiptap/extension-youtube';
import HorizontalRule from '@tiptap/extension-horizontal-rule';
import Mention from '@tiptap/extension-mention';
import { mentionSuggestion, emojiSuggestion } from './mentions';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import Suggestion from '@tiptap/suggestion';
import FontFamily from '@tiptap/extension-font-family';

import katex from 'katex';

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    customCommands: {
      setProgress: (value: number) => ReturnType;
      setRating: (rating: number) => ReturnType;
      setQRCode: (text: string) => ReturnType;
      setPoll: (options?: any) => ReturnType;
      setMath: (latex: string) => ReturnType;
      setCallout: (type?: string) => ReturnType;
      setPullquote: () => ReturnType;
      setPreformatted: () => ReturnType;
      setSummary: () => ReturnType;
      setDefinition: () => ReturnType;
      setFAQ: () => ReturnType;
      setMermaid: () => ReturnType;
      toggleDetails: () => ReturnType;
      setPageBreak: () => ReturnType;
      insertTOC: () => ReturnType;
      setWordSpacing: (spacing: any) => ReturnType;
      setIframe: (options: any) => ReturnType;
      setVideo: (options: any) => ReturnType;
      setTextTransform: (transform: any) => ReturnType;
      unsetTextTransform: () => ReturnType;
      setLetterSpacing: (spacing: any) => ReturnType;
      unsetLetterSpacing: () => ReturnType;
      setFontSize: (size: any) => ReturnType;
      unsetFontSize: () => ReturnType;
      setFontWeight: (weight: any) => ReturnType;
      unsetFontWeight: () => ReturnType;
      setOpacity: (value: any) => ReturnType;
      unsetOpacity: () => ReturnType;
      setGradient: (gradient: any) => ReturnType;
      unsetGradient: () => ReturnType;
      setAnchor: (id: any) => ReturnType;
      removeAnchor: () => ReturnType;
      indent: () => ReturnType;
      outdent: () => ReturnType;
      resetIndent: () => ReturnType;
      setLineHeight: (lineHeight: any) => ReturnType;
      unsetLineHeight: () => ReturnType;
      setParagraphSpacing: (top: any, bottom: any) => ReturnType;
      setColumns: (count: number) => ReturnType;
    };
  }
}

const CustomBulletList = BulletList.extend({
  addAttributes() {
    return {
      listStyleType: {
        default: 'disc',
        renderHTML: attributes => {
          return { style: `list-style-type: ${attributes.listStyleType}` };
        },
        parseHTML: element => element.style.listStyleType || 'disc',
      },
    };
  },
});

const CustomOrderedList = OrderedList.extend({
  addAttributes() {
    return {
      listStyleType: {
        default: 'decimal',
        renderHTML: attributes => {
          return { style: `list-style-type: ${attributes.listStyleType}` };
        },
        parseHTML: element => element.style.listStyleType || 'decimal',
      },
    };
  },
});

const CustomImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      float: {
        default: 'none',
        renderHTML: attributes => {
          if (attributes.float === 'none') return {};
          return { 
            style: `float: ${attributes.float}; margin: ${attributes.float === 'left' ? '0 2rem 1rem 0' : '0 0 1rem 2rem'}; max-width: 50%;`,
            class: `float-${attributes.float} rounded-xl shadow-lg`
          };
        },
        parseHTML: element => element.style.float || 'none',
      },
    };
  },
});

import QRCodeLib from 'qrcode';

// Custom Emoji Extension (Triggered by :)
const EmojiExtension = Extension.create({
  name: 'emojiExtension',
  addOptions() {
    return {
      suggestion: emojiSuggestion,
    };
  },
  addProseMirrorPlugins() {
    return [
      Suggestion({
        editor: this.editor,
        ...this.options.suggestion,
        pluginKey: new PluginKey('emojiSuggestion'),
      }),
    ];
  },
});

// Custom Progress Bar Extension
const Progress = Node.create({
  name: 'progress',
  group: 'block',
  selectable: true,
  draggable: true,
  addAttributes() {
    return {
      value: { default: 50 },
      color: { default: '#8b5cf6' }, // purple-500
    };
  },
  parseHTML() {
    return [{ tag: 'div[data-type="progress"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    const value = HTMLAttributes.value || 0;
    const color = HTMLAttributes.color || '#8b5cf6';
    return [
      'div', 
      { 'data-type': 'progress', class: 'my-6 p-4 rounded-xl border border-zinc-200 bg-zinc-50' },
      ['div', { class: 'flex justify-between mb-2 text-xs font-bold text-zinc-500 uppercase tracking-wider' }, 
        ['span', {}, 'Progress'],
        ['span', {}, `${value}%`]
      ],
      ['div', { class: 'h-3 w-full bg-zinc-200 rounded-full overflow-hidden shadow-inner' }, 
        ['div', { style: `width: ${value}%; background-color: ${color}`, class: 'h-full transition-all duration-500 shadow-sm' }]
      ]
    ];
  },
  addCommands() {
    return {
      setProgress: (value) => ({ commands }) => {
        return commands.insertContent({ type: this.name, attrs: { value } });
      },
    };
  },
  addKeyboardShortcuts() {
    return {
      'Mod-Shift-l': () => this.editor.commands.setProgress(50),
    };
  },
});

// Custom Star Rating Extension
const StarRating = Node.create({
  name: 'starRating',
  group: 'block',
  selectable: true,
  draggable: true,
  addAttributes() {
    return {
      rating: { default: 4 },
    };
  },
  parseHTML() {
    return [{ tag: 'div[data-type="rating"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    const rating = HTMLAttributes.rating || 0;
    const stars = Array.from({ length: 5 }, (_, i) => i < rating ? '★' : '☆').join(' ');
    return [
      'div', 
      { 'data-type': 'rating', class: 'my-6 p-4 rounded-xl border border-zinc-200 bg-zinc-50 flex items-center justify-between' },
      ['span', { class: 'text-sm font-bold text-zinc-500 uppercase tracking-widest' }, 'User Rating'],
      ['span', { class: 'text-2xl text-amber-400 font-serif leading-none' }, stars]
    ];
  },
  addCommands() {
    return {
      setRating: (rating) => ({ commands }) => {
        return commands.insertContent({ type: this.name, attrs: { rating } });
      },
    };
  },
  addKeyboardShortcuts() {
    return {
      'Mod-Shift-s': () => this.editor.commands.setRating(4),
    };
  },
});

// Custom QR Code Extension
const QRCode = Node.create({
  name: 'qrCode',
  group: 'block',
  selectable: true,
  draggable: true,
  atom: true,
  addAttributes() {
    return {
      text: { default: 'https://linear.app' },
    };
  },
  parseHTML() {
    return [{ tag: 'div[data-type="qrcode"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    // Note: Actual QR generation happens in a NodeView or is static.
    // For TipTap static render, we use a placeholder or data-uri if available.
    return [
      'div', 
      { 'data-type': 'qrcode', 'data-text': HTMLAttributes.text, class: 'my-8 p-6 rounded-2xl border border-zinc-200 bg-white shadow-sm flex flex-col items-center gap-4' },
      ['div', { class: 'w-48 h-48 bg-zinc-100 rounded-lg flex items-center justify-center text-zinc-400 border border-dashed border-zinc-300' }, 'QR CODE'],
      ['div', { class: 'text-xs text-zinc-400 font-mono truncate max-w-full' }, HTMLAttributes.text]
    ];
  },
  addCommands() {
    return {
      setQRCode: (text) => ({ commands }) => {
        return commands.insertContent({ type: this.name, attrs: { text } });
      },
    };
  },
  addKeyboardShortcuts() {
    return {
      'Mod-Shift-q': () => this.editor.commands.setQRCode('https://linear.app'),
    };
  },
});
// Custom Poll Extension
const Poll = Node.create({
  name: 'poll',
  group: 'block',
  selectable: true,
  draggable: true,
  addAttributes() {
    return {
      question: { default: 'What is your favorite feature?' },
      options: { 
        default: [
          { text: 'AI Assistant', votes: 12 },
          { text: 'Slash Commands', votes: 8 },
          { text: 'Media Embeds', votes: 15 },
        ]
      },
    };
  },
  parseHTML() {
    return [{ tag: 'div[data-type="poll"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    const { question, options } = HTMLAttributes;
    const totalVotes = options.reduce((sum: number, opt: any) => sum + opt.votes, 0);

    return [
      'div', 
      { 'data-type': 'poll', class: 'my-8 p-6 rounded-2xl border border-zinc-200 bg-white shadow-sm' },
      ['div', { class: 'text-lg font-bold text-zinc-900 mb-6' }, question],
      ['div', { class: 'space-y-4' }, 
        ...options.map((opt: any) => {
          const percentage = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
          return ['div', { class: 'space-y-1' },
            ['div', { class: 'flex justify-between text-sm font-medium text-zinc-700' }, 
              ['span', {}, opt.text],
              ['span', { class: 'text-zinc-400' }, `${percentage}%`]
            ],
            ['div', { class: 'h-2 w-full bg-zinc-100 rounded-full overflow-hidden' }, 
              ['div', { style: `width: ${percentage}%; background-color: #8b5cf6`, class: 'h-full transition-all duration-700' }]
            ]
          ];
        })
      ],
      ['div', { class: 'mt-6 pt-4 border-t border-zinc-100 text-xs text-zinc-400 font-medium' }, `${totalVotes} votes total`]
    ];
  },
  addCommands() {
    return {
      setPoll: (options) => ({ commands }) => {
        return commands.insertContent({ type: this.name, attrs: options });
      },
    };
  },
  addKeyboardShortcuts() {
    return {
      'Mod-Shift-p': () => this.editor.commands.setPoll(),
    };
  },
});

// Custom Mathematics Extension (LaTeX)
const Mathematics = Node.create({
  name: 'mathematics',
  group: 'inline',
  inline: true,
  selectable: true,
  atom: true,
  addAttributes() {
    return {
      latex: { default: '' },
    };
  },
  parseHTML() {
    return [{ tag: 'span[data-type="math"]' }];
  },
  renderHTML({ node }) {
    return ['span', { 'data-type': 'math', 'data-latex': node.attrs.latex, class: 'math-node' }, `$${node.attrs.latex}$` ];
  },
  addCommands() {
    return {
      setMath: (latex) => ({ commands }) => {
        return commands.insertContent({ type: this.name, attrs: { latex } });
      },
    };
  },
  addKeyboardShortcuts() {
    return {
      'Mod-Shift-m': () => this.editor.commands.setMath('f(x) = '),
    };
  },
});

// Custom Callout Extension (Multi-type Alert Block)
const Callout = Node.create({
  name: 'callout',
  group: 'block',
  content: 'block+',
  draggable: true,
  addAttributes() {
    return {
      type: { default: 'info' }, // info, warning, success, error, tip, note
    };
  },
  parseHTML() {
    return [{ tag: 'div[data-type="callout"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    const type = HTMLAttributes['data-type'] || 'info';
    const styles: Record<string, string> = {
      info: 'bg-blue-50 border-blue-400 text-blue-900',
      warning: 'bg-amber-50 border-amber-400 text-amber-900',
      success: 'bg-emerald-50 border-emerald-400 text-emerald-900',
      error: 'bg-rose-50 border-rose-400 text-rose-900',
      tip: 'bg-purple-50 border-purple-400 text-purple-900',
      note: 'bg-zinc-100 border-zinc-400 text-zinc-900',
    };
    return [
      'div', 
      mergeAttributes(HTMLAttributes, { 
        'data-type': 'callout', 
        class: `p-6 rounded-xl border-l-4 my-6 shadow-sm flex gap-4 ${styles[type] || styles.info}` 
      }),
      ['div', { class: 'callout-content flex-1' }, 0]
    ];
  },
  addCommands() {
    return {
      setCallout: (type = 'info') => ({ commands }) => {
        return commands.insertContent({
          type: this.name,
          attrs: { type },
          content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Callout content here...' }] }]
        });
      },
    };
  },
  addKeyboardShortcuts() {
    return {
      'Mod-Shift-c': () => this.editor.commands.setCallout(),
    };
  },
});

// Custom Pullquote Extension
const Pullquote = Node.create({
  name: 'pullquote',
  group: 'block',
  content: 'inline*',
  draggable: true,
  parseHTML() { return [{ tag: 'blockquote[data-type="pullquote"]' }]; },
  renderHTML({ HTMLAttributes }) {
    return [
      'blockquote',
      mergeAttributes(HTMLAttributes, { 
        'data-type': 'pullquote', 
        class: 'text-2xl font-black text-center py-10 my-10 border-y-2 border-zinc-100 text-zinc-900 leading-tight italic px-12 relative before:content-["“"] before:absolute before:top-4 before:left-4 before:text-6xl before:text-zinc-100 after:content-["”"] after:absolute after:bottom-0 after:right-4 after:text-6xl after:text-zinc-100' 
      }),
      0
    ];
  },
  addCommands() {
    return {
      setPullquote: () => ({ commands }) => {
        return commands.insertContent({
          type: this.name,
          content: [{ type: 'text', text: 'Quote emphasis here...' }]
        });
      },
    };
  },
});

// Custom Preformatted Extension
const Preformatted = Node.create({
  name: 'preformatted',
  group: 'block',
  content: 'inline*',
  code: true,
  draggable: true,
  parseHTML() { return [{ tag: 'pre' }]; },
  renderHTML({ HTMLAttributes }) {
    return ['pre', mergeAttributes(HTMLAttributes, { class: 'bg-zinc-50 p-6 rounded-xl font-mono text-sm overflow-x-auto my-6 border border-zinc-200' }), 0];
  },
  addCommands() {
    return {
      setPreformatted: () => ({ commands }) => {
        return commands.insertContent({
          type: this.name,
          content: [{ type: 'text', text: 'Preformatted text here...' }]
        });
      },
    };
  },
});

// Custom Summary Extension (TL;DR)
const Summary = Node.create({
  name: 'summary',
  group: 'block',
  content: 'block+',
  draggable: true,
  parseHTML() { return [{ tag: 'div[data-type="summary"]' }]; },
  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      mergeAttributes(HTMLAttributes, { 
        'data-type': 'summary', 
        class: 'bg-zinc-900 text-white p-8 rounded-2xl my-8 relative overflow-hidden shadow-2xl' 
      }),
      ['div', { class: 'absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl' }],
      ['div', { class: 'relative z-10' }, 
        ['div', { class: 'text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-4 flex items-center gap-2' }, 
          ['span', { class: 'w-4 h-0.5 bg-purple-500' }], 'Quick Summary / TL;DR'
        ],
        ['div', { class: 'text-lg font-medium leading-relaxed italic' }, 0]
      ]
    ];
  },
  addCommands() {
    return {
      setSummary: () => ({ commands }) => {
        return commands.insertContent({
          type: this.name,
          content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Summary takeaway here...' }] }]
        });
      },
    };
  },
});

// Custom Definition Extension
const Definition = Node.create({
  name: 'definition',
  group: 'block',
  content: 'block+',
  draggable: true,
  parseHTML() { return [{ tag: 'div[data-type="definition"]' }]; },
  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      mergeAttributes(HTMLAttributes, { 
        'data-type': 'definition', 
        class: 'bg-indigo-50/50 border border-indigo-100 p-6 rounded-2xl my-6 flex flex-col gap-2' 
      }),
      ['div', { class: 'text-indigo-600 font-black text-sm uppercase tracking-wider' }, 'Term / Definition'],
      ['div', { class: 'text-zinc-900 leading-relaxed' }, 0]
    ];
  },
  addCommands() {
    return {
      setDefinition: () => ({ commands }) => {
        return commands.insertContent({
          type: this.name,
          content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Term: Definition content...' }] }]
        });
      },
    };
  },
});

// Custom FAQ Extension
const FAQ = Node.create({
  name: 'faq',
  group: 'block',
  content: 'block+',
  draggable: true,
  parseHTML() { return [{ tag: 'div[data-type="faq"]' }]; },
  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      mergeAttributes(HTMLAttributes, { 
        'data-type': 'faq', 
        class: 'border border-zinc-100 p-6 rounded-2xl my-6 flex flex-col gap-4 bg-white shadow-sm' 
      }),
      ['div', { class: 'flex gap-3' }, 
        ['div', { class: 'w-8 h-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center font-black shrink-0' }, 'Q'],
        ['div', { class: 'font-bold text-zinc-900 pt-1' }, 0]
      ]
    ];
  },
  addCommands() {
    return {
      setFAQ: () => ({ commands }) => {
        return commands.insertContent({
          type: this.name,
          content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Question: Answer content...' }] }]
        });
      },
    };
  },
});

// Custom Mermaid Extension (Diagrams)
const Mermaid = Node.create({
  name: 'mermaid',
  group: 'block',
  content: 'text*',
  marks: '',
  code: true,
  defining: true,
  draggable: true,
  parseHTML() {
    return [{ tag: 'pre', class: 'mermaid' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['pre', mergeAttributes(HTMLAttributes, { class: 'mermaid bg-zinc-50 p-6 rounded-xl border border-zinc-200 my-8 flex justify-center overflow-x-auto' }), 0];
  },
  addCommands() {
    return {
      setMermaid: () => ({ commands }) => {
        return commands.insertContent({ type: this.name, content: [{ type: 'text', text: 'graph TD\n  A[Start] --> B(Process)\n  B --> C{Decision}\n  C -->|Yes| D[Result]\n  C -->|No| E[End]' }] });
      },
    };
  },
  addKeyboardShortcuts() {
    return {
      'Mod-Shift-d': () => this.editor.commands.setMermaid(),
    };
  },
});

// Custom Toggle (Details) Extension
const Toggle = Node.create({
  name: 'toggle',
  group: 'block',
  content: 'paragraph block*',
  draggable: true,
  parseHTML() {
    return [{ tag: 'details' }];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      'details', 
      mergeAttributes(HTMLAttributes, { class: 'group border border-zinc-200 rounded-xl p-4 my-4 bg-zinc-50/50' }),
      ['summary', { class: 'cursor-pointer font-bold text-zinc-900 select-none list-none flex items-center gap-2' }, 
        ['span', { class: 'w-4 h-4 transition-transform group-open:rotate-90 text-zinc-400' }, '▶'],
        0
      ]
    ];
  },
  addCommands() {
    return {
      toggleDetails: () => ({ commands }) => {
        return commands.toggleNode(this.name, 'paragraph');
      },
    };
  },
  addKeyboardShortcuts() {
    return {
      'Mod-Shift-t': () => this.editor.commands.toggleDetails(),
    };
  },
});

// Custom Page Break Extension
const PageBreak = Node.create({
  name: 'pageBreak',
  group: 'block',
  selectable: true,
  draggable: true,
  parseHTML() {
    return [{ tag: 'hr', class: 'page-break' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['hr', mergeAttributes(HTMLAttributes, { class: 'page-break border-t-2 border-dashed border-zinc-200 my-12 relative after:content-["PAGE_BREAK"] after:absolute after:left-1/2 after:-translate-x-1/2 after:-top-3 after:bg-white after:px-2 after:text-[10px] after:text-zinc-400 after:font-bold' })];
  },
  addCommands() {
    return {
      setPageBreak: () => ({ commands }) => {
        return commands.insertContent({ type: this.name });
      },
    };
  },
  addKeyboardShortcuts() {
    return {
      'Mod-Enter': () => this.editor.commands.setPageBreak(),
    };
  },
});


// Custom TOC Extension (Table of Contents Block)
const TOC = Node.create({
  name: 'toc',
  group: 'block',
  atom: true,
  draggable: true,
  addAttributes() {
    return {
      items: { default: [] },
    };
  },
  parseHTML() {
    return [{ tag: 'div[data-type="toc"]' }];
  },
  renderHTML({ node }) {
    return [
      'div', 
      { 'data-type': 'toc', class: 'toc-block bg-zinc-50 rounded-xl p-6 my-8 border border-zinc-200' },
      ['div', { class: 'text-sm font-bold text-zinc-400 uppercase tracking-widest mb-4' }, 'Table of Contents'],
      ['div', { class: 'space-y-2' }, 'Loading headings...'] // Placeholder for SSR/Static
    ];
  },
  addCommands() {
    return {
      insertTOC: () => ({ commands }) => {
        return commands.insertContent({ type: this.name });
      },
    };
  },
});


// Custom Word Spacing Extension
const WordSpacing = Extension.create({
  name: 'wordSpacing',
  addOptions() {
    return {
      types: ['paragraph', 'heading', 'list', 'blockquote'],
    };
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          wordSpacing: {
            default: null,
            parseHTML: element => element.style.wordSpacing,
            renderHTML: attributes => {
              if (!attributes.wordSpacing) return {};
              return { style: `word-spacing: ${attributes.wordSpacing}` };
            },
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      setWordSpacing: spacing => ({ commands }) => {
        return this.options.types.every((type: string) => commands.updateAttributes(type, { wordSpacing: spacing }));
      },
    };
  },
});


// Custom Iframe Extension (Generic Embed)
const Iframe = Node.create({
  name: 'iframe',
  group: 'block',
  selectable: true,
  draggable: true,
  atom: true,
  addAttributes() {
    return {
      src: { default: null },
      width: { default: '100%' },
      height: { default: 450 },
      frameborder: { default: 0 },
      allowfullscreen: { default: true },
    };
  },
  parseHTML() {
    return [{ tag: 'iframe' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['div', { class: 'embed-container' }, ['iframe', mergeAttributes(HTMLAttributes)]];
  },
  addCommands() {
    return {
      setIframe: (options) => ({ commands }) => {
        return commands.insertContent({ type: this.name, attrs: options });
      },
    };
  },
});

// Custom Native Video Extension
const Video = Node.create({
  name: 'video',
  group: 'block',
  selectable: true,
  draggable: true,
  atom: true,
  addAttributes() {
    return {
      src: { default: null },
      controls: { default: true },
    };
  },
  parseHTML() {
    return [{ tag: 'video' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['video', mergeAttributes(HTMLAttributes, { class: 'w-full rounded-xl shadow-lg my-8' })];
  },
  addCommands() {
    return {
      setVideo: (options) => ({ commands }) => {
        return commands.insertContent({ type: this.name, attrs: options });
      },
    };
  },
});

// Custom Text Transform Extension
const TextTransform = Mark.create({
  name: 'textTransform',
  addOptions() {
    return {
      HTMLAttributes: {},
    };
  },
  addAttributes() {
    return {
      transform: {
        default: null,
        parseHTML: element => element.style.textTransform,
        renderHTML: attributes => {
          if (!attributes.transform) return {};
          return { style: `text-transform: ${attributes.transform}` };
        },
      },
    };
  },
  parseHTML() {
    return [{ tag: 'span[style*="text-transform"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(this.options.HTMLAttributes, HTMLAttributes), 0];
  },
  addCommands() {
    return {
      setTextTransform: transform => ({ commands }) => {
        return commands.setMark(this.name, { transform });
      },
      unsetTextTransform: () => ({ commands }) => {
        return commands.unsetMark(this.name);
      },
    };
  },
});

// Custom Letter Spacing Extension
const LetterSpacing = Mark.create({
  name: 'letterSpacing',
  addAttributes() {
    return {
      spacing: {
        default: null,
        parseHTML: element => element.style.letterSpacing,
        renderHTML: attributes => {
          if (!attributes.spacing) return {};
          return { style: `letter-spacing: ${attributes.spacing}` };
        },
      },
    };
  },
  parseHTML() {
    return [{ tag: 'span[style*="letter-spacing"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes), 0];
  },
  addCommands() {
    return {
      setLetterSpacing: spacing => ({ commands }) => {
        return commands.setMark(this.name, { spacing });
      },
      unsetLetterSpacing: () => ({ commands }) => {
        return commands.unsetMark(this.name);
      },
    };
  },
});

// Custom FontSize (Big Text) Extension
const FontSize = Mark.create({
  name: 'fontSize',
  addAttributes() {
    return {
      size: {
        default: null,
        parseHTML: element => element.style.fontSize,
        renderHTML: attributes => {
          if (!attributes.size) return {};
          return { style: `font-size: ${attributes.size}` };
        },
      },
    };
  },
  parseHTML() {
    return [{ tag: 'span[style*="font-size"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes), 0];
  },
  addCommands() {
    return {
      setFontSize: size => ({ commands }) => {
        return commands.setMark(this.name, { size });
      },
      unsetFontSize: () => ({ commands }) => {
        return commands.unsetMark(this.name);
      },
    };
  },
});

// Custom FontWeight Extension
const FontWeight = Mark.create({
  name: 'fontWeight',
  addAttributes() {
    return {
      weight: {
        default: null,
        parseHTML: element => element.style.fontWeight,
        renderHTML: attributes => {
          if (!attributes.weight) return {};
          return { style: `font-weight: ${attributes.weight}` };
        },
      },
    };
  },
  parseHTML() {
    return [{ tag: 'span[style*="font-weight"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes), 0];
  },
  addCommands() {
    return {
      setFontWeight: weight => ({ commands }) => {
        return commands.setMark(this.name, { weight });
      },
      unsetFontWeight: () => ({ commands }) => {
        return commands.unsetMark(this.name);
      },
    };
  },
});

// Custom Opacity Extension
const Opacity = Mark.create({
  name: 'opacity',
  addAttributes() {
    return {
      value: {
        default: null,
        parseHTML: element => element.style.opacity,
        renderHTML: attributes => {
          if (!attributes.value) return {};
          return { style: `opacity: ${attributes.value}` };
        },
      },
    };
  },
  parseHTML() {
    return [{ tag: 'span[style*="opacity"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes), 0];
  },
  addCommands() {
    return {
      setOpacity: value => ({ commands }) => {
        return commands.setMark(this.name, { value });
      },
      unsetOpacity: () => ({ commands }) => {
        return commands.unsetMark(this.name);
      },
    };
  },
});

// Custom Gradient Text Extension
const GradientText = Mark.create({
  name: 'gradientText',
  addAttributes() {
    return {
      gradient: {
        default: null,
        parseHTML: element => element.style.backgroundImage,
        renderHTML: attributes => {
          if (!attributes.gradient) return {};
          return { 
            style: `background-image: ${attributes.gradient}; -webkit-background-clip: text; -webkit-text-fill-color: transparent; display: inline-block;` 
          };
        },
      },
    };
  },
  parseHTML() {
    return [{ tag: 'span[style*="background-clip: text"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes), 0];
  },
  addCommands() {
    return {
      setGradient: gradient => ({ commands }) => {
        return commands.setMark(this.name, { gradient });
      },
      unsetGradient: () => ({ commands }) => {
        return commands.unsetMark(this.name);
      },
    };
  },
});

// Custom Anchor Extension
const Anchor = Extension.create({
  name: 'anchor',
  addGlobalAttributes() {
    return [
      {
        types: ['heading', 'paragraph', 'blockquote'],
        attributes: {
          id: {
            default: null,
            parseHTML: element => element.getAttribute('id'),
            renderHTML: attributes => {
              if (!attributes.id) return {};
              return { id: attributes.id };
            },
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      setAnchor: (id) => ({ commands }) => {
        return commands.updateAttributes('heading', { id }) || commands.updateAttributes('paragraph', { id });
      },
      removeAnchor: () => ({ commands }) => {
        return commands.updateAttributes('heading', { id: null }) || commands.updateAttributes('paragraph', { id: null });
      },
    };
  },
});
// Custom Indent Extension
const Indent = Extension.create({
  name: 'indent',
  addOptions() {
    return {
      types: ['paragraph', 'heading', 'blockquote', 'listItem'],
      indentLevels: [0, 24, 48, 72, 96],
      defaultIndentLevel: 0,
    };
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          indent: {
            default: this.options.defaultIndentLevel,
            renderHTML: attributes => {
              if (attributes.indent === 0) return {};
              return { style: `margin-left: ${attributes.indent}px` };
            },
            parseHTML: element => parseInt(element.style.marginLeft) || 0,
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      indent: () => ({ tr, state, dispatch }) => {
        const { selection } = state;
        tr = tr.setSelection(selection);
        tr.steps.forEach((step: any) => {
          if (step.from) {
            const node = state.doc.nodeAt(step.from);
            if (node && this.options.types.includes(node.type.name)) {
              const currentIndent = node.attrs.indent || 0;
              const nextIndent = Math.min(currentIndent + 24, 96);
              tr.setNodeMarkup(step.from, undefined, { ...node.attrs, indent: nextIndent });
            }
          }
        });
        if (dispatch) dispatch(tr);
        return true;
      },
      outdent: () => ({ tr, state, dispatch }) => {
        const { selection } = state;
        tr = tr.setSelection(selection);
        // Simplified logic for single node outdent
        const pos = selection.$from.before(1);
        const node = tr.doc.nodeAt(pos);
        if (node && this.options.types.includes(node.type.name)) {
          const currentIndent = node.attrs.indent || 0;
          const nextIndent = Math.max(currentIndent - 24, 0);
          tr.setNodeMarkup(pos, undefined, { ...node.attrs, indent: nextIndent });
        }
        if (dispatch) dispatch(tr);
        return true;
      },
      resetIndent: () => ({ tr, state, dispatch }) => {
        const pos = state.selection.$from.before(1);
        const node = tr.doc.nodeAt(pos);
        if (node) {
          tr.setNodeMarkup(pos, undefined, { ...node.attrs, indent: 0 });
        }
        if (dispatch) dispatch(tr);
        return true;
      }
    };
  },
});

// Custom LineHeight Extension
const LineHeight = Extension.create({
  name: 'lineHeight',
  addOptions() {
    return {
      types: ['paragraph', 'heading'],
      defaultLineHeight: 'normal',
    };
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          lineHeight: {
            default: this.options.defaultLineHeight,
            renderHTML: attributes => {
              if (attributes.lineHeight === 'normal') return {};
              return { style: `line-height: ${attributes.lineHeight}` };
            },
            parseHTML: element => element.style.lineHeight || 'normal',
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      setLineHeight: lineHeight => ({ commands }) => {
        return commands.updateAttributes('paragraph', { lineHeight }) || commands.updateAttributes('heading', { lineHeight });
      },
      unsetLineHeight: () => ({ commands }) => {
        return commands.updateAttributes('paragraph', { lineHeight: 'normal' }) || commands.updateAttributes('heading', { lineHeight: 'normal' });
      },
    };
  },
});

// Custom ParagraphSpacing Extension
const ParagraphSpacing = Extension.create({
  name: 'paragraphSpacing',
  addOptions() {
    return {
      types: ['paragraph', 'heading'],
      defaultSpacing: '0px',
    };
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          marginTop: {
            default: this.options.defaultSpacing,
            renderHTML: attributes => {
              if (attributes.marginTop === '0px') return {};
              return { style: `margin-top: ${attributes.marginTop}` };
            },
            parseHTML: element => element.style.marginTop || '0px',
          },
          marginBottom: {
            default: this.options.defaultSpacing,
            renderHTML: attributes => {
              if (attributes.marginBottom === '0px') return {};
              return { style: `margin-bottom: ${attributes.marginBottom}` };
            },
            parseHTML: element => element.style.marginBottom || '0px',
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      setParagraphSpacing: (top, bottom) => ({ commands }: any) => {
        return commands.updateAttributes('paragraph', { marginTop: top, marginBottom: bottom }) || commands.updateAttributes('heading', { marginTop: top, marginBottom: bottom });
      },
    };
  },
});

// Custom Columns Extension
const Column = Node.create({
  name: 'column',
  content: 'block+',
  addAttributes() {
    return {
      width: { default: '100%' },
    };
  },
  parseHTML() { return [{ tag: 'div[data-type="column"]' }]; },
  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'column', class: 'flex-1 min-w-0' }), 0];
  },
});

const Columns = Node.create({
  name: 'columns',
  group: 'block',
  content: 'column+',
  addAttributes() {
    return {
      count: { default: 2 },
    };
  },
  parseHTML() { return [{ tag: 'div[data-type="columns"]' }]; },
  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'columns', class: 'flex gap-8 my-8' }), 0];
  },
  addCommands() {
    return {
      setColumns: count => ({ commands }) => {
        const columns = Array.from({ length: count }, () => ({ type: 'column', content: [{ type: 'paragraph' }] }));
        return commands.insertContent({ type: this.name, attrs: { count }, content: columns });
      },
    };
  },
});

export const getExtensions = (placeholder: string = 'Start writing...') => [
  StarterKit.configure({
    horizontalRule: false,
    underline: false,
    link: false,
    heading: {
      levels: [1, 2, 3, 4, 5, 6],
      HTMLAttributes: {
        class: 'font-bold text-zinc-900 tracking-tight scroll-mt-20',
      },
    },
    codeBlock: {
      HTMLAttributes: {
        class: 'rounded-lg bg-zinc-950 p-4 font-mono text-sm text-zinc-300 my-6 border border-zinc-800 shadow-xl',
      },
    },
    paragraph: {
      HTMLAttributes: {
        class: 'text-lg leading-relaxed text-zinc-700',
      },
    },
    blockquote: {
      HTMLAttributes: {
        class: 'border-l-4 border-purple-500 pl-4 italic text-zinc-700',
      },
    },
    bulletList: false,
    orderedList: false,
  }),
  Underline,
  Link.configure({
    openOnClick: false,
    HTMLAttributes: {
      class: 'text-purple-600 underline cursor-pointer hover:text-purple-700 transition-colors',
    },
    validate: href => /^https?:\/\//.test(href) || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#'),
  }),
  CustomImage.configure({
    HTMLAttributes: {
      class: 'rounded-xl border border-zinc-200 shadow-lg max-w-full h-auto mx-auto my-8 transition-all duration-300',
    },
  }),
  TextAlign.configure({
    types: ['heading', 'paragraph'],
  }),
  Placeholder.configure({
    placeholder,
    emptyEditorClass: 'is-editor-empty',
  }),
  SlashCommands.configure({
    suggestion: suggestionSettings,
  }),
  TaskList.configure({
    HTMLAttributes: {
      class: 'not-prose pl-2',
    },
  }),
  TaskItem.configure({
    nested: true,
    HTMLAttributes: {
      class: 'flex items-start gap-3 my-2',
    },
  }),
  Indent,
  LineHeight,
  ParagraphSpacing,
  FontFamily,
  WordSpacing,
  Column,
  Columns,
  Anchor,
  Highlight.configure({ multicolor: true }),
  Superscript,
  Subscript,
  TextStyle,
  Color,
  FontWeight,
  Opacity,
  GradientText,
  TextTransform,
  LetterSpacing,
  FontSize,
  Youtube.configure({
    inline: false,
    HTMLAttributes: {
      class: 'w-full aspect-video rounded-xl shadow-lg my-8',
    },
  }),
  Iframe,
  Video,
  Table.configure({
    resizable: true,
    HTMLAttributes: {
      class: 'border-collapse table-fixed w-full my-8 rounded-lg overflow-hidden border border-zinc-200',
    },
  }),
  TableRow,
  TableHeader.configure({
    HTMLAttributes: {
      class: 'bg-zinc-50 border border-zinc-200 p-2 font-bold text-zinc-900',
    },
  }),
  TableCell.configure({
    HTMLAttributes: {
      class: 'border border-zinc-200 p-2 text-zinc-700',
    },
  }),
  TOC,
  HorizontalRule.configure({
    HTMLAttributes: {
      class: 'border-t border-zinc-200 my-10',
    },
  }),
  Callout,
  Pullquote,
  Preformatted,
  Summary,
  Definition,
  FAQ,
  Toggle,
  Mathematics,
  Mermaid,
  PageBreak,
  Progress,
  StarRating,
  QRCode,
  Poll,
  Mention.configure({
    HTMLAttributes: {
      class: 'mention bg-purple-100 text-purple-700 px-1 rounded font-medium',
    },
    suggestion: mentionSuggestion,
  }),
  EmojiExtension,
  CustomBulletList.configure({
    HTMLAttributes: {
      class: 'ml-6 space-y-1',
    },
  }),
  CustomOrderedList.configure({
    HTMLAttributes: {
      class: 'ml-6 space-y-1',
    },
  }),
];
