import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

/**
 * CTA Block Node Extension
 * Allows injecting a conversion banner into the blog post.
 */
export const CTABlock = Node.create({
  name: 'ctaBlock',
  group: 'block',
  atom: true,

  addAttributes() {
    return {
      title: { default: 'Ready to build your next big thing?' },
      buttonText: { default: 'Get Started' },
      url: { default: '/auth/signup' },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="cta-block"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'cta-block' })];
  },

  addNodeView() {
    return ReactNodeViewRenderer(CTABlockView);
  },
});

/**
 * The React component rendered inside the editor for the CTA Block.
 */
const CTABlockView: React.FC<any> = (props) => {
  const { title, buttonText } = props.node.attrs;

  return (
    <div className="my-10 p-8 rounded-3xl bg-gradient-to-br from-blue-600/20 via-zinc-900 to-zinc-950 border border-blue-500/30 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full -mr-32 -mt-32 transition-all duration-500 group-hover:bg-blue-500/20" />
      
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3 h-3" />
            Special Offer
          </div>
          <h4 className="text-2xl font-bold text-white tracking-tight leading-tight">
            {title}
          </h4>
          <p className="text-zinc-400 text-sm max-w-md">
            Join 5,000+ founders building the future of SaaS with our zero-touch engine.
          </p>
        </div>

        <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20 whitespace-nowrap">
          {buttonText}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
