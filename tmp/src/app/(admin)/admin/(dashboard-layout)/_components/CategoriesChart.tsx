'use client';

import React from 'react';
import { Card } from '@/design-system/components';

export default function CategoriesChart() {
  const categories = [
    { name: 'AI & Technology', count: 48, percentage: 37.5, color: 'var(--action-primary)' },
    { name: 'Marketing', count: 32, percentage: 25.0, color: '#6366f1' },
    { name: 'Product', count: 24, percentage: 18.8, color: '#ec4899' },
    { name: 'Business', count: 16, percentage: 12.5, color: '#3b82f6' },
    { name: 'Design', count: 8, percentage: 6.2, color: 'var(--state-success)' },
  ];

  return (
    <Card variant="default" className="lg:col-span-4 flex flex-col justify-between">
      <Card.Header>
        <Card.Description className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider block">
          Top Categories
        </Card.Description>
      </Card.Header>

      <Card.Content className="flex flex-row items-center justify-between gap-4 flex-1">
        <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="38" fill="none" stroke="var(--border-default)" strokeWidth="12" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="var(--action-primary)" strokeWidth="12" strokeDasharray="89.5 238.7" strokeDashoffset="0" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="#6366f1" strokeWidth="12" strokeDasharray="59.7 238.7" strokeDashoffset="-89.5" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="#ec4899" strokeWidth="12" strokeDasharray="44.9 238.7" strokeDashoffset="-149.2" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="#3b82f6" strokeWidth="12" strokeDasharray="29.8 238.7" strokeDashoffset="-194.1" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="var(--state-success)" strokeWidth="12" strokeDasharray="14.8 238.7" strokeDashoffset="-223.9" />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-xl font-black text-[var(--text-primary)] tracking-tight leading-none">128</span>
            <span className="text-[9px] font-bold text-[var(--text-muted)] mt-1 uppercase tracking-wider">Posts</span>
          </div>
        </div>

        <div className="flex-1 space-y-2 min-w-0">
          {categories.map((cat) => (
            <div key={cat.name} className="flex items-center justify-between text-[10px] font-semibold">
              <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                <span className="text-[var(--text-secondary)] truncate">{cat.name}</span>
              </div>
              <span className="text-[var(--text-primary)] font-bold shrink-0 ml-1">{cat.count} ({cat.percentage}%)</span>
            </div>
          ))}
        </div>
      </Card.Content>
    </Card>
  );
}
