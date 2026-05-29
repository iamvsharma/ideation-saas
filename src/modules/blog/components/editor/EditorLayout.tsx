'use client';

import React from 'react';
import { EditorTopBar } from './TopBar/TopBar';
import { EditorLeftSidebar } from './LeftSidebar/LeftSidebar';
import { EditorRightSidebar } from './RightSidebar/RightSidebar';
import { EditorCanvas } from './EditorCanvas/EditorCanvas';
import { EditorProvider } from './context/EditorContext';
import { BlogPost } from '../../types';
import { PreviewModal } from './PreviewModal/PreviewModal';
import { Home, Layout, FileText, BarChart2, Settings, MessageSquare, Info } from 'lucide-react';

import { 
  TaxonomyProvider, 
  InMemoryTagRepository, 
  InMemoryCategoryRepository, 
  InMemoryMetadataRepository 
} from '@taxonomy/index';

const tagRepository = new InMemoryTagRepository();
const categoryRepository = new InMemoryCategoryRepository();
const metadataRepository = new InMemoryMetadataRepository();

// Seed high-fidelity default tags & categories for smooth auto-completion
tagRepository.create({ id: 'React', name: 'React', slug: 'react', usageCount: 5, createdAt: new Date(), updatedAt: new Date() });
tagRepository.create({ id: 'NextJS', name: 'Next.js', slug: 'nextjs', usageCount: 8, createdAt: new Date(), updatedAt: new Date() });
tagRepository.create({ id: 'TypeScript', name: 'TypeScript', slug: 'typescript', usageCount: 12, createdAt: new Date(), updatedAt: new Date() });
tagRepository.create({ id: 'TailwindCSS', name: 'Tailwind CSS', slug: 'tailwindcss', usageCount: 3, createdAt: new Date(), updatedAt: new Date() });
tagRepository.create({ id: 'Database', name: 'Database', slug: 'database', usageCount: 4, createdAt: new Date(), updatedAt: new Date() });
tagRepository.create({ id: 'AI', name: 'Artificial Intelligence', slug: 'ai', usageCount: 15, createdAt: new Date(), updatedAt: new Date() });

categoryRepository.create({ id: '1', name: 'Engineering', slug: 'engineering', level: 0, status: 'active', tenantId: '1', createdAt: new Date(), updatedAt: new Date() });
categoryRepository.create({ id: '2', name: 'Design Systems', slug: 'design-systems', level: 0, status: 'active', tenantId: '1', createdAt: new Date(), updatedAt: new Date() });
categoryRepository.create({ id: '3', name: 'Product Management', slug: 'product-management', level: 0, status: 'active', tenantId: '1', createdAt: new Date(), updatedAt: new Date() });
categoryRepository.create({ id: '4', name: 'Marketing', slug: 'marketing', level: 0, status: 'active', tenantId: '1', createdAt: new Date(), updatedAt: new Date() });

interface EditorLayoutProps {
  initialPost?: Partial<BlogPost>;
  onSave: (post: Partial<BlogPost>) => Promise<void>;
}

export const EditorLayout: React.FC<EditorLayoutProps> = ({ initialPost, onSave }) => {
  const [leftVisible, setLeftVisible] = React.useState(true);
  const [rightVisible, setRightVisible] = React.useState(true);
  const [previewOpen, setPreviewOpen] = React.useState(false);

  return (
    <EditorProvider initialPost={initialPost}>
      <TaxonomyProvider repositories={{ tags: tagRepository, categories: categoryRepository, metadata: metadataRepository }}>
        <div className="flex h-screen w-full bg-[#F9FAFB] text-zinc-900 font-sans overflow-hidden">
        {/* Far Left Navigation Rail */}
        <div className="w-[60px] flex flex-col items-center py-4 bg-white border-r border-zinc-200 shrink-0">
          <div className="mb-8">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
          </div>
          
          <div className="flex flex-col gap-6">
            <NavIcon 
              icon={<Layout className="w-5 h-5" />} 
              active={leftVisible} 
              onClick={() => setLeftVisible(!leftVisible)}
              label="Outline"
            />
            <NavIcon icon={<FileText className="w-5 h-5" />} />
            <NavIcon icon={<BarChart2 className="w-5 h-5" />} />
            <NavIcon icon={<Settings className="w-5 h-5" />} />
            <NavIcon icon={<MessageSquare className="w-5 h-5" />} />
          </div>

          <div className="mt-auto flex flex-col gap-6">
            <NavIcon icon={<Info className="w-5 h-5" />} />
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-[10px] font-bold text-white uppercase">
              AP
            </div>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="flex flex-col flex-1 min-w-0">
          <EditorTopBar onSave={onSave} onPreview={() => setPreviewOpen(true)} />

          <div className="flex flex-1 overflow-hidden relative">
            {/* Left Sidebar - Content Outline */}
            {leftVisible && (
              <aside className="w-[280px] border-r border-zinc-200 shrink-0 hidden xl:block animate-in slide-in-from-left duration-300">
                <EditorLeftSidebar onHide={() => setLeftVisible(false)} />
              </aside>
            )}

            {/* Main Editor Canvas - Centered */}
            <main className="flex-1 overflow-y-auto bg-white relative scroll-smooth no-scrollbar">
              <EditorCanvas />
            </main>

            {/* Right Sidebar - Tools & Analysis */}
            {rightVisible && (
              <aside className="w-[380px] border-l border-zinc-200 shrink-0 hidden lg:block animate-in slide-in-from-right duration-300">
                <EditorRightSidebar onHide={() => setRightVisible(false)} />
              </aside>
            )}

            {/* Floating Re-open Right Button if hidden */}
            {!rightVisible && (
              <button 
                onClick={() => setRightVisible(true)}
                className="absolute right-4 bottom-4 w-12 h-12 bg-zinc-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all z-50"
              >
                <Layout className="w-5 h-5 rotate-180" />
              </button>
            )}
          </div>
        </div>
      </div>
      <PreviewModal isOpen={previewOpen} onClose={() => setPreviewOpen(false)} />
      </TaxonomyProvider>
    </EditorProvider>
  );
};

const NavIcon = ({ icon, active = false, onClick, label }: { icon: React.ReactNode; active?: boolean; onClick?: () => void; label?: string }) => (
  <div className="relative group">
    <button 
      onClick={onClick}
      className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${active ? 'bg-purple-50 text-purple-600 shadow-sm border border-purple-100' : 'text-zinc-400 hover:text-zinc-600 hover:bg-zinc-50'}`}
    >
      {icon}
    </button>
    {label && (
      <div className="absolute left-full ml-3 px-2 py-1 bg-zinc-900 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
        {label}
      </div>
    )}
  </div>
);
