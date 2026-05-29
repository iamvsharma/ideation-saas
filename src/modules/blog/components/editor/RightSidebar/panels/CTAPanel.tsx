'use client';

import React, { useState } from 'react';
import { useEditorContext } from '../../context/EditorContext';
import { Target, Plus, Check } from 'lucide-react';

interface CTATemplate {
  id: string;
  name: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

const TEMPLATES: CTATemplate[] = [
  {
    id: 'newsletter',
    name: 'Newsletter Signup',
    title: 'Join our compiler newsletter',
    description: 'Get monthly developer digests and deep dives on compilers and VMs directly to your inbox.',
    buttonText: 'Subscribe Now',
    buttonLink: 'https://example.com/newsletter',
  },
  {
    id: 'beta',
    name: 'Join Developer Beta',
    title: 'Try our advanced SaaS builder',
    description: 'Create premium, serverless database frontends in seconds. Sign up for sandbox access.',
    buttonText: 'Join Free Beta',
    buttonLink: 'https://example.com/beta',
  },
  {
    id: 'offer',
    name: 'Special Offer discount',
    title: 'Get 50% off enterprise plans',
    description: 'Unlock infinite AI generation, custom domains, and collaboration features for teams.',
    buttonText: 'Claim Discount',
    buttonLink: 'https://example.com/discount',
  }
];

export const CTAPanel = () => {
  const { editor } = useEditorContext();
  
  const [ctaTitle, setCtaTitle] = useState(TEMPLATES[0].title);
  const [ctaDescription, setCtaDescription] = useState(TEMPLATES[0].description);
  const [ctaButtonText, setCtaButtonText] = useState(TEMPLATES[0].buttonText);
  const [ctaButtonLink, setCtaButtonLink] = useState(TEMPLATES[0].buttonLink);
  const [selectedTemplate, setSelectedTemplate] = useState('newsletter');
  const [showSuccess, setShowSuccess] = useState(false);

  const applyTemplate = (tpl: CTATemplate) => {
    setSelectedTemplate(tpl.id);
    setCtaTitle(tpl.title);
    setCtaDescription(tpl.description);
    setCtaButtonText(tpl.buttonText);
    setCtaButtonLink(tpl.buttonLink);
  };

  const handleInsertCTA = () => {
    if (!editor) return;

    // Build the high-fidelity HTML block representing our CTA Banner
    const ctaHtml = `
      <div class="my-8 p-6 bg-zinc-50 border border-zinc-200/80 rounded-none shadow-sm flex flex-col md:flex-row items-center justify-between gap-6" data-cta-block="true">
        <div class="space-y-1 text-left flex-1" style="text-align: left;">
          <h4 class="text-xs font-black text-zinc-950 uppercase tracking-wide my-0" style="margin: 0 0 4px 0; font-weight: 900;">${ctaTitle.replace(/"/g, '&quot;')}</h4>
          <p class="text-[11px] text-zinc-500 leading-relaxed font-medium my-0" style="margin: 0;">${ctaDescription.replace(/"/g, '&quot;').replace(/\n/g, '<br />')}</p>
        </div>
        <a href="${ctaButtonLink.replace(/"/g, '&quot;')}" target="_blank" class="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-[9px] font-black uppercase tracking-wider rounded-none shrink-0 text-center no-underline inline-block" style="text-decoration: none; display: inline-block;">
          ${ctaButtonText.replace(/"/g, '&quot;')}
        </a>
      </div>
    `;

    editor.chain()
      .focus()
      .insertContent(ctaHtml)
      .insertContent('<p></p>') // Insert empty paragraph below to make typing after it easy
      .run();

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <div className="p-6 space-y-6 flex-1 flex flex-col min-h-0 overflow-y-auto no-scrollbar animate-in fade-in duration-200">
      {/* Title */}
      <div className="flex items-center justify-between shrink-0">
        <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">CTA Card Builder</span>
        <Target className="w-3.5 h-3.5 text-zinc-400" />
      </div>

      {/* Templates Selector */}
      <div className="space-y-3 shrink-0">
        <span className="text-[9px] font-black uppercase tracking-wider text-zinc-400">Quick Templates</span>
        <div className="flex flex-col gap-1.5">
          {TEMPLATES.map(tpl => (
            <button
              key={tpl.id}
              onClick={() => applyTemplate(tpl)}
              className={`w-full text-left px-3.5 py-2.5 text-xs font-bold border transition-all rounded-none cursor-pointer ${
                selectedTemplate === tpl.id
                  ? 'bg-purple-50 border-purple-200 text-purple-700'
                  : 'bg-white border-zinc-150 text-zinc-650 hover:bg-zinc-50'
              }`}
            >
              {tpl.name}
            </button>
          ))}
        </div>
      </div>

      {/* Editor Fields */}
      <div className="space-y-4 shrink-0">
        <span className="text-[9px] font-black uppercase tracking-wider text-zinc-400">Customize Banner</span>
        
        <div className="space-y-1">
          <label className="text-[8px] font-black text-zinc-400 uppercase tracking-wider">CTA Title</label>
          <input
            type="text"
            value={ctaTitle}
            onChange={(e) => setCtaTitle(e.target.value)}
            placeholder="CTA Headline..."
            className="w-full p-2.5 bg-zinc-50 border border-zinc-150 text-xs font-bold text-zinc-700 rounded-none focus:outline-none focus:border-zinc-300"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[8px] font-black text-zinc-400 uppercase tracking-wider">Description</label>
          <textarea
            value={ctaDescription}
            onChange={(e) => setCtaDescription(e.target.value)}
            placeholder="Write a persuasive call to action..."
            className="w-full h-16 p-2.5 bg-zinc-50 border border-zinc-150 text-xs font-medium text-zinc-700 rounded-none focus:outline-none focus:border-zinc-300 resize-none placeholder:text-zinc-300"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[8px] font-black text-zinc-400 uppercase tracking-wider">Button Label</label>
            <input
              type="text"
              value={ctaButtonText}
              onChange={(e) => setCtaButtonText(e.target.value)}
              placeholder="e.g. Subscribe"
              className="w-full p-2.5 bg-zinc-50 border border-zinc-150 text-xs font-bold text-zinc-700 rounded-none focus:outline-none focus:border-zinc-300"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[8px] font-black text-zinc-400 uppercase tracking-wider">Button Link</label>
            <input
              type="text"
              value={ctaButtonLink}
              onChange={(e) => setCtaButtonLink(e.target.value)}
              placeholder="e.g. https://..."
              className="w-full p-2.5 bg-zinc-50 border border-zinc-150 text-xs font-bold text-zinc-700 rounded-none focus:outline-none focus:border-zinc-300"
            />
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-2 shrink-0 pb-10">
        <button
          onClick={handleInsertCTA}
          disabled={!ctaTitle.trim() || !ctaButtonLink.trim()}
          className="w-full flex items-center justify-between p-3.5 bg-purple-600 hover:bg-purple-700 disabled:bg-zinc-200 text-white rounded-none shadow-sm transition-all text-xs font-bold uppercase tracking-wider cursor-pointer disabled:cursor-not-allowed group"
        >
          {showSuccess ? (
            <>
              <span>Successfully Inserted!</span>
              <Check className="w-4 h-4 text-white" />
            </>
          ) : (
            <>
              <span>Insert CTA to Canvas</span>
              <Plus className="w-4 h-4 text-purple-200 group-hover:text-white transition-colors" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
