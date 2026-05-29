'use client';

import React, { useState } from 'react';
import { 
  Sparkles, Wand2, Scissors, Smile, 
  RotateCcw, Check, X, Send, 
  AlignLeft, Type, Zap, RefreshCw, Plus
} from 'lucide-react';
import { useEditorContext } from '../../context/EditorContext';

export const AIPanel = () => {
  const { editor } = useEditorContext();
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState('');
  
  const getSelection = () => {
    if (!editor) return '';
    const { from, to } = editor.state.selection;
    return editor.state.doc.textBetween(from, to, ' ');
  };

  const selection = getSelection();

  const handleGenerate = async (preset?: string) => {
    setIsGenerating(true);
    setResult('');
    
    // Simulate API call
    setTimeout(() => {
      const mockResult = preset === 'shorten' 
        ? "This is a concise summary of your selected text, optimized for brevity without losing the core meaning."
        : preset === 'improve'
        ? "I've refined your writing to be more professional and clear, ensuring your ideas resonate effectively with your audience."
        : "Here is a continuation of your thoughts, maintaining the established tone and flow of your narrative...";
      
      setResult(mockResult);
      setIsGenerating(false);
    }, 1500);
  };

  const applyResult = (mode: 'replace' | 'insert') => {
    if (!editor || !result) return;
    
    if (mode === 'replace') {
      editor.chain().focus().insertContent(result).run();
    } else {
      editor.chain().focus().insertContentAt(editor.state.selection.to, `\n\n${result}`).run();
    }
    setResult('');
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="p-6 space-y-6">
        {/* Context Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 px-2.5 py-1 bg-purple-50 rounded-full border border-purple-100">
            <Zap className="w-3 h-3 text-purple-600" />
            <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">AI Assistant</span>
          </div>
          {selection && (
            <div className="flex items-center gap-1.5 text-zinc-400">
              <AlignLeft className="w-3 h-3" />
              <span className="text-[10px] font-medium italic truncate max-w-[100px]">Using selection</span>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="space-y-3">
          <div className="relative">
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="How can I help you write?"
              className="w-full h-32 bg-zinc-50 border border-zinc-100 rounded-2xl p-4 text-xs font-medium text-zinc-700 focus:outline-none focus:ring-2 focus:ring-purple-500/10 focus:border-purple-500/30 transition-all resize-none placeholder:text-zinc-400"
            />
            <button 
              onClick={() => handleGenerate()}
              disabled={!prompt || isGenerating}
              className="absolute bottom-3 right-3 p-2 bg-purple-600 text-white rounded-xl shadow-lg shadow-purple-200 hover:bg-purple-700 transition-all disabled:opacity-50 disabled:shadow-none"
            >
              <Send className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Presets */}
        <div className="space-y-3">
          <span className="text-[9px] font-black uppercase text-zinc-400 tracking-[0.2em] px-1">Quick Actions</span>
          <div className="grid grid-cols-2 gap-2">
            <PresetButton 
              icon={<Sparkles className="w-3 h-3" />} 
              label="Improve" 
              onClick={() => handleGenerate('improve')}
              disabled={isGenerating}
            />
            <PresetButton 
              icon={<Wand2 className="w-3 h-3" />} 
              label="Continue" 
              onClick={() => handleGenerate('continue')}
              disabled={isGenerating}
            />
            <PresetButton 
              icon={<Scissors className="w-3 h-3" />} 
              label="Shorten" 
              onClick={() => handleGenerate('shorten')}
              disabled={isGenerating}
            />
            <PresetButton 
              icon={<Smile className="w-3 h-3" />} 
              label="Tone Change" 
              onClick={() => handleGenerate('tone')}
              disabled={isGenerating}
            />
          </div>
        </div>

        {/* Result Area */}
        {(isGenerating || result) && (
          <div className="space-y-4 pt-4 border-t border-zinc-100 animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-black uppercase text-purple-500 tracking-[0.2em]">Response</span>
              {isGenerating && <RefreshCw className="w-3 h-3 text-purple-400 animate-spin" />}
            </div>
            
            <div className={`p-4 rounded-2xl border transition-all ${isGenerating ? 'bg-zinc-50 border-zinc-100' : 'bg-purple-50/30 border-purple-100 shadow-sm'}`}>
              {isGenerating ? (
                <div className="space-y-2">
                  <div className="h-2 bg-zinc-200 rounded-full w-3/4 animate-pulse" />
                  <div className="h-2 bg-zinc-200 rounded-full w-full animate-pulse" />
                  <div className="h-2 bg-zinc-200 rounded-full w-1/2 animate-pulse" />
                </div>
              ) : (
                <p className="text-xs text-zinc-700 leading-relaxed italic">"{result}"</p>
              )}
            </div>

            {!isGenerating && result && (
              <div className="flex gap-2">
                <button 
                  onClick={() => applyResult('replace')}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-zinc-900 text-white text-[10px] font-bold rounded-xl hover:bg-black transition-all"
                >
                  <Check className="w-3 h-3" />
                  Replace
                </button>
                <button 
                  onClick={() => applyResult('insert')}
                  className="px-3 flex items-center justify-center bg-white border border-zinc-200 text-zinc-600 rounded-xl hover:bg-zinc-50 transition-all"
                >
                  <Plus className="w-3 h-3" />
                </button>
                <button 
                  onClick={() => setResult('')}
                  className="p-2.5 flex items-center justify-center bg-white border border-zinc-200 text-zinc-400 rounded-xl hover:text-rose-500 hover:border-rose-100 hover:bg-rose-50 transition-all"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const PresetButton = ({ icon, label, onClick, disabled }: { icon: React.ReactNode; label: string; onClick: () => void; disabled?: boolean }) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    className="flex items-center gap-2 px-3 py-2.5 bg-white border border-zinc-100 rounded-xl text-[10px] font-bold text-zinc-600 hover:border-purple-200 hover:bg-purple-50/50 hover:text-purple-600 transition-all disabled:opacity-50"
  >
    <div className="text-zinc-400 group-hover:text-purple-500">{icon}</div>
    {label}
  </button>
);

