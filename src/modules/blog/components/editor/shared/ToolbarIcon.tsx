'use client';

import React from 'react';

interface ToolbarIconProps {
  icon: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export const ToolbarIcon: React.FC<ToolbarIconProps> = ({ icon, active = false, onClick }) => (
  <button 
    onClick={onClick}
    className={`p-1.5 rounded-md transition-all ${
      active ? 'bg-purple-100 text-purple-600' : 'text-zinc-400 hover:text-zinc-900 hover:bg-white'
    }`}
  >
    {icon}
  </button>
);
