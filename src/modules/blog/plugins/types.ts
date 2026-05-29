import { ReactNode } from 'react';

export type PluginZone = 'right-sidebar' | 'editor-canvas' | 'toolbar' | 'far-left-rail';

export interface BlogPlugin {
  id: string;
  name: string;
  icon: ReactNode;
  zone: PluginZone;
  component: React.ComponentType<any>;
  metadata?: {
    priority?: number;
    badge?: string;
    enabled?: boolean;
  };
}
