'use client';

import React from 'react';
import { Check, Edit, MessageSquare, UserPlus, Clock } from 'lucide-react';
import { Card, Text } from '@/design-system/components';

export default function RecentActivitySection() {
  const recentActivity = [
    {
      id: 1,
      title: 'New post published',
      subtitle: 'SaaS Product Design Best Practices',
      time: '2h ago',
      icon: <Check className="w-3.5 h-3.5 text-[var(--state-success)]" />,
      iconBg: 'bg-[var(--state-success)]/10'
    },
    {
      id: 2,
      title: 'Post updated',
      subtitle: 'How AI is Revolutionizing SaaS in 2026',
      time: '5h ago',
      icon: <Edit className="w-3.5 h-3.5 text-[var(--action-primary)]" />,
      iconBg: 'bg-[var(--action-primary)]/10'
    },
    {
      id: 3,
      title: 'New comment',
      subtitle: 'On "10 SaaS Growth Strategies That Actually Work"',
      time: '1d ago',
      icon: <MessageSquare className="w-3.5 h-3.5 text-[var(--action-primary)]" />,
      iconBg: 'bg-[var(--action-primary)]/10'
    },
    {
      id: 4,
      title: 'New subscriber',
      subtitle: 'alex@example.com',
      time: '1d ago',
      icon: <UserPlus className="w-3.5 h-3.5 text-pink-650" />,
      iconBg: 'bg-pink-500/10'
    },
    {
      id: 5,
      title: 'Post scheduled',
      subtitle: 'Email Marketing for SaaS: Complete Guide',
      time: '2d ago',
      icon: <Clock className="w-3.5 h-3.5 text-[var(--state-warning)]" />,
      iconBg: 'bg-[var(--state-warning)]/10'
    },
  ];

  return (
    <Card variant="default" className="lg:col-span-3 flex flex-col justify-between">
      <Card.Header>
        <Card.Title className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
          Recent Activity
        </Card.Title>
      </Card.Header>

      <Card.Content>
        <div className="space-y-4 max-h-[300px] overflow-y-auto no-scrollbar">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex gap-3 relative group/act">
              <div className="absolute top-6 left-4.5 bottom-0 w-0.5 bg-[var(--border-default)] -z-10 group-last/act:hidden" />

              <div className={`w-9 h-9 rounded-xl ${activity.iconBg} flex items-center justify-center shrink-0 shadow-xs border border-[var(--border-default)]`}>
                {activity.icon}
              </div>

              <div className="flex flex-col min-w-0">
                <Text variant="body" className="font-bold text-[var(--text-primary)] leading-tight">
                  {activity.title}
                </Text>
                <Text variant="caption" className="text-[var(--text-muted)] font-medium truncate mt-0.5 max-w-[180px]">
                  {activity.subtitle}
                </Text>
                <span className="text-[9px] text-[var(--text-muted)] mt-1 font-mono">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </Card.Content>
    </Card>
  );
}
