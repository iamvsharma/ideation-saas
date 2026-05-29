'use client';

import { useTheme } from 'next-themes';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const modes = [
    { id: 'light', icon: Sun, label: 'Light' },
    { id: 'dark', icon: Moon, label: 'Dark' },
    { id: 'system', icon: Monitor, label: 'System' },
  ];

  return (
    <div className="flex items-center gap-1 p-1 bg-foreground/5 rounded-lg border border-border">
      {modes.map((mode) => {
        const Icon = mode.icon;
        const isActive = theme === mode.id;
        
        return (
          <button
            key={mode.id}
            onClick={() => setTheme(mode.id)}
            className={`p-1.5 rounded-md transition-all ${
              isActive 
                ? 'bg-background text-primary shadow-sm ring-1 ring-border' 
                : 'text-foreground/40 hover:text-foreground/70 hover:bg-foreground/5'
            }`}
            title={mode.label}
          >
            <Icon className="w-3.5 h-3.5" />
          </button>
        );
      })}
    </div>
  );
}
