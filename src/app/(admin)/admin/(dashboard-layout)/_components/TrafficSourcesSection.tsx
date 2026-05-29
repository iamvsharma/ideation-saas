'use client';

import React from 'react';
import { Globe } from 'lucide-react';
import { Card } from '@/design-system/components';

export default function TrafficSourcesSection() {
  const trafficSources = [
    { name: 'Organic Search', value: '125.6K', percent: 51.2, color: 'bg-[var(--action-primary)]' },
    { name: 'Direct', value: '68.3K', percent: 27.9, color: 'bg-indigo-500' },
    { name: 'Social Media', value: '32.7K', percent: 13.3, color: 'bg-pink-500' },
    { name: 'Referral', value: '12.4K', percent: 5.1, color: 'bg-blue-500' },
    { name: 'Email', value: '6.6K', percent: 2.7, color: 'bg-[var(--state-success)]' },
  ];

  return (
    <Card variant="default" className="lg:col-span-4 flex flex-col justify-between">
      <Card.Header className="flex flex-row items-center justify-between space-y-0">
        <Card.Title className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
          Traffic Sources
        </Card.Title>
        <button className="text-[10px] font-bold text-[var(--action-primary)] hover:opacity-80 uppercase tracking-widest bg-transparent border-none cursor-pointer">
          View all
        </button>
      </Card.Header>

      <Card.Content className="space-y-4">
        {trafficSources.map((source) => (
          <div key={source.name} className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-[var(--text-secondary)] flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                {source.name}
              </span>
              <span className="text-[var(--text-primary)] font-mono">
                {source.value} <span className="text-[var(--text-muted)] font-medium text-[10px]">({source.percent}%)</span>
              </span>
            </div>
            <div className="w-full h-2 bg-[var(--color-bg-secondary)] rounded-full overflow-hidden">
              <div
                className={`h-full ${source.color} rounded-full`}
                style={{ width: `${source.percent}%` }}
              />
            </div>
          </div>
        ))}
      </Card.Content>
    </Card>
  );
}
