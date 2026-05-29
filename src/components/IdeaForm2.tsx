'use client';

import { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';

interface IdeaForm2Props {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
}

export default function IdeaForm2({ onGenerate, isLoading }: IdeaForm2Props) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt);
    }
  };

  const examples = [
    { label: 'AI in Healthcare', value: 'AI in Healthcare' },
    { label: 'SaaS for SMBs', value: 'SaaS for SMBs' },
    { label: 'Remote Work Tools', value: 'Remote Work Tools' },
    { label: 'Personal Finance', value: 'Personal Finance' },
    { label: 'Creator Economy', value: 'Creator Economy' }
  ];

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative flex items-center bg-white border border-gray-100 rounded-2xl p-2 shadow-2xl shadow-gray-200/50 group-focus-within:border-blue-200 transition-all">
          <div className="flex-1 flex items-center px-4 gap-3">
            <Search className="w-6 h-6 text-gray-300" />
            <input 
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe a problem, niche or industry you're interested in..."
              className="w-full py-4 bg-transparent text-gray-900 placeholder:text-gray-400 focus:outline-none text-[17px]"
            />
          </div>
          
          <button 
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className="flex items-center gap-2 bg-[#0f172a] text-white px-8 py-4 rounded-xl font-bold hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed transition-all whitespace-nowrap"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Generate Ideas</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </form>
      
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-[14px] text-gray-500 font-medium">
        <span>Try examples:</span>
        {examples.map((ex) => (
          <button 
            key={ex.value}
            onClick={() => {
              setPrompt(ex.value);
              onGenerate(ex.value);
            }} 
            className="px-4 py-1.5 rounded-full bg-gray-50 text-gray-600 hover:bg-gray-100 transition-all border border-transparent hover:border-gray-200"
          >
            {ex.label}
          </button>
        ))}
      </div>
    </div>
  );
}
