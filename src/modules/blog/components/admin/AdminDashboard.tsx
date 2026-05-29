'use client';

import React, { useState } from 'react';
import { useBlogPosts, useDeletePost } from '../../hooks/use-blog';
import { BlogPost } from '../../types';
import { DeletePostModal } from './DeletePostModal';
import Link from 'next/link';
import { Edit, Plus, Trash2, Globe, FileText } from 'lucide-react';

interface AdminDashboardProps {
  initialPosts?: BlogPost[];
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ initialPosts }) => {
  const { data, isLoading, error } = useBlogPosts();
  const deleteMutation = useDeletePost();
  
  // Use initial data if available, otherwise use query data
  const posts = data?.data || initialPosts || [];
  
  // Modal State
  const [postToDelete, setPostToDelete] = useState<BlogPost | null>(null);

  const handleDelete = async () => {
    if (!postToDelete) return;
    try {
      await deleteMutation.mutateAsync(postToDelete.id.toString());
      setPostToDelete(null);
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  if (isLoading) return <div className="p-8 text-zinc-500 animate-pulse text-center">Loading posts...</div>;
  if (error) return <div className="p-8 text-red-400 text-center text-sm font-medium">Error loading posts</div>;

  return (
    <div className="space-y-8 p-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-100 tracking-tight">Blog Dashboard</h1>
          <p className="mt-2 text-zinc-500">Manage your content and publication lifecycle.</p>
        </div>
        <Link 
          href="/admin/blog/new"
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/10"
        >
          <Plus className="w-4 h-4" />
          New Post
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {posts.map((post) => (
          <div 
            key={post.id}
            className="group relative flex items-center justify-between p-5 bg-zinc-900/50 border border-zinc-800 rounded-2xl hover:border-zinc-700 hover:bg-zinc-900 transition-all duration-300"
          >
            <div className="flex items-center gap-6">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                post.status === 'published' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-zinc-800 text-zinc-500'
              }`}>
                {post.status === 'published' ? <Globe className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
              </div>
              
              <div>
                <h3 className="font-semibold text-zinc-100 group-hover:text-white transition-colors">
                  {post.title}
                </h3>
                <div className="mt-1 flex items-center gap-x-3 text-xs text-zinc-500">
                  <span className={`px-2 py-0.5 rounded-md font-medium uppercase tracking-wider ${
                    post.status === 'published' 
                      ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                      : 'bg-zinc-800 text-zinc-500 border border-zinc-700/50'
                  }`}>
                    {post.status}
                  </span>
                  <span>•</span>
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  <span>•</span>
                  <span className="font-mono text-[10px] bg-zinc-800/50 px-1.5 py-0.5 rounded text-zinc-600">
                    ID: {post.id.toString().slice(0, 8)}...
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={`/admin/blog/edit/${post.id}`}
                className="p-2.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-xl transition-all"
              >
                <Edit className="w-5 h-5" />
              </Link>
              <button
                onClick={() => setPostToDelete(post)}
                className="p-2.5 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}

        {(!posts || posts.length === 0) && (
          <div className="text-center py-20 border border-dashed border-zinc-800 rounded-3xl">
            <p className="text-zinc-500 italic">No posts found. Create your first masterpiece!</p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <DeletePostModal
        isOpen={!!postToDelete}
        onClose={() => setPostToDelete(null)}
        onConfirm={handleDelete}
        postTitle={postToDelete?.title || ''}
        isDeleting={deleteMutation.isPending}
      />
    </div>
  );
};
