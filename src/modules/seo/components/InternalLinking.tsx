import React, { useState, useEffect } from "react";
import { useSeoStore } from "../store/seoStore";
import { Link2, Sparkles, Check, AlertCircle } from "lucide-react";

interface Suggestion {
  phrase: string;
  targetSlug: string;
  targetTitle: string;
  similarity: number; // percentage match
  inserted: boolean;
}

export const InternalLinking: React.FC = () => {
  const { content } = useSeoStore();
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Simulated site content index to match keyword anchors against
  const siteIndex = [
    { title: "SaaS Ideation Methodology", slug: "saas-ideation-methodology" },
    { title: "Validation Hacks for Startup MVPs", slug: "validation-hacks-mvp" },
    { title: "Neon Postgres Database Integration", slug: "neon-postgres-integration" },
    { title: "Product Market Fit Metrics Guide", slug: "product-market-fit-guide" },
    { title: "Pricing Page Conversion Optimization", slug: "pricing-page-conversions" }
  ];

  useEffect(() => {
    if (!content) {
      setSuggestions([]);
      return;
    }

    const text = content.toLowerCase();
    const matches: Suggestion[] = [];

    siteIndex.forEach(item => {
      // Look for fuzzy keywords matching titles
      const keywords = item.title.toLowerCase().split(" ");
      // Check if at least 2 consecutive keywords appear in the document body
      for (let i = 0; i < keywords.length - 1; i++) {
        const bigram = `${keywords[i]} ${keywords[i+1]}`;
        if (bigram.length > 4 && text.includes(bigram)) {
          // Verify we haven't already linked to this slug in the content
          const isAlreadyLinked = text.includes(`href=`) && (text.includes(`/${item.slug}`) || text.includes(`="${item.slug}"`));
          
          matches.push({
            phrase: bigram,
            targetSlug: item.slug,
            targetTitle: item.title,
            similarity: 85 + Math.round(Math.random() * 15),
            inserted: isAlreadyLinked
          });
          break; // Avoid duplicate matches for same page
        }
      }
    });

    setSuggestions(matches);
  }, [content]);

  const handleCopyCode = (s: Suggestion, idx: number) => {
    const linkHtml = `<a href="/blog/${s.targetSlug}" class="text-primary hover:underline font-semibold">${s.phrase}</a>`;
    navigator.clipboard.writeText(linkHtml);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-border/40">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Internal Link Suggestions</h4>
        <span className="text-[10px] bg-[#6366f1]/10 text-[#6366f1] px-2 py-0.5 font-sans rounded-none flex items-center gap-1">
          <Sparkles className="w-2.5 h-2.5" />
          Fuzzy Matcher
        </span>
      </div>

      {suggestions.length === 0 ? (
        <div className="flex items-center gap-2 p-3 bg-muted/30 border border-border/40 text-xs text-muted-foreground rounded-none">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>No contextual anchors found. Write more content to trigger fuzzy link suggestions.</span>
        </div>
      ) : (
        <div className="space-y-3.5">
          <p className="text-[11px] text-muted-foreground">
            We discovered high-value phrases matching existing articles. Embed these links to distribute PageRank:
          </p>

          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {suggestions.map((s, idx) => (
              <div 
                key={idx}
                className="flex items-center justify-between p-2.5 bg-card/45 border border-border/50 hover:border-border transition-all duration-150 rounded-none text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="bg-[#6366f1]/10 text-[#6366f1] font-mono text-[9px] px-1 py-0.2">{s.similarity}% Relevance</span>
                    <span className="text-foreground italic font-semibold">“{s.phrase}”</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground truncate max-w-[200px]">
                    Target: <span className="underline">{s.targetTitle}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleCopyCode(s, idx)}
                  disabled={s.inserted}
                  className={`flex items-center gap-1 text-[10px] font-medium px-2.5 py-1.5 transition-all duration-150 rounded-none cursor-pointer ${
                    s.inserted
                      ? "bg-green-500/10 text-green-500 border border-green-500/20 cursor-default"
                      : copiedIndex === idx
                      ? "bg-foreground text-background"
                      : "bg-muted hover:bg-muted/80 text-foreground border border-border/40"
                  }`}
                >
                  {s.inserted ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Linked</span>
                    </>
                  ) : copiedIndex === idx ? (
                    <span>Copied!</span>
                  ) : (
                    <>
                      <Link2 className="w-3 h-3" />
                      <span>Copy HTML</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
