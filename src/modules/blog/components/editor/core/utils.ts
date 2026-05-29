import { Editor } from '@tiptap/react';

/**
 * Utility to handle image uploads and return a local preview URL
 * In a real app, this would upload to a CDN/Storage and return a permanent URL.
 */
export const handleImageUpload = async (file: File): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      resolve(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  });
};

/**
 * Validates and prompts for a link URL
 */
export const promptForLink = (editor: Editor, options: { target?: string } = {}) => {
  const previousUrl = editor.getAttributes('link').href;
  const url = window.prompt('Enter URL:', previousUrl || '');

  if (url === null) return; // Cancelled

  if (url === '') {
    editor.chain().focus().extendMarkRange('link').unsetLink().run();
    return;
  }

  // If we have a selection but no link, setLink will apply to selection
  // If we have no selection and no link, this might do nothing (TipTap default)
  editor.chain().focus().extendMarkRange('link').setLink({ href: url, ...options }).run();
};
