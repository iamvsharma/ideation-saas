'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { BlogPost, BlogFilters } from '../types';

interface BlogResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

export function useBlogPosts(filters?: BlogFilters) {
  return useQuery({
    queryKey: ['blog-posts', filters],
    queryFn: async () => {
      const searchParams = new URLSearchParams();
      if (filters?.status) searchParams.set('status', filters.status);
      if (filters?.authorId) searchParams.set('authorId', filters.authorId.toString());
      if (filters?.search) searchParams.set('search', filters.search);
      
      const res = await fetch(`/api/blog?${searchParams.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch posts');
      const result = await res.json() as BlogResponse<{ data: BlogPost[]; total: number }>;
      return result.data;
    },
  });
}

export function useBlogPost(slugOrId: string) {
  return useQuery({
    queryKey: ['blog-post', slugOrId],
    queryFn: async () => {
      const res = await fetch(`/api/blog/${slugOrId}`);
      if (!res.ok) throw new Error('Failed to fetch post');
      const result = await res.json() as BlogResponse<BlogPost>;
      return result.data;
    },
    enabled: !!slugOrId,
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: Partial<BlogPost>) => {
      const res = await fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to create post');
      const result = await res.json() as BlogResponse<BlogPost>;
      return result.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blog-posts'] });
    },
  });
}

export function useUpdatePost() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<BlogPost> }) => {
      const res = await fetch(`/api/blog/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to update post');
      const result = await res.json() as BlogResponse<BlogPost>;
      return result.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['blog-posts'] });
      queryClient.invalidateQueries({ queryKey: ['blog-post', data.id] });
      queryClient.invalidateQueries({ queryKey: ['blog-post', data.slug] });
    },
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/blog/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete post');
      const result = await res.json() as BlogResponse<void>;
      return result.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blog-posts'] });
    },
  });
}
