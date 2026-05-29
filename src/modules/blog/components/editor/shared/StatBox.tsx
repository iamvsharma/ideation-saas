'use client';

import React from 'react';

interface StatBoxProps {
  value: string;
  label: string;
  color?: 'zinc' | 'emerald' | 'amber';
}

export const StatBox = React.memo(({ value, label, color = 'zinc' }: StatBoxProps) => (
  <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-100 flex flex-col gap-1">
    <span className={`text-sm font-bold ${color === 'emerald' ? 'text-emerald-600' : color === 'amber' ? 'text-amber-600' : 'text-zinc-900'}`}>{value}</span>
    <span className="text-[10px] text-zinc-400 font-medium">{label}</span>
  </div>
));

StatBox.displayName = 'StatBox';
