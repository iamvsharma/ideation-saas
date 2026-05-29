import { Extension } from '@tiptap/core';
import Suggestion from '@tiptap/suggestion';

/**
 * SlashCommand Extension
 * Triggers a command menu when the user types '/'
 */
export const SlashCommand = Extension.create({
  name: 'slashCommand',

  addOptions() {
    return {
      suggestion: {
        char: '/',
        command: ({ editor, range, props }: any) => {
          props.command({ editor, range });
        },
      },
    };
  },

  addProseMirrorPlugins() {
    return [
      Suggestion({
        editor: this.editor,
        ...this.options.suggestion,
      }),
    ];
  },
});

/**
 * Define the available commands for the slash menu.
 */
export const getSuggestionItems = ({ query }: { query: string }) => {
  return [
    {
      title: 'Heading 2',
      description: 'Medium section heading.',
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).setNode('heading', { level: 2 }).run();
      },
    },
    {
      title: 'Heading 3',
      description: 'Small section heading.',
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).setNode('heading', { level: 3 }).run();
      },
    },
    {
      title: 'Bullet List',
      description: 'Create a simple bulleted list.',
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).toggleBulletList().run();
      },
    },
    {
      title: 'Numbered List',
      description: 'Create a list with numbering.',
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).toggleOrderedList().run();
      },
    },
    {
      title: 'Quote',
      description: 'Capture a quotation.',
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).toggleBlockquote().run();
      },
    },
    {
      title: 'Code Block',
      description: 'Code snippet with syntax highlighting.',
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).toggleCodeBlock().run();
      },
    },
    {
      title: 'Divider',
      description: 'Visually separate sections.',
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).setHorizontalRule().run();
      },
    },
    {
      title: 'Task List',
      description: 'Checklist for tracking items.',
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).toggleTaskList().run();
      },
    },
    {
      title: 'Image',
      description: 'Insert an image from a URL.',
      command: ({ editor, range }: any) => {
        const url = window.prompt('Enter Image URL');
        if (url) {
          editor.chain().focus().deleteRange(range).setImage({ src: url }).run();
        }
      },
    },
    {
      title: 'AI Write',
      description: 'Generate content using AI.',
      command: async ({ editor, range }: any) => {
        const prompt = window.prompt('What should I write about?');
        if (!prompt) return;

        // Show loading state
        editor.chain().focus().deleteRange(range).insertContent('🤖 AI is thinking...').run();

        try {
          const response = await fetch('/api/blog/ai/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt, context: editor.getText() }),
          });

          const data = await response.json();
          
          // Remove loading state and insert content
          // We need to find where the "AI is thinking" text was inserted
          // A safer way is to use a transaction
          editor.chain().focus().insertContent(data.content).run();
        } catch (error) {
          console.error('AI Write failed:', error);
          editor.chain().focus().insertContent(' [AI Error: Failed to generate content]').run();
        }
      },
    },
    {
      title: 'CTA Block',
      description: 'Insert a high-conversion SaaS banner.',
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).insertContent({ type: 'ctaBlock' }).run();
      },
    },
  ].filter(item => item.title.toLowerCase().includes(query.toLowerCase()));
};
