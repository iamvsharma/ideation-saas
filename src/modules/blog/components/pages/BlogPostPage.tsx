import React from 'react';
import { notFound } from 'next/navigation';
import { BlogService } from '../../services/blog.service';

interface BlogPostPageProps {
  service: BlogService;
  slug: string;
}

export async function BlogPostPage({ service, slug }: BlogPostPageProps) {
  const post = await service.getPost(slug);

  if (!post || post.status !== 'published') {
    notFound();
  }

  return (
    <article className="min-h-screen bg-black pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-12">
          <div className="flex items-center gap-x-4 text-xs mb-6">
            <time dateTime={post.publishedAt?.toISOString()} className="text-zinc-500">
              {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              }) : ''}
            </time>
            <span className="h-4 w-px bg-zinc-800" />
            <span className="text-zinc-400 font-medium">By {post.authorId}</span>
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl mb-8 leading-tight">
            {post.title}
          </h1>

          {post.coverImage && (
            <div className="relative w-full aspect-[2/1] rounded-2xl overflow-hidden mb-12 border border-zinc-800">
              <img 
                src={post.coverImage} 
                alt={post.title}
                className="object-cover w-full h-full"
              />
            </div>
          )}
        </header>

        <div 
          className="prose prose-invert prose-zinc max-w-none 
          prose-headings:text-zinc-100 prose-p:text-zinc-400 prose-p:leading-relaxed 
          prose-strong:text-zinc-200 prose-a:text-blue-400 hover:prose-a:text-blue-300
          prose-code:text-zinc-300 prose-code:bg-zinc-900 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none"
          dangerouslySetInnerHTML={{ __html: post.content }} 
        />

        <footer className="mt-16 pt-8 border-t border-zinc-800">
          <div className="flex flex-wrap gap-2">
            {post.tags?.map(tag => (
              <span key={tag} className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-400">
                #{tag}
              </span>
            ))}
          </div>
        </footer>
      </div>
    </article>
  );
}
