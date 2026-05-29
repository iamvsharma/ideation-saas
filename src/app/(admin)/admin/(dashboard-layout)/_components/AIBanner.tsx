'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, FileText, Zap } from 'lucide-react';
import { Button, Card, Text } from '@/design-system/components';

export default function AIBanner() {
  return (
    <Card variant="default" padding="lg" className="bg-gradient-to-r from-purple-950 via-indigo-950 to-zinc-950 border border-purple-800/20 text-white relative overflow-hidden group">
      <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-purple-500/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute left-0 bottom-0 top-1/2 w-1/4 bg-blue-500/5 rounded-full blur-[80px] -z-10 pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative z-10">
        <div className="space-y-2">
          <Text variant="heading" as="h2" className="text-xl md:text-2xl font-black tracking-tight flex items-center gap-2 text-white font-bold">
            <Zap className="w-5 h-5 text-purple-400 fill-purple-400/20" />
            Create Content Faster with AI
          </Text>
          <Text variant="body" className="text-xs text-zinc-350 font-medium max-w-xl">
            Use AI to generate ideas, structures, outlines, and full blog posts in seconds. Optimized automatically for maximum reader engagement and SEO parameters.
          </Text>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Button variant="secondary" size="sm" icon={<Sparkles className="w-3.5 h-3.5 text-purple-400" />}>
            Generate Ideas
          </Button>
          <Button variant="secondary" size="sm" icon={<FileText className="w-3.5 h-3.5 text-blue-400" />}>
            Create Outline
          </Button>
          <Link
            href="/admin/blog/new"
            className="px-6 py-3 bg-[var(--action-primary)] hover:opacity-90 text-[var(--color-bg-surface)] rounded-xl text-xs font-bold shadow-lg shadow-purple-500/25 transition-all flex items-center gap-2 hover:-translate-y-0.5 cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            Write with AI
          </Link>
        </div>
      </div>
    </Card>
  );
}
