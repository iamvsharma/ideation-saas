'use client';

import React from 'react';
import { Card } from '@/design-system/components';

export default function EngagementChart() {
  return (
    <Card variant="default" className="lg:col-span-3 flex flex-col">
      <Card.Header className="flex flex-row items-center justify-between space-y-0">
        <div>
          <Card.Description className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider block">
            Engagement Rate
          </Card.Description>
          <div className="flex items-baseline mt-1">
            <Card.Title className="text-2xl font-black text-[var(--text-primary)] tracking-tight">
              4.8%
            </Card.Title>
            <span className="text-xs font-bold text-[var(--state-success)] ml-2">↑ 2.1%</span>
          </div>
        </div>
        <select className="bg-[var(--color-bg-secondary)] border border-[var(--border-default)] rounded-lg px-2 py-0.5 text-[9px] font-bold text-[var(--text-primary)] cursor-pointer">
          <option>All Categories</option>
        </select>
      </Card.Header>

      <Card.Content className="flex-1 flex flex-col justify-between">
        <div className="h-36 w-full relative">
          <svg className="w-full h-full" viewBox="0 0 300 150" preserveAspectRatio="none">
            <line x1="0" y1="30" x2="300" y2="30" stroke="var(--border-default)" strokeWidth="1" strokeDasharray="4" />
            <line x1="0" y1="75" x2="300" y2="75" stroke="var(--border-default)" strokeWidth="1" strokeDasharray="4" />
            <line x1="0" y1="120" x2="300" y2="120" stroke="var(--border-default)" strokeWidth="1" strokeDasharray="4" />

            <path
              d="M 10 110 Q 50 90 90 100 T 170 85 T 250 70 L 290 68"
              fill="none"
              stroke="var(--state-success)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="170" cy="85" r="4.5" fill="var(--state-success)" stroke="var(--color-bg-surface)" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="flex justify-between text-[9px] font-bold text-[var(--text-muted)] mt-4">
          <span>May 12</span>
          <span>May 14</span>
          <span>May 16</span>
          <span>May 18</span>
        </div>
      </Card.Content>
    </Card>
  );
}
