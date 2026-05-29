import { Idea } from '@/types';
import { Target, Zap, Users, DollarSign, ArrowRight } from 'lucide-react';

export default function IdeaCard({ idea }: { idea: Idea }) {
  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:border-foreground/20 transition-all duration-300 group shadow-2xl flex flex-col h-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 bg-primary/10 border border-primary/20 rounded-md flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
          <Zap className="w-4 h-4" />
        </div>
        <h3 className="text-sm font-semibold text-foreground tracking-tight">{idea.idea_name}</h3>
      </div>

      <div className="space-y-5 flex-1">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-foreground/40 text-[10px] font-medium uppercase tracking-wider">
            <Target className="w-3 h-3" />
            <span>Problem Space</span>
          </div>
          <p className="text-foreground/40 leading-relaxed text-xs line-clamp-3 group-hover:text-foreground/70 transition-colors">{idea.problem}</p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-foreground/40 text-[10px] font-medium uppercase tracking-wider">
            <Zap className="w-3 h-3" />
            <span>The Vector</span>
          </div>
          <p className="text-foreground/70 leading-relaxed text-xs font-medium">{idea.solution}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-4">
          <div className="p-3 bg-foreground/[0.02] border border-border rounded-md">
            <div className="text-foreground/40 text-[9px] font-medium uppercase tracking-wider mb-1 flex items-center gap-1">
              <Users className="w-2.5 h-2.5" />
              <span>Target</span>
            </div>
            <p className="text-foreground font-medium text-[11px] truncate">{idea.target_user}</p>
          </div>
          <div className="p-3 bg-foreground/[0.02] border border-border rounded-md">
            <div className="text-foreground/40 text-[9px] font-medium uppercase tracking-wider mb-1 flex items-center gap-1">
              <DollarSign className="w-2.5 h-2.5" />
              <span>Revenue</span>
            </div>
            <p className="text-foreground font-medium text-[11px] truncate">{idea.monetization}</p>
          </div>
        </div>
      </div>

      <div className="pt-5 mt-5 border-t border-border flex items-center justify-between">
         <span className="text-[10px] text-foreground/30 font-medium italic truncate mr-4">"{idea.market_gap}"</span>
         <ArrowRight className="w-3.5 h-3.5 text-foreground/20 group-hover:text-primary transition-colors" />
      </div>
    </div>
  );
}
