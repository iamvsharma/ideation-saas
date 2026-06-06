'use client';

import { useState, useCallback } from 'react';
import { BlogPost } from '../types';

export function usePostEditor(initialPost?: Partial<BlogPost>) {
  const [post, setPost] = useState<Partial<BlogPost>>(initialPost || {
    title: '',
    content: '',
    status: 'draft',
    tags: [],
  });

  const updateField = useCallback((field: keyof BlogPost, value: any) => {
    setPost(prev => ({ ...prev, [field]: value }));
  }, []);

  const isDirty = JSON.stringify(post) !== JSON.stringify(initialPost || {});

  return {
    post,
    setPost,
    updateField,
    isDirty,
  };
}
