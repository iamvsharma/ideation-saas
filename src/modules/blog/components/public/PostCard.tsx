import React from 'react';
import { BlogPost } from '../../types';
import Link from 'next/link';

interface PostCardProps {
  post: BlogPost;
  baseUrl?: string;
}

export const PostCard: React.FC<PostCardProps> = ({ post, baseUrl = '/blog' }) => {
  return (
    <article className="group relative flex flex-col items-start p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-all duration-300">
      {post.coverImage && (
        <div className="relative w-full aspect-[16/9] mb-4 overflow-hidden rounded-lg">
          <img 
            src={post.coverImage} 
            alt={post.title}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      
      <div className="flex items-center gap-x-3 text-xs mb-3">
        <time dateTime={post.publishedAt?.toISOString()} className="text-zinc-500">
          {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : 'Draft'}
        </time>
        {post.tags?.[0] && (
          <span className="relative z-10 rounded-full bg-zinc-800 px-3 py-1.5 font-medium text-zinc-400">
            {post.tags[0]}
          </span>
        )}
      </div>

      <h3 className="text-lg font-semibold leading-6 text-zinc-100 group-hover:text-white transition-colors">
        <Link href={`${baseUrl}/${post.slug}`}>
          <span className="absolute inset-0" />
          {post.title}
        </Link>
      </h3>
      
      {post.excerpt && (
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-400">
          {post.excerpt}
        </p>
      )}

      <div className="mt-4 flex items-center gap-x-2 text-sm font-medium text-blue-400">
        Read more
        <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 group-hover:translate-x-1 transition-transform">
          <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 11-1.04-1.08l4.158-3.92H3.75A.75.75 0 013 10z" clipRule="evenodd" />
        </svg>
      </div>
    </article>
  );
};
