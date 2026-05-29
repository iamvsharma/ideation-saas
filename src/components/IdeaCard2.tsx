'use client';

import { Idea } from '@/types';
import { Target, Zap, Users, DollarSign, ArrowRight } from 'lucide-react';

export default function IdeaCard2({ idea }: { idea: Idea }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-2xl hover:shadow-blue-600/5 transition-all duration-500 group flex flex-col h-full relative overflow-hidden">
      <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowRight className="w-5 h-5 text-blue-600" />
      </div>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform shrink-0">
          <Zap className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">{idea.idea_name}</h3>
      </div>

      <div className="space-y-8 flex-1">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest">
            <Target className="w-4 h-4" />
            <span>Market Problem</span>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">{idea.problem}</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-widest">
            <Zap className="w-4 h-4" />
            <span>AI-Driven Solution</span>
          </div>
          <p className="text-gray-900 text-sm font-semibold leading-relaxed">{idea.solution}</p>
        </div>

        <div className="grid grid-cols-2 gap-6 pt-2">
          <div className="space-y-2">
            <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
              <Users className="w-3.5 h-3.5" />
              <span>Target</span>
            </div>
            <p className="text-gray-900 font-bold text-xs">{idea.target_user}</p>
          </div>
          <div className="space-y-2">
            <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
              <DollarSign className="w-3.5 h-3.5" />
              <span>Revenue</span>
            </div>
            <p className="text-gray-900 font-bold text-xs">{idea.monetization}</p>
          </div>
        </div>
      </div>

      <div className="pt-8 mt-8 border-t border-gray-50">
         <div className="bg-gray-50 rounded-xl p-4">
           <span className="text-xs text-gray-500 italic block font-medium leading-relaxed">"{idea.market_gap}"</span>
         </div>
      </div>
    </div>
  );
}
