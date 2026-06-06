'use client';

import React, { useState } from 'react';
import { 
  Github, MessageSquare, Sparkles, Send, FileCode, CheckCircle, 
  Settings, HelpCircle, Layers, Play, Check, ChevronDown, 
  ArrowRight, BookOpen, Shield, Code, Settings2, Share2, Info, Eye, Sliders
} from 'lucide-react';
import { PageSidebar, ThemeColor } from '../components/PageSidebar';

// ─── Theme Accent Maps ────────────────────────────────────────────────────────

const COLOR_TEXT_MUTED_MAP = {
  indigo: 'text-indigo-600 dark:text-indigo-400',
  emerald: 'text-emerald-600 dark:text-emerald-400',
  amber: 'text-amber-600 dark:text-amber-400',
  rose: 'text-rose-600 dark:text-rose-400',
  violet: 'text-violet-600 dark:text-violet-400',
  teal: 'text-teal-600 dark:text-teal-400',
};

const COLOR_TEXT_PRIMARY_MAP = {
  indigo: 'text-indigo-500',
  emerald: 'text-emerald-500',
  amber: 'text-amber-500',
  rose: 'text-rose-500',
  violet: 'text-violet-500',
  teal: 'text-teal-500',
};

const COLOR_BG_MAP = {
  indigo: 'bg-indigo-600 hover:bg-indigo-700',
  emerald: 'bg-emerald-600 hover:bg-emerald-700',
  amber: 'bg-amber-500 hover:bg-amber-600',
  rose: 'bg-rose-600 hover:bg-rose-700',
  violet: 'bg-violet-600 hover:bg-violet-700',
  teal: 'bg-teal-600 hover:bg-teal-700',
};

const COLOR_BG_PRIMARY_MAP = {
  indigo: 'bg-indigo-600',
  emerald: 'bg-emerald-600',
  amber: 'bg-amber-500',
  rose: 'bg-rose-600',
  violet: 'bg-violet-600',
  teal: 'bg-teal-600',
};

const COLOR_BG_DOT_MAP = {
  indigo: 'bg-indigo-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  violet: 'bg-violet-500',
  teal: 'bg-teal-500',
};

const COLOR_BG_TINT_MAP = {
  indigo: 'bg-indigo-50 dark:bg-indigo-950/40',
  emerald: 'bg-emerald-50 dark:bg-emerald-950/40',
  amber: 'bg-amber-50 dark:bg-amber-950/40',
  rose: 'bg-rose-50 dark:bg-rose-950/40',
  violet: 'bg-violet-50 dark:bg-violet-950/40',
  teal: 'bg-teal-50 dark:bg-teal-950/40',
};

const COLOR_BOX_TINT_MAP = {
  indigo: 'bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-950',
  emerald: 'bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100/50 dark:border-emerald-950',
  amber: 'bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100/50 dark:border-amber-950',
  rose: 'bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100/50 dark:border-rose-950',
  violet: 'bg-violet-50/50 dark:bg-violet-950/20 border border-violet-100/50 dark:border-violet-950',
  teal: 'bg-teal-50/50 dark:bg-teal-950/20 border border-teal-100/50 dark:border-teal-950',
};

const COLOR_BORDER_HOVER_MAP = {
  indigo: 'hover:border-indigo-300 dark:hover:border-indigo-900',
  emerald: 'hover:border-emerald-300 dark:hover:border-emerald-900',
  amber: 'hover:border-amber-300 dark:hover:border-amber-900',
  rose: 'hover:border-rose-300 dark:hover:border-rose-900',
  violet: 'hover:border-violet-300 dark:hover:border-violet-900',
  teal: 'hover:border-teal-300 dark:hover:border-teal-900',
};

const COLOR_TEXT_HOVER_MAP = {
  indigo: 'group-hover:text-indigo-600 dark:group-hover:text-indigo-400',
  emerald: 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400',
  amber: 'group-hover:text-amber-600 dark:group-hover:text-amber-400',
  rose: 'group-hover:text-rose-600 dark:group-hover:text-rose-400',
  violet: 'group-hover:text-violet-600 dark:group-hover:text-violet-400',
  teal: 'group-hover:text-teal-600 dark:group-hover:text-teal-400',
};

