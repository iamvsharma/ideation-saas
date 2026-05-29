'use client';

import React from 'react';

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const isDraft = status.toLowerCase() === 'draft';
  
  return (
    <span className={`px-2 py-0.5 text-[11px] font-bold rounded uppercase tracking-wider ${
      isDraft ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
    }`}>
      {status}
    </span>
  );
};
