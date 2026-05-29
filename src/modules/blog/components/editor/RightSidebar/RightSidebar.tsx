'use client';

import React, { useState, useMemo } from 'react';
import { X } from 'lucide-react';
import { getPluginsByZone } from '../../../plugins/registry';

export const EditorRightSidebar = ({ onHide }: { onHide?: () => void }) => {
  const plugins = useMemo(() => getPluginsByZone('right-sidebar'), []);
  const [activeTab, setActiveTab] = useState(plugins[0]?.id || 'seo');

  const ActivePluginComponent = useMemo(() => {
    return plugins.find(p => p.id === activeTab)?.component || (() => null);
  }, [activeTab, plugins]);

  return (
    <div className="h-full flex flex-row">
      {/* Content Area */}
      <div className="flex-1 flex flex-col bg-white border-r border-zinc-200 overflow-y-auto no-scrollbar">
        <div className="flex border-b border-zinc-100 shrink-0 overflow-x-auto no-scrollbar">
          {plugins.map((plugin) => (
            <Tab 
              key={plugin.id}
              label={plugin.name} 
              active={activeTab === plugin.id} 
              badge={plugin.metadata?.badge}
              onClick={() => setActiveTab(plugin.id)} 
            />
          ))}
          <div className="px-3 flex items-center border-l border-zinc-100 bg-white sticky right-0 ml-auto">
            <X 
              className="w-4 h-4 text-zinc-400 cursor-pointer hover:text-zinc-650 transition-colors" 
              onClick={onHide}
            />
          </div>
        </div>

        <div className="p-0 pb-20 flex-1 flex flex-col">
          <ActivePluginComponent />
        </div>
      </div>

      {/* Far Right Sidebar - Icon Bar */}
      <div className="w-[60px] bg-white border-l border-zinc-200 flex flex-col items-center py-4 gap-2 shrink-0">
         {plugins.map(plugin => (
           <SideIcon 
             key={plugin.id}
             icon={plugin.icon} 
             label={plugin.name} 
             active={activeTab === plugin.id} 
             onClick={() => setActiveTab(plugin.id)} 
           />
         ))}
      </div>
    </div>
  );
};

const Tab = ({ label, active, badge, onClick }: { label: string; active: boolean; badge?: string; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`
      px-4 py-4 text-[10px] font-bold uppercase tracking-wider relative transition-all whitespace-nowrap cursor-pointer
      ${active ? 'text-purple-600' : 'text-zinc-400 hover:text-zinc-600'}
    `}
  >
    <span className="flex items-center justify-center gap-1.5">
      {label}
      {badge && <span className="text-[8px] bg-zinc-100 text-zinc-500 px-1 rounded-none font-mono">{badge}</span>}
    </span>
    {active && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600" />}
  </button>
);

const SideIcon = ({ 
  icon, 
  label, 
  active = false, 
  onClick 
}: { 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean; 
  onClick?: () => void;
}) => (
  <div className="relative group w-full flex justify-center py-1" onClick={onClick}>
    {/* Floating Tooltip (sliding out to the left) */}
    <div className="absolute right-full mr-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-zinc-950 text-white text-[9px] font-black uppercase tracking-widest shadow-xl pointer-events-none opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150 z-50 rounded-none whitespace-nowrap border border-zinc-800">
      {label}
    </div>
    
    <button 
      className={`w-11 h-11 flex items-center justify-center rounded-none transition-all relative border-l-2 cursor-pointer ${
        active 
          ? 'bg-purple-50/40 text-purple-700 border-purple-600 shadow-sm' 
          : 'text-zinc-400 hover:text-zinc-800 hover:bg-zinc-50 border-transparent'
      }`}
    >
      <div className="group-hover:scale-108 transition-transform">
        {icon}
      </div>
    </button>
  </div>
);
