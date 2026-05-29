'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Search, Sparkles, Target, Info, MessageSquare } from 'lucide-react';
import { BlogPlugin } from './types';

// Lazy load heavy components for performance
const SEOPanel = dynamic(() => import('../components/editor/RightSidebar/panels/SEOPanel').then(mod => mod.SEOPanel), {
  loading: () => <div className="p-12 flex justify-center"><div className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" /></div>
});

const AIPanel = dynamic(() => import('../components/editor/RightSidebar/panels/AIPanel').then(mod => mod.AIPanel), {
  loading: () => <div className="p-12 flex justify-center"><div className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" /></div>
});

const DetailsPanel = dynamic(() => import('../components/editor/RightSidebar/panels/DetailsPanel').then(mod => mod.DetailsPanel), {
  loading: () => <div className="p-12 flex justify-center"><div className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" /></div>
});

const CommentsPanel = dynamic(() => import('../components/editor/RightSidebar/panels/CommentsPanel').then(mod => mod.CommentsPanel), {
  loading: () => <div className="p-12 flex justify-center"><div className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" /></div>
});

const CTAPanel = dynamic(() => import('../components/editor/RightSidebar/panels/CTAPanel').then(mod => mod.CTAPanel), {
  loading: () => <div className="p-12 flex justify-center"><div className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" /></div>
});

export const BLOG_PLUGINS: BlogPlugin[] = [
  {
    id: 'seo',
    name: 'SEO',
    icon: <Search className="w-4 h-4" />,
    zone: 'right-sidebar',
    component: SEOPanel,
    metadata: { priority: 1, enabled: true }
  },
  {
    id: 'ai',
    name: 'AI Assistant',
    icon: <Sparkles className="w-4 h-4" />,
    zone: 'right-sidebar',
    component: AIPanel,
    metadata: { priority: 2, enabled: true }
  },
  {
    id: 'details',
    name: 'Details',
    icon: <Info className="w-4 h-4" />,
    zone: 'right-sidebar',
    component: DetailsPanel,
    metadata: { priority: 3, enabled: true }
  },
  {
    id: 'comments',
    name: 'Comments',
    icon: <MessageSquare className="w-4 h-4" />,
    zone: 'right-sidebar',
    component: CommentsPanel,
    metadata: { priority: 4, badge: '12', enabled: true }
  },
  {
    id: 'cta',
    name: 'CTA',
    icon: <Target className="w-4 h-4" />,
    zone: 'right-sidebar',
    component: CTAPanel,
    metadata: { priority: 5, enabled: true }
  }
];

export const getPluginsByZone = (zone: string) => {
  return BLOG_PLUGINS.filter(p => p.zone === zone && p.metadata?.enabled !== false)
    .sort((a, b) => (a.metadata?.priority || 0) - (b.metadata?.priority || 0));
};
