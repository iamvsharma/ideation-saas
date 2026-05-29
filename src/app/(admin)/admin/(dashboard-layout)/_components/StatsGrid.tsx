'use client';

import React from 'react';
import { TrendingUp, TrendingDown, FileText, CheckCircle, Edit, Eye, Activity } from 'lucide-react';
import { Card, Text } from '@/design-system/components';

export default function StatsGrid() {
  const stats = [
    {
      label: 'Total Posts',
      value: '128',
      change: '+12.5%',
      isUp: true,
      desc: 'from last month',
      icon: <FileText className="w-5 h-5 text-[var(--action-primary)]" />,
      bg: 'bg-[var(--action-primary)]/10',
      variant: 'primary' as const
    },
    {
      label: 'Published',
      value: '96',
      change: '+8.3%',
      isUp: true,
      desc: 'from last month',
      icon: <CheckCircle className="w-5 h-5 text-[var(--state-success)]" />,
      bg: 'bg-[var(--state-success)]/10',
      variant: 'success' as const
    },
    {
      label: 'Drafts',
      value: '22',
      change: '-5.2%',
      isUp: false,
      desc: 'from last month',
      icon: <Edit className="w-5 h-5 text-[var(--state-warning)]" />,
      bg: 'bg-[var(--state-warning)]/10',
      variant: 'warning' as const
    },
    {
      label: 'Total Views',
      value: '245.6K',
      change: '+18.7%',
      isUp: true,
      desc: 'from last month',
      icon: <Eye className="w-5 h-5 text-[var(--action-primary)]" />,
      bg: 'bg-[var(--action-primary)]/10',
      variant: 'info' as const
    },
    {
      label: 'Avg. Engagement',
      value: '4.8%',
      change: '+2.1%',
      isUp: true,
      desc: 'from last month',
      icon: <Activity className="w-5 h-5 text-[var(--state-error)]" />,
      bg: 'bg-[var(--state-error)]/10',
      variant: 'danger' as const
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {stats.map((stat) => (
        <Card
          key={stat.label}
          variant={stat.variant}
          padding="sm"
          className="hover:shadow-[var(--elevation-overlay)] transition-all duration-300 group"
        >
          <div className="flex items-center justify-between">
            <Text variant="label" className="text-[10px] font-bold text-[var(--text-muted)] tracking-wider">
              {stat.label}
            </Text>
            <div className={`p-2 rounded-xl ${stat.bg} shrink-0`}>
              {stat.icon}
            </div>
          </div>
          <div className="mt-4">
            <Text variant="heading" className="text-3xl font-black text-[var(--text-primary)] tracking-tight">
              {stat.value}
            </Text>
            <div className="flex items-center gap-1.5 mt-2">
              <span className={`text-xs font-bold flex items-center gap-0.5 ${stat.isUp ? 'text-[var(--state-success)]' : 'text-[var(--state-error)]'}`}>
                {stat.isUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                {stat.change}
              </span>
              <Text variant="caption" className="text-[var(--text-muted)] font-medium">
                {stat.desc}
              </Text>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
