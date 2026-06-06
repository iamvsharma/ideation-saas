'use client';

import React from 'react';
import Link from 'next/link';
import { FileText } from 'lucide-react';
import { Card, Text, DataTable } from '@/design-system/components';

export default function TopPostsSection() {
  const topPosts = [
    { id: 1, title: 'How AI is Revolutionizing SaaS in 2026', views: '12.4K', engagement: '5.2%', category: 'AI & Technology' },
    { id: 2, title: '10 SaaS Growth Strategies That Actually Work', views: '8.7K', engagement: '4.1%', category: 'Marketing' },
    { id: 3, title: 'SaaS Product Design Best Practices', views: '6.3K', engagement: '3.8%', category: 'Design' },
    { id: 4, title: 'Security in SaaS: A Complete Guide', views: '15.2K', engagement: '6.3%', category: 'Product' },
    { id: 5, title: 'SaaS Pricing Models: Which One to Choose?', views: '4.9K', engagement: '2.9%', category: 'Business' },
  ];

  const columns = [
    {
      key: 'title' as const,
      header: 'Post Title',
      render: (item: typeof topPosts[0]) => (
        <div className="flex items-center gap-3 pr-4">
          <div className="w-8 h-8 rounded-lg bg-[var(--action-secondary)] flex items-center justify-center shrink-0 border border-[var(--border-default)]">
            <FileText className="w-3.5 h-3.5 text-[var(--action-primary)]" />
          </div>
          <Text variant="body" className="font-bold text-[var(--text-primary)] line-clamp-1">
            {item.title}
          </Text>
        </div>
      ),
    },
    {
      key: 'views' as const,
      header: 'Views',
      sortable: true,
    },
    {
      key: 'engagement' as const,
      header: 'Engagement',
      sortable: true,
    },
  ];

  return (
    <div className="lg:col-span-5 flex flex-col">
      <Card variant="default" className="flex-1 flex flex-col justify-between">
        <Card.Header className="flex flex-row items-center justify-between space-y-0">
          <Card.Title className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
            Top Performing Posts
          </Card.Title>
          <Link href="/admin/blog" className="text-[10px] font-bold text-[var(--action-primary)] hover:opacity-80 uppercase tracking-widest">
            View all
          </Link>
        </Card.Header>
        <Card.Content className="space-y-4">
          <DataTable data={topPosts} columns={columns} pageSize={5} />
        </Card.Content>
      </Card>
    </div>
  );
}
