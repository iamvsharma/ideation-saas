'use client';

import React, { useState } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import { Button, PageHeader } from '@/design-system/components';

export default function DashboardHeader() {
  const [timeRange] = useState('May 12 – May 18, 2026');

  return (
    <PageHeader
      title="Dashboard"
      description="Welcome back! Here's what's happening with your blog."
      actions={
        <Button variant="secondary" size="sm" icon={<Calendar className="w-4 h-4 text-[var(--text-muted)]" />}>
          <span>{timeRange}</span>
          <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)]" />
        </Button>
      }
    />
  );
}

