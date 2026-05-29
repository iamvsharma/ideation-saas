import React from 'react';
import { BlogPost } from '../../types';
import { PostCard } from './PostCard';

interface PostFeedProps {
  posts: BlogPost[];
  baseUrl?: string;
  className?: string;
}

export const PostFeed: React.FC<PostFeedProps> = ({ posts, baseUrl, className = '' }) => {
  if (posts.length === 0) {
    return (
      <div className="text-center py-20 border border-dashed border-zinc-800 rounded-3xl">
        <p className="text-zinc-500">No posts found.</p>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${className}`}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} baseUrl={baseUrl} />
      ))}
    </div>
  );
};