export default function AcmeUIIntroductionPage() {
  const [themeColor, setThemeColor] = useState<ThemeColor>('indigo');

  return (
    <div className="flex items-start w-full">
      {/* Main Center Area */}
      <main className="flex-1 min-w-0 px-2 md:px-4 py-6 space-y-8">
        
        {/* Header Introduction Area */}
        <div className="flex flex-col gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-8">
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-zinc-950 to-zinc-800 dark:from-zinc-50 dark:to-zinc-300 bg-clip-text text-transparent">
              Introduction
            </h1>
            <p className={`text-sm font-bold ${COLOR_TEXT_MUTED_MAP[themeColor]}`}>
              An open-source UI component library for building high-quality, accessible design systems and web apps.
            </p>
          </div>
          
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Acme UI is a low-level UI component library with a focus on accessibility, customization and developer experience. You can use these components either as the base layer of your design system, or adopt them incrementally.
          </p>
        </div>

        {/* Section: Vision */}
        <section id="vision" className="space-y-4 scroll-mt-20">
          <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Eye className={`w-5 h-5 ${COLOR_TEXT_PRIMARY_MAP[themeColor]}`} />
            <span>Vision</span>
          </h3>
          <div className="space-y-4 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            <p>
              Most of us share similar definitions for common UI patterns like accordion, checkbox, combobox, dialog, dropdown, select, slider, and tooltip. These UI patterns are documented by WAI-ARIA and generally understood by the community.
            </p>
            <p>
              However, the implementations provided to us by the web platform are inadequate. They're either non-existent, lacking in functionality, or cannot be customized sufficiently.
            </p>
            <p>
              So, developers are forced to build custom components; an incredibly difficult task. As a result, most components on the web are inaccessible, non-performant, and lacking important features.
            </p>
            <p className="font-semibold text-zinc-800 dark:text-zinc-200">
              Our goal is to create a well-funded, open-source component library that the community can use to build accessible design systems.
            </p>
          </div>
        </section>

        {/* Section: Key Features */}
        <section id="key-features" className="space-y-6 scroll-mt-20">
          <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Sliders className={`w-5 h-5 ${COLOR_TEXT_PRIMARY_MAP[themeColor]}`} />
            <span>Key Features</span>
          </h3>
          
          <div className="space-y-6">
            
            {/* Feature 1: Accessible */}
            <div className="p-5 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 rounded-xl space-y-2">
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Shield className="w-4.5 h-4.5 text-emerald-500" />
                <span>Accessible</span>
              </h4>
              <p className="text-xxs sm:text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Components adhere to the WAI-ARIA design patterns where possible. We handle many of the difficult implementation details related to accessibility, including aria and role attributes, focus management, and keyboard navigation.
              </p>
            </div>

            {/* Feature 2: Unstyled / Token-Based */}
            <div className="p-5 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 rounded-xl space-y-2">
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Code className="w-4.5 h-4.5 text-sky-500" />
                <span>Unstyled & Customizable</span>
              </h4>
              <p className="text-xxs sm:text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Components ship with standard, white-label styles using custom design tokens, giving you complete override control over the look and feel. Components can be styled with any styling solution, including standard CSS variables or Tailwind CSS.
              </p>
            </div>

            {/* Feature 3: Opened component parts */}
            <div className="p-5 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 rounded-xl space-y-2">
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Layers className="w-4.5 h-4.5 text-violet-500" />
                <span>Opened Architecture</span>
              </h4>
              <p className="text-xxs sm:text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Acme UI Primitives are designed to be customized to suit your needs. Our open component architecture provides you granular access to each component part, so you can wrap them and add your own event listeners, props, or refs.
              </p>
            </div>

            {/* Feature 4: Uncontrolled */}
            <div className="p-5 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 rounded-xl space-y-2">
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Settings2 className="w-4.5 h-4.5 text-amber-500" />
                <span>Uncontrolled By Default</span>
              </h4>
              <p className="text-xxs sm:text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Where applicable, components are uncontrolled by default but can also be controlled, alternatively. All of the behavior wiring is handled internally, so you can get up and running as smoothly as possible, without needing to create any local states.
              </p>
            </div>

            {/* Feature 5: DX */}
            <div className="p-5 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 rounded-xl space-y-2">
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Sparkles className="w-4.5 h-4.5 text-purple-500" />
                <span>Premium Developer Experience</span>
              </h4>
              <p className="text-xxs sm:text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                One of our main goals is to provide the best possible developer experience. Acme UI provides a fully-typed API. All components share a similar API, creating a consistent and predictable experience. We've also implemented an <code className={`px-1 py-0.5 rounded font-mono text-[10px] ${COLOR_TEXT_MUTED_MAP[themeColor]} ${COLOR_BG_TINT_MAP[themeColor]}`}>asChild</code> prop, giving users full control over the rendered element.
              </p>
            </div>

          </div>
        </section>

        {/* Section: Installation */}
        <section id="installation" className="space-y-6 scroll-mt-20">
          <div className="space-y-1">
            <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <BookOpen className={`w-5 h-5 ${COLOR_TEXT_PRIMARY_MAP[themeColor]}`} />
              <span>Installation (Package Setup)</span>
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              We recommend installing the <code className="text-zinc-800 dark:text-zinc-200 font-mono">@acme-ui/react</code> package. This contains all Layout, Typography, Form Controls, and Data Display primitives as a single dependency.
            </p>
          </div>

          <div className="space-y-4">
            
            {/* Install Step 1 */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                1. Install the main package:
              </div>
              <div className="p-4 bg-zinc-950 text-zinc-300 font-mono text-xs rounded-xl relative select-all">
                <span className="text-zinc-500">$ </span>npm install @acme-ui/react
              </div>
            </div>

            {/* Import Code Example */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                2. Import and use the components:
              </div>
              <div className="p-4 bg-zinc-950 text-zinc-300 font-mono text-xs rounded-xl overflow-x-auto relative">
                <span className="text-purple-400">import</span> {'{ Button, Card, Input }'} <span className="text-purple-400">from</span> <span className="text-green-400">"@acme-ui/react"</span>;
              </div>
            </div>

            <div className="border-t border-zinc-200 dark:border-zinc-800 my-6 pt-6 space-y-4">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Alternatively, each primitive can be installed individually for minimal bundle sizes:
              </p>
              
              <div className="space-y-2">
                <div className="p-4 bg-zinc-950 text-zinc-300 font-mono text-xs rounded-xl select-all">
                  <span className="text-zinc-500">$ </span>npm install @acme-ui/react-button @acme-ui/react-dialog @acme-ui/react-tooltip
                </div>
                
                <div className="p-4 bg-zinc-950 text-zinc-300 font-mono text-xs rounded-xl overflow-x-auto">
                  <span className="text-purple-400">import</span> * <span className="text-purple-400">as</span> Button <span className="text-purple-400">from</span> <span className="text-green-400">"@acme-ui/react-button"</span>;<br />
                  <span className="text-purple-400">import</span> * <span className="text-purple-400">as</span> Dialog <span className="text-purple-400">from</span> <span className="text-green-400">"@acme-ui/react-dialog"</span>;
                </div>
              </div>

              <div className={`p-3.5 rounded-xl flex items-start gap-2.5 ${COLOR_BOX_TINT_MAP[themeColor]}`}>
                <Info className={`w-4 h-4 shrink-0 mt-0.5 ${COLOR_TEXT_PRIMARY_MAP[themeColor]}`} />
                <p className={`text-[11px] leading-normal ${COLOR_TEXT_MUTED_MAP[themeColor]}`}>
                  <strong>Recommendation:</strong> When installing separately, we recommend updating all Acme packages together to prevent version mismatches of shared internal logic.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Section: Styling & Configuration */}
        <section id="styling-configuration" className="space-y-6 scroll-mt-20 border-t border-zinc-200 dark:border-zinc-800 pt-6">
          <div className="space-y-1">
            <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Settings className={`w-5 h-5 ${COLOR_TEXT_PRIMARY_MAP[themeColor]}`} />
              <span>Styling & Configuration</span>
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Acme UI components are built to be styled with any CSS solution, but are optimized to integrate perfectly with Tailwind CSS. You can import our default styles and customize them in your styling configuration.
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                1. Import global stylesheet:
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Add our pre-built utility styles at the root of your application (e.g., in <code className="text-zinc-800 dark:text-zinc-200 font-mono">layout.tsx</code> or <code className="text-zinc-800 dark:text-zinc-200 font-mono">globals.css</code>):
              </p>
              <div className="p-4 bg-zinc-950 text-zinc-300 font-mono text-xs rounded-xl overflow-x-auto">
                <span className="text-purple-400">import</span> <span className="text-green-400">"@acme-ui/react/styles.css"</span>;
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                2. Configure Tailwind CSS:
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Add the Acme UI source path to your tailwind config to make sure custom styles are compiled correctly:
              </p>
              <div className="p-4 bg-zinc-950 text-zinc-300 font-mono text-xs rounded-xl overflow-x-auto">
                {`// tailwind.config.js\nmodule.exports = {\n  content: [\n    "./src/**/*.{js,ts,jsx,tsx}",\n    "./node_modules/@acme-ui/react/dist/**/*.js"\n  ],\n  theme: {\n    extend: {}\n  }\n}`}
              </div>
            </div>
          </div>
        </section>

        {/* Section: Design Tokens */}
        <section id="design-tokens" className="space-y-6 scroll-mt-20 border-t border-zinc-200 dark:border-zinc-800 pt-6">
          <div className="space-y-1">
            <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Shield className={`w-5 h-5 ${COLOR_TEXT_PRIMARY_MAP[themeColor]}`} />
              <span>Design Tokens (Color grids, Spacings)</span>
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Acme UI defines clear semantic variables (colors, spacing scales, typography levels) as standard CSS custom properties. This ensures seamless token scaling and consistency across components.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl space-y-2">
                <div className="text-xs font-bold">Semantic Colors</div>
                <div className="flex flex-wrap gap-1.5">
                  <div className={`w-6 h-6 rounded ${COLOR_BG_PRIMARY_MAP[themeColor]}`} title="Primary" />
                  <div className="w-6 h-6 rounded bg-emerald-600" title="Success" />
                  <div className="w-6 h-6 rounded bg-amber-500" title="Warning" />
                  <div className="w-6 h-6 rounded bg-red-600" title="Destructive" />
                  <div className="w-6 h-6 rounded bg-zinc-400" title="Muted" />
                </div>
                <p className="text-[10px] text-zinc-400 leading-normal">
                  Our palette defines standard semantic slots like <code className="text-zinc-700 dark:text-zinc-300 font-mono">--acme-color-primary</code>.
                </p>
              </div>
 
              <div className="p-4 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl space-y-2">
                <div className="text-xs font-bold">Spacing Scale</div>
                <div className="flex items-end gap-1 h-6">
                  <div className={`w-1.5 h-1 ${COLOR_BG_DOT_MAP[themeColor]}`} title="4px (1)" />
                  <div className={`w-1.5 h-2 ${COLOR_BG_DOT_MAP[themeColor]}`} title="8px (2)" />
                  <div className={`w-1.5 h-3 ${COLOR_BG_DOT_MAP[themeColor]}`} title="12px (3)" />
                  <div className={`w-1.5 h-4 ${COLOR_BG_DOT_MAP[themeColor]}`} title="16px (4)" />
                  <div className={`w-1.5 h-5 ${COLOR_BG_DOT_MAP[themeColor]}`} title="20px (5)" />
                  <div className={`w-1.5 h-6 ${COLOR_BG_DOT_MAP[themeColor]}`} title="24px (6)" />
                </div>
                <p className="text-[10px] text-zinc-400 leading-normal">
                  Standard spacing properties follow an incremental scale up to 24px and beyond.
                </p>
              </div>
            </div>

            <div className="p-4 bg-zinc-950 text-zinc-300 font-mono text-xs rounded-xl overflow-x-auto">
              {`:root {\n  --acme-radius-lg: 12px;\n  --acme-spacing-4: 16px;\n  --acme-font-sans: 'Inter', system-ui;\n}`}
            </div>
          </div>
        </section>

        {/* Section: Theme Customization */}
        <section id="theme-customization" className="space-y-6 scroll-mt-20 border-t border-zinc-200 dark:border-zinc-800 pt-6">
          <div className="space-y-1">
            <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Settings2 className={`w-5 h-5 ${COLOR_TEXT_PRIMARY_MAP[themeColor]}`} />
              <span>Theme Customization (White-label styling rules)</span>
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Achieve complete white-label branding by overriding Acme UI CSS variables. Wrap components inside custom theme providers or override specific CSS custom variables in context.
            </p>
          </div>
 
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                Customizing variables locally or globally:
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Add overrides directly in your main CSS file to alter the overall theme. Here is an example of changing Acme UI's primary brand accent to a sleek emerald green:
              </p>
              <div className="p-4 bg-zinc-950 text-zinc-300 font-mono text-xs rounded-xl overflow-x-auto">
                {`/* In your app.css */\n.theme-emerald {\n  --acme-color-primary: 16 185 129;\n  --acme-color-primary-hover: 5 150 105;\n  --acme-radius-lg: 8px;\n}`}
              </div>
            </div>
          </div>
        </section>

        {/* Section: Community */}
        <section id="community" className="space-y-6 scroll-mt-20 border-t border-zinc-200 dark:border-zinc-800 pt-6">
          <div className="space-y-1">
            <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Share2 className={`w-5 h-5 ${COLOR_TEXT_PRIMARY_MAP[themeColor]}`} />
              <span>Community</span>
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Join us to share knowledge, file requests, and keep up with news.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            <a 
              href="https://discord.com" 
              target="_blank" 
              rel="noreferrer"
              className={`p-5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl transition-all flex items-center gap-3.5 group ${COLOR_BORDER_HOVER_MAP[themeColor]}`}
            >
              <div className="p-2 bg-blue-50 dark:bg-blue-950/60 rounded-lg text-blue-600 dark:text-blue-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <div className={`text-xs font-bold transition-colors ${COLOR_TEXT_HOVER_MAP[themeColor]}`}>Join Discord</div>
                <div className="text-[10px] text-zinc-400">Ask questions & tips</div>
              </div>
            </a>

            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer"
              className={`p-5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl transition-all flex items-center gap-3.5 group ${COLOR_BORDER_HOVER_MAP[themeColor]}`}
            >
              <div className="p-2 bg-sky-50 dark:bg-sky-950/60 rounded-lg text-sky-500 dark:text-sky-400">
                <Share2 className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <div className={`text-xs font-bold transition-colors ${COLOR_TEXT_HOVER_MAP[themeColor]}`}>Follow Updates</div>
                <div className="text-[10px] text-zinc-400">News & announcements</div>
              </div>
            </a>

            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer"
              className={`p-5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl transition-all flex items-center gap-3.5 group ${COLOR_BORDER_HOVER_MAP[themeColor]}`}
            >
              <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-800 dark:text-zinc-300">
                <Github className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <div className={`text-xs font-bold transition-colors ${COLOR_TEXT_HOVER_MAP[themeColor]}`}>GitHub Repository</div>
                <div className="text-[10px] text-zinc-400">Open issues & PRs</div>
              </div>
            </a>

          </div>
        </section>

      </main>

      {/* Right Sticky Side Rail */}
      <PageSidebar
        themeColor={themeColor}
        onThemeColorChange={setThemeColor}
        showColorPicker={true}
        toc={[
          { href: '#vision', label: 'Vision', level: 1 },
          { href: '#key-features', label: 'Key Features', level: 2 },
          { href: '#installation', label: 'Installation', level: 2 },
          { href: '#styling-configuration', label: 'Styling & Config', level: 2 },
          { href: '#design-tokens', label: 'Design Tokens', level: 2 },
          { href: '#theme-customization', label: 'Customization', level: 2 },
          { href: '#community', label: 'Community', level: 2 },
        ]}
        cards={[
          {
            title: 'Need help?',
            description: 'Acme UI is open source. You can read the code of conduct or file bug reports on GitHub.',
            action: {
              label: 'GitHub Repo',
              href: 'https://github.com',
              icon: <Github className="w-3.5 h-3.5" />,
              variant: 'outline',
              external: true,
            },
          },
          {
            title: 'Next Topic',
            description: 'Get started by running installation setups in your project environment.',
            action: {
              label: 'Overview & Showcase',
              href: '/acme-ui',
              icon: <ArrowRight className="w-3.5 h-3.5" />,
              variant: 'solid',
            },
            tinted: true,
          },
        ]}
      />
    </div>
  );
}
