import React from 'react';
import { BlogService } from '../../services/blog.service';
import { PostFeed } from '../public/PostFeed';

interface BlogFeedPageProps {
  service: BlogService;
  title?: string;
  description?: string;
}

export async function BlogFeedPage({ 
  service, 
  title = "Our Blog", 
  description = "Insights and updates from the team." 
}: BlogFeedPageProps) {
  const { data: posts } = await service.listPosts({ status: 'published' });

  return (
    <div className="min-h-screen bg-black pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 max-w-2xl">
          <h1 className="text-4xl font-bold text-zinc-100 tracking-tight sm:text-6xl bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-400">
            {description}
          </p>
        </header>
        
        <PostFeed posts={posts} />
      </div>
    </div>
  );
}
