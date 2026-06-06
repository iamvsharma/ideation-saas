import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import { common, createLowlight } from 'lowlight';
import { ReactRenderer } from '@tiptap/react';
import tippy from 'tippy.js';
import { SlashCommand, getSuggestionItems } from './extensions/slash-command';
import { CommandList } from '../components/editor/CommandList';
import { CTABlock } from './extensions/cta-block';

const lowlight = createLowlight(common);

/**
 * Shared TipTap configuration.
 * Modular design allows adding AI or slash commands by appending to this array.
 */
export const getTiptapExtensions = (placeholder?: string) => [
  StarterKit.configure({
    heading: {
      levels: [1, 2, 3],
    },
    // We disable these to use custom configurations if needed later
    codeBlock: false,
    horizontalRule: {
      HTMLAttributes: {
        class: 'border-t border-zinc-800 my-12',
      },
    },
  }),
  CTABlock,
  TaskList.configure({
    HTMLAttributes: {
      class: 'not-prose pl-2 space-y-2',
    },
  }),
  TaskItem.configure({
    nested: true,
    HTMLAttributes: {
      class: 'flex items-start gap-3',
    },
  }),
  CodeBlockLowlight.configure({
    lowlight,
    HTMLAttributes: {
      class: 'rounded-xl bg-zinc-900 border border-zinc-800 p-6 font-mono text-sm leading-relaxed my-8',
    },
  }),
  Link.configure({
    openOnClick: false,
    HTMLAttributes: {
      class: 'text-blue-500 hover:text-blue-400 underline transition-colors cursor-pointer',
    },
  }),
  Image.configure({
    HTMLAttributes: {
      class: 'rounded-2xl border border-zinc-800 my-8 max-w-full h-auto shadow-2xl',
    },
  }),
  Placeholder.configure({
    placeholder: placeholder || 'Start writing your story...',
    emptyEditorClass: 'is-editor-empty',
  }),
  SlashCommand.configure({
    suggestion: {
      items: getSuggestionItems,
      render: () => {
        let component: any;
        let popup: any;

        return {
          onStart: (props: any) => {
            component = new ReactRenderer(CommandList, {
              props,
              editor: props.editor,
            });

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
            component.updateProps(props);
            
            if (props.clientRect) {
              requestAnimationFrame(() => {
                popup[0]?.setProps({
                  getReferenceClientRect: props.clientRect,
                });
              });
            }
          },
          onKeyDown(props: any) {
            if (props.event.key === 'Escape') {
              popup[0].hide();
              return true;
            }
            return component.ref?.onKeyDown(props);
          },
          onExit() {
            popup[0].destroy();
            component.destroy();
          },
        };
      },
    },
  }),
];
