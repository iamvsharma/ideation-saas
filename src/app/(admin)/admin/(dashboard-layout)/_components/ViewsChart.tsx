'use client';

import React from 'react';
import { Card } from '@/design-system/components';

export default function ViewsChart() {
  return (
    <Card variant="default" className="lg:col-span-5 flex flex-col">
      <Card.Header className="flex flex-row items-center justify-between space-y-0">
        <div>
          <Card.Description className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider block">
            Views Over Time
          </Card.Description>
          <div className="flex items-baseline mt-1">
            <Card.Title className="text-2xl font-black text-[var(--text-primary)] tracking-tight">
              245.6K
            </Card.Title>
            <span className="text-xs font-bold text-[var(--state-success)] ml-2">↑ 18.7%</span>
          </div>
        </div>
        <select className="bg-[var(--color-bg-secondary)] border border-[var(--border-default)] rounded-lg px-2.5 py-1 text-[10px] font-bold text-[var(--text-primary)] cursor-pointer">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
        </select>
      </Card.Header>

      <Card.Content className="flex-1 flex flex-col justify-between">
        {/* Premium SVG Line Chart */}
        <div className="h-56 w-full relative">
          <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
            <defs>
              <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--action-primary)" stopOpacity="0.15" />
                <stop offset="100%" stopColor="var(--action-primary)" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="40" x2="500" y2="40" stroke="var(--border-default)" strokeWidth="1" strokeDasharray="4" />
            <line x1="0" y1="90" x2="500" y2="90" stroke="var(--border-default)" strokeWidth="1" strokeDasharray="4" />
            <line x1="0" y1="140" x2="500" y2="140" stroke="var(--border-default)" strokeWidth="1" strokeDasharray="4" />

            <path
              d="M 10 150 Q 80 110 150 90 T 290 80 T 430 50 L 490 60 L 490 200 L 10 200 Z"
              fill="url(#viewsGradient)"
            />
            <path
              d="M 10 150 Q 80 110 150 90 T 290 80 T 430 50 L 490 60"
              fill="none"
              stroke="var(--action-primary)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="290" cy="80" r="5" fill="var(--action-primary)" stroke="var(--color-bg-surface)" strokeWidth="2" />
          </svg>

          <div className="absolute top-8 left-[52%] -translate-x-1/2 bg-[var(--text-primary)] text-[var(--color-bg-surface)] rounded-lg px-2.5 py-1 text-[10px] font-bold shadow-xl border border-[var(--border-default)]">
            <div className="text-[9px] opacity-80">May 16, 2026</div>
            <div>32.4K Views</div>
          </div>
        </div>

        <div className="flex justify-between text-[10px] font-bold text-[var(--text-muted)] mt-4 border-t border-[var(--border-default)] pt-4">
          <span>May 12</span>
          <span>May 13</span>
          <span>May 14</span>
          <span>May 15</span>
          <span>May 16</span>
          <span>May 17</span>
          <span>May 18</span>
        </div>
      </Card.Content>
    </Card>
  );
}
