'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import {
  Star, Copy, Check, ChevronDown, RotateCcw, Monitor, Tablet, Smartphone,
  Square, AlignJustify, Layout, Grid3X3, Lock, Unlock, ArrowRight, ChevronRight
} from 'lucide-react';
import { PageSidebar, ThemeColor } from '../components/PageSidebar';

// ─── Token Helpers ───────────────────────────────────────────────────────────

const BG_MAP: Record<string, string> = {
  'none': 'transparent',
  'white': '#ffffff',
  'zinc.50': '#fafafa',
  'green.50': '#f0fdf4',
  'green.100': '#dcfce7',
  'blue.50': '#eff6ff',
  'blue.100': '#dbeafe',
  'purple.50': '#faf5ff',
  'purple.100': '#f3e8ff',
  'yellow.50': '#fefce8',
  'yellow.100': '#fef9c3',
  'red.50': '#fff1f2',
  'amber.50': '#fffbeb',
  'indigo.50': '#eef2ff',
};

const BORDER_COLOR_MAP: Record<string, string> = {
  'none': 'transparent',
  'green.200': '#bbf7d0',
  'green.300': '#86efac',
  'blue.200': '#bfdbfe',
  'blue.300': '#93c5fd',
  'purple.200': '#e9d5ff',
  'purple.300': '#d8b4fe',
  'yellow.200': '#fef08a',
  'zinc.200': '#e4e4e7',
  'zinc.300': '#d4d4d8',
  'red.200': '#fecdd3',
  'indigo.200': '#c7d2fe',
};

const TEXT_COLOR_MAP: Record<string, string> = {
  'inherit': 'inherit',
  'green.700': '#15803d',
  'green.800': '#166534',
  'blue.700': '#1d4ed8',
  'purple.700': '#7e22ce',
  'zinc.700': '#3f3f46',
  'zinc.800': '#27272a',
  'zinc.900': '#18181b',
  'red.700': '#b91c1c',
};

const SHADOW_MAP: Record<string, string> = {
  'none': 'none',
  'sm': '0 1px 2px rgba(0,0,0,0.06)',
  'md': '0 4px 8px rgba(0,0,0,0.08)',
  'lg': '0 10px 20px rgba(0,0,0,0.1)',
  'xl': '0 20px 40px rgba(0,0,0,0.12)',
};

const RADIUS_STEPS = [0, 2, 4, 6, 8, 12, 16, 20, 24, 9999];
const RADIUS_LABELS = ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', 'full'];
const SPACING_PX = [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96];
const SPACING_TOKENS = ['0', '1', '2', '3', '4', '5', '6', '8', '10', '12', '16', '20', '24'];

function getSpacingPx(token: number) {
  return SPACING_PX[token] ?? token * 4;
}

// ─── Theme Accent Maps ────────────────────────────────────────────────────────

const THEME_HEX_MAP: Record<ThemeColor, string> = {
  indigo: '#4f46e5',
  emerald: '#059669',
  amber: '#d97706',
  rose: '#dc2626',
  violet: '#7c3aed',
  teal: '#0d9488'
};

const COLOR_TEXT_MUTED_MAP: Record<ThemeColor, string> = {
  indigo: 'text-indigo-600 dark:text-indigo-400',
  emerald: 'text-emerald-600 dark:text-emerald-400',
  amber: 'text-amber-600 dark:text-amber-400',
  rose: 'text-rose-600 dark:text-rose-400',
  violet: 'text-violet-600 dark:text-violet-400',
  teal: 'text-teal-600 dark:text-teal-400'
};

const COLOR_BORDER_MAP: Record<ThemeColor, string> = {
  indigo: 'border-indigo-600 dark:border-indigo-400',
  emerald: 'border-emerald-600 dark:border-emerald-400',
  amber: 'border-amber-500 dark:border-amber-400',
  rose: 'border-rose-600 dark:border-rose-400',
  violet: 'border-violet-600 dark:border-violet-400',
  teal: 'border-teal-600 dark:border-teal-400'
};

const COLOR_BORDER_TINT_MAP: Record<ThemeColor, string> = {
  indigo: 'border-indigo-200 dark:border-indigo-900',
  emerald: 'border-emerald-200 dark:border-emerald-900',
  amber: 'border-amber-200 dark:border-amber-900',
  rose: 'border-rose-200 dark:border-rose-900',
  violet: 'border-violet-200 dark:border-violet-900',
  teal: 'border-teal-200 dark:border-teal-900'
};

const COLOR_BG_TINT_MAP: Record<ThemeColor, string> = {
  indigo: 'bg-indigo-50 dark:bg-indigo-950/40',
  emerald: 'bg-emerald-50 dark:bg-emerald-950/40',
  amber: 'bg-amber-50 dark:bg-amber-950/40',
  rose: 'bg-rose-50 dark:bg-rose-950/40',
  violet: 'bg-violet-50 dark:bg-violet-950/40',
  teal: 'bg-teal-50 dark:bg-teal-950/40'
};

const COLOR_BORDER_PLAYGROUND_MAP: Record<ThemeColor, string> = {
  indigo: 'border-indigo-300 dark:border-indigo-800',
  emerald: 'border-emerald-300 dark:border-emerald-800',
  amber: 'border-amber-300 dark:border-amber-800',
  rose: 'border-rose-300 dark:border-rose-800',
  violet: 'border-violet-300 dark:border-violet-800',
  teal: 'border-teal-300 dark:border-teal-800'
};

const COLOR_BORDER_PREVIEW_MAP: Record<ThemeColor, string> = {
  indigo: 'border-indigo-200 dark:border-indigo-900',
  emerald: 'border-emerald-200 dark:border-emerald-900',
  amber: 'border-amber-200 dark:border-amber-900',
  rose: 'border-rose-200 dark:border-rose-900',
  violet: 'border-violet-200 dark:border-violet-900',
  teal: 'border-teal-200 dark:border-teal-900'
};

const COLOR_PRESET_HOVER_MAP: Record<ThemeColor, string> = {
  indigo: 'hover:border-indigo-300 dark:hover:border-indigo-800 hover:bg-indigo-50/30 dark:hover:bg-indigo-950/10',
  emerald: 'hover:border-emerald-300 dark:hover:border-emerald-800 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/10',
  amber: 'hover:border-amber-300 dark:hover:border-amber-800 hover:bg-amber-50/30 dark:hover:bg-amber-950/10',
  rose: 'hover:border-rose-300 dark:hover:border-rose-800 hover:bg-rose-50/30 dark:hover:bg-rose-950/10',
  violet: 'hover:border-violet-300 dark:hover:border-violet-800 hover:bg-violet-50/30 dark:hover:bg-violet-950/10',
  teal: 'hover:border-teal-300 dark:hover:border-teal-800 hover:bg-teal-50/30 dark:hover:bg-teal-950/10'
};

const COLOR_PRESET_TEXT_HOVER_MAP: Record<ThemeColor, string> = {
  indigo: 'group-hover:text-indigo-600 dark:group-hover:text-indigo-400',
  emerald: 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400',
  amber: 'group-hover:text-amber-600 dark:group-hover:text-amber-400',
  rose: 'group-hover:text-rose-600 dark:group-hover:text-rose-400',
  violet: 'group-hover:text-violet-600 dark:group-hover:text-violet-400',
  teal: 'group-hover:text-teal-600 dark:group-hover:text-teal-400'
};

const COLOR_DISPLAY_ACTIVE_MAP: Record<ThemeColor, string> = {
  indigo: 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400',
  emerald: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-600 dark:text-emerald-400',
  amber: 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-600 dark:text-amber-400',
  rose: 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700 text-rose-600 dark:text-rose-400',
  violet: 'bg-violet-50 dark:bg-violet-950/40 border-violet-300 dark:border-violet-700 text-violet-600 dark:text-violet-400',
  teal: 'bg-teal-50 dark:bg-teal-950/40 border-teal-300 dark:border-teal-700 text-teal-600 dark:text-teal-400'
};

const COLOR_DASHED_FALLBACK: Record<ThemeColor, string> = {
  indigo: '#a5b4fc',
  emerald: '#6ee7b7',
  amber: '#fde047',
  rose: '#fda4af',
  violet: '#c4b5fd',
  teal: '#5eead4'
};

const COLOR_FOCUS_RING_MAP: Record<ThemeColor, string> = {
  indigo: 'focus:ring-indigo-400',
  emerald: 'focus:ring-emerald-400',
  amber: 'focus:ring-amber-400',
  rose: 'focus:ring-rose-400',
  violet: 'focus:ring-violet-400',
  teal: 'focus:ring-teal-400'
};

const COLOR_ACCENT_MAP: Record<ThemeColor, string> = {
  indigo: 'accent-indigo-600',
  emerald: 'accent-emerald-600',
  amber: 'accent-amber-500',
  rose: 'accent-rose-600',
  violet: 'accent-violet-600',
  teal: 'accent-teal-600'
};

// ─── Subcomponents ────────────────────────────────────────────────────────────

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-all"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

function CodeBlock({ code, language = 'tsx' }: { code: string; language?: string }) {
  return (
    <div className="relative bg-zinc-950 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800">
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">{language}</span>
        <CopyButton code={code} />
      </div>
      <pre className="p-4 text-[11px] leading-relaxed overflow-x-auto">
        <code className="font-mono text-zinc-300">{code}</code>
      </pre>
    </div>
  );
}

interface BoxPreviewProps {
  padding: number;
  margin: number;
  bg: string;
  textColor: string;
  border: string;
  borderColor: string;
  radius: number;
  shadow: string;
  display: string;
  width: string;
  height: string;
  compact?: boolean;
  themeColor: ThemeColor;
}

function BoxPreview({ padding, bg, textColor, border, borderColor, radius, shadow, compact = false, themeColor }: BoxPreviewProps) {
  const radiusPx = RADIUS_STEPS[radius] ?? 12;
  return (
    <div
      style={{
        padding: `${getSpacingPx(padding)}px`,
        backgroundColor: BG_MAP[bg] || bg,
        color: TEXT_COLOR_MAP[textColor] || textColor,
        border: border === 'none' ? 'none' : `${border} ${BORDER_COLOR_MAP[borderColor] || borderColor}`,
        borderRadius: radiusPx === 9999 ? '9999px' : `${radiusPx}px`,
        boxShadow: SHADOW_MAP[shadow] || shadow,
        textAlign: 'center',
        transition: 'all 0.2s ease',
        maxWidth: compact ? '100%' : '380px',
        width: '100%',
        margin: '0 auto',
      }}
    >
      <p className={`font-bold ${compact ? 'text-sm mb-1' : 'text-base mb-2'}`}>Hello Box 👋</p>
      <p className={`text-zinc-500 dark:text-zinc-400 leading-relaxed ${compact ? 'text-[10px] mb-2' : 'text-xs mb-4'}`}>
        I am a Box component.{!compact && <br />}
        I can have padding, margin, background,{!compact && <br />}
        border, radius, shadow and more.
      </p>
      <button
        className="text-white text-xs font-semibold rounded-lg px-4 py-1.5 transition-all hover:brightness-105"
        style={{ backgroundColor: THEME_HEX_MAP[themeColor] }}
      >
        Learn more
      </button>
    </div>
  );
}

function SelectInput({ value, onChange, options, themeColor = 'indigo' }: { value: string; onChange: (v: string) => void; options: string[]; themeColor?: ThemeColor }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`w-full h-7 px-2 pr-7 text-[11px] font-medium bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg appearance-none text-zinc-700 dark:text-zinc-300 cursor-pointer focus:outline-none focus:ring-1 ${COLOR_FOCUS_RING_MAP[themeColor]}`}
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-400 pointer-events-none" />
    </div>
  );
}

function SliderRow({ label, value, onChange, min = 0, max = 12, token, themeColor = 'indigo' }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; token?: string; themeColor?: ThemeColor }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold text-zinc-500">{label}</span>
        <span className="text-[10px] font-mono font-bold text-zinc-600 dark:text-zinc-400">
          {getSpacingPx(value)}px <span className="text-zinc-400 dark:text-zinc-500">({token || SPACING_TOKENS[value]})</span>
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className={`w-full h-1.5 rounded-full appearance-none bg-zinc-200 dark:bg-zinc-700 ${COLOR_ACCENT_MAP[themeColor]} cursor-pointer`}
      />
    </div>
  );
}

// ─── Tab Content: DEMO ────────────────────────────────────────────────────────

function DemoTab({ props }: { props: BoxPreviewProps }) {
  const code = `import { Box } from "@acme/ui"

export default function Example() {
  return (
    <Box
      p="${SPACING_TOKENS[props.padding]}"
      m="${SPACING_TOKENS[props.margin]}"
      bg="${props.bg}"
      border="${props.border}"
      borderColor="${props.borderColor}"
      rounded="${RADIUS_LABELS[props.radius]}"
      shadow="${props.shadow}"
      textAlign="center"
    >
      <Heading level={3} mb="2">Hello Box 👋</Heading>
      <Text color="muted" mb="4">
        I am a Box component.
        I can have padding, margin, background,
        border, radius, shadow and more.
      </Text>
      <Button>Learn more</Button>
    </Box>
  )
}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      {/* Live Preview */}
      <div className="border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
          <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">Live Preview</span>
        </div>
        <div className="p-8 flex items-center justify-center min-h-[280px] bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.02)_10px,rgba(0,0,0,0.02)_20px)] dark:bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.02)_10px,rgba(255,255,255,0.02)_20px)]">
          <div className={`border-2 border-dashed ${COLOR_BORDER_PREVIEW_MAP[props.themeColor]} rounded-xl p-4 w-full flex items-center justify-center`}>
            <BoxPreview {...props} />
          </div>
        </div>
        <div className="px-4 py-2 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 flex justify-end">
          <span className={`text-[10px] font-mono px-2 py-0.5 ${COLOR_BG_TINT_MAP[props.themeColor]} ${COLOR_TEXT_MUTED_MAP[props.themeColor]} border ${COLOR_BORDER_PREVIEW_MAP[props.themeColor]} rounded-md`}>&lt;Box&gt;</span>
        </div>
      </div>
      {/* Code */}
      <div>
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
          <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">Code</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">tsx</span>
            <CopyButton code={code} />
          </div>
        </div>
        <div className="bg-zinc-950 min-h-[280px]">
          <pre className="p-4 text-[11px] leading-relaxed overflow-x-auto">
            <code className="font-mono">
              <span className="text-blue-400">import</span>
              <span className="text-zinc-300"> {'{ Box }'} </span>
              <span className="text-blue-400">from</span>
              <span className="text-emerald-400"> "@acme/ui"</span>
              {'\n\n'}
              <span className="text-blue-400">export default function</span>
              <span className="text-yellow-300"> Example</span>
              <span className="text-zinc-300">() {'{'}</span>
              {'\n  '}
              <span className="text-blue-400">return</span>
              <span className="text-zinc-300"> (</span>
              {'\n    '}
              <span className="text-red-400">&lt;Box</span>
              {'\n      '}
              <span className="text-green-400">p</span>
              <span className="text-zinc-300">=</span>
              <span className="text-amber-300">"{SPACING_TOKENS[props.padding]}"</span>
              {'\n      '}
              <span className="text-green-400">m</span>
              <span className="text-zinc-300">=</span>
              <span className="text-amber-300">"{SPACING_TOKENS[props.margin]}"</span>
              {'\n      '}
              <span className="text-green-400">bg</span>
              <span className="text-zinc-300">=</span>
              <span className="text-amber-300">"{props.bg}"</span>
              {'\n      '}
              <span className="text-green-400">border</span>
              <span className="text-zinc-300">=</span>
              <span className="text-amber-300">"{props.border}"</span>
              {'\n      '}
              <span className="text-green-400">borderColor</span>
              <span className="text-zinc-300">=</span>
              <span className="text-amber-300">"{props.borderColor}"</span>
              {'\n      '}
              <span className="text-green-400">rounded</span>
              <span className="text-zinc-300">=</span>
              <span className="text-amber-300">"{RADIUS_LABELS[props.radius]}"</span>
              {'\n      '}
              <span className="text-green-400">shadow</span>
              <span className="text-zinc-300">=</span>
              <span className="text-amber-300">"{props.shadow}"</span>
              {'\n      '}
              <span className="text-green-400">textAlign</span>
              <span className="text-zinc-300">=</span>
              <span className="text-amber-300">"center"</span>
              {'\n    '}
              <span className="text-red-400">&gt;</span>
              {'\n      '}
              <span className="text-red-400">&lt;Heading</span>
              <span className="text-green-400"> level</span>
              <span className="text-zinc-300">={'{'}3{'}'}</span>
              <span className="text-green-400"> mb</span>
              <span className="text-zinc-300">=</span>
              <span className="text-amber-300">"2"</span>
              <span className="text-red-400">&gt;</span>
              <span className="text-zinc-300">Hello Box 👋</span>
              <span className="text-red-400">&lt;/Heading&gt;</span>
              {'\n      '}
              <span className="text-red-400">&lt;Text</span>
              <span className="text-green-400"> color</span>
              <span className="text-zinc-300">=</span>
              <span className="text-amber-300">"muted"</span>
              <span className="text-green-400"> mb</span>
              <span className="text-zinc-300">=</span>
              <span className="text-amber-300">"4"</span>
              <span className="text-red-400">&gt;</span>
              <span className="text-zinc-400"> I am a Box component. </span>
              <span className="text-red-400">&lt;/Text&gt;</span>
              {'\n      '}
              <span className="text-red-400">&lt;Button&gt;</span>
              <span className="text-zinc-300">Learn more</span>
              <span className="text-red-400">&lt;/Button&gt;</span>
              {'\n    '}
              <span className="text-red-400">&lt;/Box&gt;</span>
              {'\n  )'}
              {'\n}'}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}

// ─── Tab Content: USAGE ───────────────────────────────────────────────────────

const USAGE_EXAMPLES = [
  {
    num: 1, title: 'Basic Usage', desc: 'Render a simple box with default styles.',
    preview: <div className="w-full py-4 px-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-center text-sm text-zinc-600 dark:text-zinc-400">I am a Box</div>,
    code: `<Box>\n  I am a Box\n</Box>`
  },
  {
    num: 2, title: 'Spacing', desc: 'Add padding and margin using spacing props.',
    preview: <div className="w-full py-4 px-6 bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900 rounded-xl text-center text-sm font-semibold text-purple-700 dark:text-purple-300">Spacing</div>,
    code: `<Box p="6" m="4" bg="purple.50">\n  Spacing\n</Box>`
  },
  {
    num: 3, title: 'Background & Text Color', desc: 'Apply background and text color using tokens.',
    preview: <div className="w-full py-4 px-6 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900 rounded-xl text-center text-sm font-semibold text-green-700 dark:text-green-300">Colored Box</div>,
    code: `<Box bg="green.50" color="green.700">\n  Colored Box\n</Box>`
  },
  {
    num: 4, title: 'Border & Radius', desc: 'Add border and rounded corners.',
    preview: <div className="w-full py-4 px-6 bg-white dark:bg-zinc-900 border border-green-300 dark:border-green-800 rounded-xl text-center text-sm font-semibold text-zinc-700 dark:text-zinc-300">Rounded Box</div>,
    code: `<Box border="1px solid"\n  borderColor="green.300"\n  rounded="lg"\n  p="4"\n>\n  Rounded Box\n</Box>`
  },
  {
    num: 5, title: 'Shadow', desc: 'Add depth with shadow tokens.',
    preview: <div className="w-full py-4 px-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-md text-center text-sm font-semibold text-zinc-700 dark:text-zinc-300">Shadow Box</div>,
    code: `<Box shadow="md" p="4">\n  Shadow Box\n</Box>`
  },
  {
    num: 6, title: 'Width & Height', desc: 'Control width and height of the Box.',
    preview: <div className="w-16 h-6 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg flex items-center justify-center text-[10px] font-semibold text-blue-700 dark:text-blue-300 mx-auto">Fixed Size</div>,
    code: `<Box\n  w="64" h="24"\n  bg="blue.50"\n  rounded="md"\n  display="flex"\n  alignItems="center"\n  justifyContent="center"\n>\n  Fixed Size\n</Box>`
  },
  {
    num: 7, title: 'Responsive Props', desc: 'Use responsive values for different breakpoints.',
    preview: (
      <div className="flex items-end gap-1.5 mx-auto w-fit">
        {['Base', 'md', 'lg'].map((label, i) => (
          <div key={label} className={`rounded-lg flex items-center justify-center text-[10px] font-bold text-white ${i === 0 ? 'w-12 h-8 bg-pink-500' : i === 1 ? 'w-14 h-10 bg-yellow-500' : 'w-16 h-12 bg-green-500'}`}>{label}</div>
        ))}
      </div>
    ),
    code: `<Box\n  p={{ base: "4", md: "8", lg: "8" }}\n  bg={{ base: "pink.50", md: "yellow.50", lg: "green.50" }}\n  rounded="md"\n>\n  Responsive Box\n</Box>`
  },
];

function UsageTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">Usage</h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Box is a low-level primitive that accepts style props for layout, spacing, and appearance.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {USAGE_EXAMPLES.map(ex => (
          <div key={ex.num} className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-900">
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
              <p className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 mb-0.5">{ex.num}. {ex.title}</p>
              <p className="text-[10px] text-zinc-400 dark:text-zinc-500">{ex.desc}</p>
            </div>
            <div className="p-4 bg-zinc-50/50 dark:bg-zinc-950/30 flex items-center justify-center min-h-[72px]">
              {ex.preview}
            </div>
            <div className="border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex items-start justify-between gap-2 px-3 py-2">
              <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider mt-1">TSX</span>
              <pre className="text-[10px] font-mono text-zinc-600 dark:text-zinc-300 flex-1 whitespace-pre-wrap leading-relaxed">{ex.code}</pre>
              <CopyButton code={ex.code} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Tab Content: API ─────────────────────────────────────────────────────────

const API_PROPS = [
  { group: 'Layout', props: [
    { name: 'as', type: 'ElementType', desc: 'HTML element or React component to render.', def: '"div"' },
    { name: 'asChild', type: 'boolean', desc: 'Render the child element as the root (Radix Slot).', def: 'false' },
    { name: 'display', type: 'Responsive<Display>', desc: 'CSS display property.', def: '"block"' },
    { name: 'width / w', type: 'Responsive<Size>', desc: 'Set the width.', def: '"auto"' },
    { name: 'height / h', type: 'Responsive<Size>', desc: 'Set the height.', def: '"auto"' },
    { name: 'maxW', type: 'Responsive<Size>', desc: 'Set the max-width.', def: '"none"' },
    { name: 'maxH', type: 'Responsive<Size>', desc: 'Set the max-height.', def: '"none"' },
    { name: 'minW', type: 'Responsive<Size>', desc: 'Set the min-width.', def: '"0"' },
    { name: 'minH', type: 'Responsive<Size>', desc: 'Set the min-height.', def: '"0"' },
  ]},
  { group: 'Spacing', props: [
    { name: 'p', type: 'Responsive<Space>', desc: 'Padding on all sides.', def: '"0"' },
    { name: 'px', type: 'Responsive<Space>', desc: 'Padding on x-axis (left + right).', def: '"0"' },
    { name: 'py', type: 'Responsive<Space>', desc: 'Padding on y-axis (top + bottom).', def: '"0"' },
    { name: 'pt', type: 'Responsive<Space>', desc: 'Padding-top.', def: '"0"' },
    { name: 'pr', type: 'Responsive<Space>', desc: 'Padding-right.', def: '"0"' },
    { name: 'pb', type: 'Responsive<Space>', desc: 'Padding-bottom.', def: '"0"' },
    { name: 'pl', type: 'Responsive<Space>', desc: 'Padding-left.', def: '"0"' },
    { name: 'm, mx, my, mt, mr, mb, ml', type: 'Responsive<Space>', desc: 'Margin utilities.', def: '"0"' },
    { name: 'gap', type: 'Responsive<Space>', desc: 'Gap between grid or flex items.', def: '"0"' },
  ]},
  { group: 'Appearance', props: [
    { name: 'bg', type: 'ColorToken', desc: 'Background color using design tokens.', def: 'undefined' },
    { name: 'color', type: 'ColorToken', desc: 'Text color.', def: 'undefined' },
    { name: 'border', type: 'string', desc: 'Border width shorthand.', def: 'undefined' },
    { name: 'borderColor', type: 'ColorToken', desc: 'Border color token.', def: 'undefined' },
    { name: 'rounded', type: 'RadiusToken', desc: 'Border radius shorthand.', def: 'undefined' },
    { name: 'shadow', type: 'ShadowToken', desc: 'Box shadow token.', def: 'undefined' },
    { name: 'opacity', type: 'number', desc: 'Opacity value (0–1).', def: '1' },
  ]},
];

function APITab({ themeColor = 'indigo' }: { themeColor?: ThemeColor }) {
  const [showAll, setShowAll] = useState(false);

  const typeDefsCode = `type BoxProps<T extends ElementType = 'div'> =
  PolymorphicComponentPropsWithRef<
    T,
    BoxOwnProps
  >`;

  const responsiveCode = `type Responsive<T> = T | {
  base?: T
  sm?: T
  md?: T
  lg?: T
  xl?: T
  '2xl'?: T
};`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">API Reference</h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Box accepts all style props and system props.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Props Table */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Props</h3>
          {API_PROPS.map(group => (
            <div key={group.group} className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
              <div className="bg-zinc-50 dark:bg-zinc-900 px-4 py-2 border-b border-zinc-200 dark:border-zinc-800">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">{group.group}</span>
              </div>
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                <div className="grid grid-cols-4 gap-2 px-4 py-2 bg-zinc-50/50 dark:bg-zinc-900/30">
                  {['Name', 'Type', 'Description', 'Default'].map(h => (
                    <span key={h} className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">{h}</span>
                  ))}
                </div>
                {group.props.map(prop => (
                  <div key={prop.name} className="grid grid-cols-4 gap-2 px-4 py-2.5 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/20 transition-colors">
                    <code className={`text-[11px] font-mono font-bold ${COLOR_TEXT_MUTED_MAP[themeColor]}`}>{prop.name}</code>
                    <code className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">{prop.type}</code>
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400 col-span-1">{prop.desc}</span>
                    <code className="text-[10px] font-mono text-amber-600 dark:text-amber-400">{prop.def}</code>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <button
            onClick={() => setShowAll(!showAll)}
            className={`flex items-center gap-1 text-[11px] font-semibold hover:underline ${COLOR_TEXT_MUTED_MAP[themeColor]}`}
          >
            {showAll ? 'Show less' : 'Show all props (120+)'}
            <ChevronDown className={`w-3 h-3 transition-transform ${showAll ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Type Definitions */}
        <div className="lg:col-span-2 space-y-4">
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
              <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">Type Definitions</span>
              <span className="text-[9px] font-bold text-blue-500 bg-blue-50 dark:bg-blue-950/40 px-1.5 py-0.5 rounded">TS</span>
            </div>
            <div className="bg-zinc-950 p-4">
              <pre className="text-[10px] font-mono text-zinc-300 leading-relaxed whitespace-pre-wrap">{typeDefsCode}</pre>
            </div>
          </div>

          <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
            <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
              <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">Responsive Value</span>
              <p className="text-[10px] text-zinc-400 mt-0.5">Many props accept responsive values.</p>
            </div>
            <div className="bg-zinc-950 p-4 relative">
              <CopyButton code={responsiveCode} />
              <pre className="text-[10px] font-mono text-zinc-300 leading-relaxed whitespace-pre-wrap">{responsiveCode}</pre>
            </div>
          </div>

          <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 bg-white dark:bg-zinc-900 space-y-3">
            <p className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300">Display Values</p>
            <div className="flex flex-wrap gap-1.5">
              {['block', 'inline-block', 'flex', 'inline-flex', 'grid', 'inline-grid', 'none'].map(v => (
                <span key={v} className="px-2 py-0.5 text-[10px] font-mono font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-md">{v}</span>
              ))}
            </div>
            <p className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 mt-2">Size Tokens</p>
            <div className="flex flex-wrap gap-1.5">
              {['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full', 'screen', 'auto', 'fit-content'].map(v => (
                <span key={v} className="px-2 py-0.5 text-[10px] font-mono font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-md">{v}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Tab Content: EXAMPLES ────────────────────────────────────────────────────

const EXAMPLES = [
  {
    num: 1, title: 'Basic', desc: 'The most basic usage of Box.',
    preview: <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-2 text-sm text-zinc-600 dark:text-zinc-400 bg-white dark:bg-zinc-900">I am a Box</div>,
    code: `<Box>\n  I am a Box\n</Box>`
  },
  {
    num: 2, title: 'Padding', desc: 'Add inner spacing using padding props.',
    preview: <div className="border border-purple-200 dark:border-purple-900 rounded-lg bg-purple-50 dark:bg-purple-950/30 px-6 py-4 text-sm font-semibold text-purple-700 dark:text-purple-300">Padding</div>,
    code: `<Box p="6" bg="purple.50" borderRadius="md">\n  Padding\n</Box>`
  },
  {
    num: 3, title: 'Margin', desc: 'Add outer spacing using margin props.',
    preview: <div className="border border-purple-200 dark:border-purple-900 rounded-lg bg-purple-50 dark:bg-purple-950/30 px-6 py-4 text-sm font-semibold text-purple-700 dark:text-purple-300 mx-4">With Margin</div>,
    code: `<Box m="4" bg="purple.50" borderRadius="md">\n  With Margin\n</Box>`
  },
  {
    num: 4, title: 'Background & Text Color', desc: 'Apply background and text color using design tokens.',
    preview: <div className="rounded-lg bg-green-50 dark:bg-green-950/30 px-6 py-4 text-sm font-semibold text-green-700 dark:text-green-400">Green Background</div>,
    code: `<Box bg="green.50" color="green.700" p="4" borderRadius="md">\n  Green Background\n</Box>`
  },
  {
    num: 5, title: 'Border & Radius', desc: 'Add border and rounded corners.',
    preview: <div className="border border-green-300 dark:border-green-800 rounded-xl bg-white dark:bg-zinc-900 px-6 py-4 text-sm font-semibold text-zinc-700 dark:text-zinc-300">Rounded Box</div>,
    code: `<Box border="1px solid"\n  borderColor="green.300"\n  rounded="lg"\n  p="4"\n>\n  Rounded Box\n</Box>`
  },
  {
    num: 6, title: 'Shadow', desc: 'Add depth using shadow tokens.',
    preview: <div className="shadow-md rounded-lg bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 px-6 py-4 text-sm font-semibold text-zinc-700 dark:text-zinc-300">Shadow Box</div>,
    code: `<Box shadow="md" p="4" bg="white">\n  Shadow Box\n</Box>`
  },
  {
    num: 7, title: 'Width & Height', desc: 'Control the size of the Box.',
    preview: <div className="w-48 h-12 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg flex items-center justify-center text-sm font-semibold text-blue-700 dark:text-blue-300 mx-auto">Fixed Size<br/>w-64 h-24</div>,
    code: `<Box w="64" h="24" bg="blue.50" rounded="md"\n  display="flex" alignItems="center"\n  justifyContent="center"\n>\n  Fixed Size\n</Box>`
  },
  {
    num: 8, title: 'Responsive Props', desc: 'Use responsive values for different breakpoints.',
    preview: (
      <div className="flex items-end gap-2 mx-auto w-fit">
        {[{ label: 'Base', color: 'bg-pink-100 dark:bg-pink-950/40 border-pink-200 dark:border-pink-900 text-pink-700 dark:text-pink-300 text-xs' },
          { label: 'MD', color: 'bg-yellow-100 dark:bg-yellow-950/40 border-yellow-200 dark:border-yellow-900 text-yellow-700 dark:text-yellow-300 text-xs' },
          { label: 'LG', color: 'bg-green-100 dark:bg-green-950/40 border-green-200 dark:border-green-900 text-green-700 dark:text-green-300 text-xs' }
        ].map(({ label, color }) => (
          <div key={label} className={`rounded-lg border px-3 py-2 font-bold ${color}`}>{label}</div>
        ))}
      </div>
    ),
    code: `<Box\n  p={{ base: "3", md: "6", lg: "8" }}\n  bg={{ base: "pink.50", md: "yellow.50", lg: "green.50" }}\n  rounded="md"\n>\n  Responsive Box\n</Box>`
  },
  {
    num: 9, title: 'All Together', desc: 'Combine multiple style props.',
    preview: (
      <div className="border border-yellow-300 dark:border-yellow-800 rounded-xl bg-yellow-50 dark:bg-yellow-950/20 shadow-md px-6 py-4 text-center mx-auto max-w-[200px]">
        <p className="font-bold text-sm text-zinc-800 dark:text-zinc-200">All Together 🎉</p>
        <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1">This Box has padding, margin, background, border, radius, shadow and more.</p>
      </div>
    ),
    code: `<Box m="5" p="6" bg="yellow.50"\n  border="1px solid"\n  borderColor="yellow.200"\n  shadow="lg" rounded="xl"\n>\n  <Text fontWeight="semibold" mb="2">All Together 🎉</Text>\n  This Box has padding, margin, background,\n  border, radius, shadow and more.\n</Box>`
  },
];

function ExamplesTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">Examples</h2>
      </div>
      <div className="space-y-4">
        {EXAMPLES.map(ex => (
          <div key={ex.num} className="grid grid-cols-1 sm:grid-cols-5 gap-0 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
            {/* Left: info + preview */}
            <div className="sm:col-span-2 p-4 border-b sm:border-b-0 sm:border-r border-zinc-200 dark:border-zinc-800">
              <p className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 mb-0.5">{ex.num}. {ex.title}</p>
              <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mb-3">{ex.desc}</p>
              <div className="flex items-center justify-center p-3 bg-zinc-50 dark:bg-zinc-950/40 rounded-lg min-h-[56px]">
                {ex.preview}
              </div>
            </div>
            {/* Right: code */}
            <div className="sm:col-span-3 bg-zinc-950 flex flex-col">
              <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800">
                <span className="text-[10px] font-bold text-zinc-500 uppercase">TSX</span>
                <CopyButton code={ex.code} />
              </div>
              <pre className="p-4 text-[11px] font-mono text-zinc-300 leading-relaxed whitespace-pre-wrap flex-1">{ex.code}</pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Tab Content: PLAYGROUND ─────────────────────────────────────────────────

const QUICK_PRESETS = [
  { label: 'Card', desc: 'Box with padding, border, radius and shadow', icon: '□' },
  { label: 'Panel', desc: 'Box with background, padding and border', icon: '▤' },
  { label: 'Center', desc: 'Flex center alignment with full height', icon: '⊕' },
  { label: 'Stack', desc: 'Vertical stack layout with gap', icon: '≡' },
  { label: 'Inline', desc: 'Horizontal layout with items', icon: '⇔' },
  { label: 'Empty State', desc: 'Centered empty state container', icon: '○' },
];

function PlaygroundTab({ props, onUpdate }: { props: BoxPreviewProps & { maxWidth: string; paddingTop: number; paddingRight: number; paddingBottom: number; paddingLeft: number; lockPadding: boolean; marginTop: number; marginRight: number; marginBottom: number; marginLeft: number; textAlign: string; role: string; as: string; }; onUpdate: (k: string, v: any) => void }) {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const devices = [
    { key: 'desktop', icon: Monitor, label: '1024 × 640' },
    { key: 'tablet', icon: Tablet, label: '768 × 1024' },
    { key: 'mobile', icon: Smartphone, label: '375 × 812' },
  ] as const;

  const code = `import { Box } from "@acme/ui";

export default function Playground() {
  return (
    <Box
      p="${SPACING_TOKENS[props.padding]}"
      bg="${props.bg}"
      border="${props.border}"
      borderColor="${props.borderColor}"
      rounded="${RADIUS_LABELS[props.radius]}"
      mx="auto"
      maxW="${props.maxWidth}"
      textAlign="center"
    >
      <Box as="h2" mb="2">🎁</Box>
      <Box as="h2" fontSize="2xl" fontWeight="bold" mb="2">
        Hello Box 👋
      </Box>
      <Box color="gray.600" mb="4">
        Edit the props on the right to
        see changes in real-time.
      </Box>
      <Box as="button" px="4" py="2" bg="${props.bg}"
        color="white" rounded="md">
        Learn more
      </Box>
    </Box>
  );
}`;

  return (
    <div className="space-y-4">
      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
          <div>
            <h3 className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Playground</h3>
            <p className="text-[10px] text-zinc-400 mt-0.5">Customize props and see changes in real-time.</p>
          </div>
          <button className={`flex items-center gap-1.5 text-[10px] font-bold ${COLOR_TEXT_MUTED_MAP[props.themeColor]} hover:underline`}>
            <RotateCcw className="w-3 h-3" />
            Reset all
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Preview */}
          <div className="border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30">
              {devices.map(d => {
                const Icon = d.icon;
                return (
                  <button
                    key={d.key}
                    onClick={() => setDevice(d.key)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-all border ${device === d.key ? 'bg-white dark:bg-zinc-800 border-zinc-300 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100 shadow-xs' : 'border-transparent text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {d.key.charAt(0).toUpperCase() + d.key.slice(1)}
                  </button>
                );
              })}
              <span className="ml-auto text-[10px] text-zinc-400 font-mono">{devices.find(d => d.key === device)?.label}</span>
            </div>

            <div className="p-6 flex items-center justify-center min-h-[260px] bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.02)_10px,rgba(0,0,0,0.02)_20px)] dark:bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.02)_10px,rgba(255,255,255,0.02)_20px)]">
              <div style={{ maxWidth: device === 'mobile' ? '220px' : device === 'tablet' ? '360px' : '100%', width: '100%' }}>
                <div
                  className={`border-2 border-dashed ${COLOR_BORDER_PLAYGROUND_MAP[props.themeColor]} rounded-xl p-6 flex flex-col items-center text-center gap-3 transition-all duration-300`}
                  style={{
                    backgroundColor: BG_MAP[props.bg] || 'transparent',
                    border: props.border !== 'none' ? `${props.border} ${BORDER_COLOR_MAP[props.borderColor] || props.borderColor}` : `2px dashed ${COLOR_DASHED_FALLBACK[props.themeColor]}`,
                    borderRadius: `${RADIUS_STEPS[props.radius] ?? 12}px`,
                    boxShadow: SHADOW_MAP[props.shadow] || 'none',
                    padding: `${getSpacingPx(props.padding)}px`,
                  }}
                >
                  <div className="text-3xl">🎁</div>
                  <p className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Hello Box 👋</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Edit the props on the right to<br />see changes in real-time.
                  </p>
                  <button
                    className="px-5 py-2 rounded-xl text-white text-xs font-semibold shadow-sm hover:brightness-105 transition-all"
                    style={{ backgroundColor: THEME_HEX_MAP[props.themeColor], borderRadius: `${RADIUS_STEPS[props.radius] ?? 12}px` }}
                  >
                    Learn more
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="px-4 pb-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/20 pt-4">
              <p className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 mb-1">Quick Presets</p>
              <p className="text-[10px] text-zinc-400 mb-3">Start with a common layout configuration.</p>
              <div className="grid grid-cols-3 gap-2">
                {QUICK_PRESETS.map(preset => (
                  <button
                    key={preset.label}
                    className={`flex flex-col items-start gap-1 p-2.5 border border-zinc-200 dark:border-zinc-800 rounded-xl ${COLOR_PRESET_HOVER_MAP[props.themeColor]} transition-all text-left group`}
                  >
                    <span className="text-base">{preset.icon}</span>
                    <span className={`text-[10px] font-bold text-zinc-700 dark:text-zinc-300 ${COLOR_PRESET_TEXT_HOVER_MAP[props.themeColor]}`}>{preset.label}</span>
                    <span className="text-[9px] text-zinc-400 leading-normal">{preset.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generated code */}
          <div className="bg-zinc-950">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded">React (TSX)</span>
                <ChevronDown className="w-3 h-3 text-zinc-500" />
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 font-semibold">
                <Copy className="w-3 h-3" />
                Copy code
              </div>
            </div>
            <pre className="p-4 text-[11px] font-mono text-zinc-300 leading-relaxed overflow-x-auto whitespace-pre-wrap max-h-[500px]">{code}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Customization Sidebar ────────────────────────────────────────────────────

const COLOR_SCHEMES = ['purple', 'green', 'pink', 'blue', 'gray'];
const SCHEME_COLORS: Record<string, string> = {
  purple: '#9333ea', green: '#16a34a', pink: '#ec4899', blue: '#3b82f6', gray: '#6b7280'
};

interface SidebarProps {
  activeTab: string;
  padding: number; setPadding: (v: number) => void;
  margin: number; setMargin: (v: number) => void;
  display: string; setDisplay: (v: string) => void;
  width: string; setWidth: (v: string) => void;
  height: string; setHeight: (v: string) => void;
  bg: string; setBg: (v: string) => void;
  textColor: string; setTextColor: (v: string) => void;
  border: string; setBorder: (v: string) => void;
  borderColor: string; setBorderColor: (v: string) => void;
  radius: number; setRadius: (v: number) => void;
  shadow: string; setShadow: (v: string) => void;
  isDark: boolean; setIsDark: (v: boolean) => void;
  colorScheme: string; setColorScheme: (v: string) => void;
  onReset: () => void;
  themeColor: ThemeColor;
}

function CustomizationSidebar(p: SidebarProps) {
  const radiusPx = RADIUS_STEPS[p.radius] ?? 12;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-[11px] font-black uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          {p.activeTab === 'playground' ? 'Playground Props' : 'Customization'}
        </h3>
        <button onClick={p.onReset} className={`text-[10px] font-bold ${COLOR_TEXT_MUTED_MAP[p.themeColor]} hover:underline`}>Reset</button>
      </div>

      {/* LAYOUT */}
      <div className="space-y-3">
        <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400">Layout</p>
        <SliderRow label="Padding" value={p.padding} onChange={p.setPadding} token={`p-${SPACING_TOKENS[p.padding]}`} themeColor={p.themeColor} />
        <SliderRow label="Margin" value={p.margin} onChange={p.setMargin} token={`m-${SPACING_TOKENS[p.margin]}`} themeColor={p.themeColor} />

        {/* Display */}
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-semibold text-zinc-500 w-12 shrink-0">Display</span>
          <div className="flex items-center gap-1 flex-1">
            {[{ key: 'block', icon: Square }, { key: 'flex', icon: Layout }, { key: 'grid', icon: Grid3X3 }, { key: 'inline', icon: AlignJustify }].map(({ key, icon: Icon }) => (
              <button
                key={key}
                onClick={() => p.setDisplay(key)}
                className={`p-1.5 rounded-md border transition-all ${p.display === key ? COLOR_DISPLAY_ACTIVE_MAP[p.themeColor] : 'border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-zinc-600'}`}
              >
                <Icon className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold text-zinc-500 w-12 shrink-0">Width</span>
          <SelectInput value={p.width} onChange={p.setWidth} options={['auto', 'full', 'fit-content', '50%', '100%']} themeColor={p.themeColor} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold text-zinc-500 w-12 shrink-0">Height</span>
          <SelectInput value={p.height} onChange={p.setHeight} options={['auto', 'full', 'fit-content', '100px', '200px', '300px']} themeColor={p.themeColor} />
        </div>
      </div>

      <div className="h-px bg-zinc-100 dark:bg-zinc-800" />

      {/* APPEARANCE */}
      <div className="space-y-3">
        <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400">Appearance</p>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold text-zinc-500 w-14 shrink-0">Background</span>
          <div className="flex items-center gap-1.5 flex-1">
            <div className="w-4 h-4 rounded-md border border-zinc-200 dark:border-zinc-700 shrink-0" style={{ backgroundColor: BG_MAP[p.bg] || p.bg }} />
            <SelectInput value={p.bg} onChange={p.setBg} options={Object.keys(BG_MAP)} themeColor={p.themeColor} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold text-zinc-500 w-14 shrink-0">Text Color</span>
          <SelectInput value={p.textColor} onChange={p.setTextColor} options={Object.keys(TEXT_COLOR_MAP)} themeColor={p.themeColor} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold text-zinc-500 w-14 shrink-0">Border</span>
          <SelectInput value={p.border} onChange={p.setBorder} options={['none', '1px solid', '1px dashed', '2px solid', '2px dashed']} themeColor={p.themeColor} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold text-zinc-500 w-14 shrink-0">Border Color</span>
          <div className="flex items-center gap-1.5 flex-1">
            <div className="w-4 h-4 rounded-md border border-zinc-200 dark:border-zinc-700 shrink-0" style={{ backgroundColor: BORDER_COLOR_MAP[p.borderColor] || p.borderColor }} />
            <SelectInput value={p.borderColor} onChange={p.setBorderColor} options={Object.keys(BORDER_COLOR_MAP)} themeColor={p.themeColor} />
          </div>
        </div>
        <div className="space-y-1.5">
          <SliderRow label="Radius" value={p.radius} onChange={p.setRadius} max={9} token={`${radiusPx === 9999 ? 'full' : `${radiusPx}px`} (${RADIUS_LABELS[p.radius]})`} themeColor={p.themeColor} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold text-zinc-500 w-14 shrink-0">Shadow</span>
          <SelectInput value={p.shadow} onChange={p.setShadow} options={Object.keys(SHADOW_MAP)} themeColor={p.themeColor} />
        </div>
      </div>

      <div className="h-px bg-zinc-100 dark:bg-zinc-800" />

      {/* Realtime Preview */}
      <div className="space-y-2">
        <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400">Realtime Preview</p>
        <div
          className="rounded-xl p-3 transition-all duration-300"
          style={{
            backgroundColor: BG_MAP[p.bg] || 'transparent',
            border: p.border !== 'none' ? `${p.border} ${BORDER_COLOR_MAP[p.borderColor] || p.borderColor}` : '1px solid #e4e4e7',
            borderRadius: radiusPx === 9999 ? '16px' : `${Math.min(radiusPx, 20)}px`,
            boxShadow: SHADOW_MAP[p.shadow] || 'none',
            color: TEXT_COLOR_MAP[p.textColor] || 'inherit',
          }}
        >
          <p className="text-xs font-bold text-center text-zinc-900 dark:text-zinc-100 mb-1">Hello Box 👋</p>
          <p className="text-[9px] text-zinc-500 dark:text-zinc-400 text-center leading-relaxed">I am a Box component. I can have padding, margin, background, border, radius, shadow and more.</p>
          <button
            className="mt-2 w-full py-1 rounded-lg text-[10px] font-bold text-white transition-all"
            style={{ backgroundColor: THEME_HEX_MAP[p.themeColor], borderRadius: radiusPx === 9999 ? '9999px' : `${Math.min(radiusPx, 10)}px` }}
          >
            Learn more
          </button>
        </div>
      </div>

      <div className="h-px bg-zinc-100 dark:bg-zinc-800" />

      {/* Theme */}
      <div className="space-y-2">
        <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400">Theme</p>
        <div className="flex rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700">
          <button
            onClick={() => p.setIsDark(false)}
            className={`flex-1 py-1.5 text-[10px] font-bold transition-all ${!p.isDark ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs' : 'text-zinc-400 hover:text-zinc-600'}`}
          >Light</button>
          <button
            onClick={() => p.setIsDark(true)}
            className={`flex-1 py-1.5 text-[10px] font-bold transition-all ${p.isDark ? 'bg-zinc-900 text-white' : 'text-zinc-400 hover:text-zinc-600'}`}
          >Dark</button>
        </div>
      </div>

      {/* Color Scheme */}
      <div className="space-y-2">
        <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400">Color Scheme</p>
        <div className="flex items-center gap-2">
          {COLOR_SCHEMES.map(s => (
            <button
              key={s}
              onClick={() => p.setColorScheme(s)}
              className={`w-5 h-5 rounded-full transition-all border-2 ${p.colorScheme === s ? 'border-zinc-800 dark:border-zinc-200 scale-110' : 'border-transparent'}`}
              style={{ backgroundColor: SCHEME_COLORS[s] }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Common Props Table ───────────────────────────────────────────────────────

const COMMON_PROPS = [
  { prop: 'p / px / py / pt / pr / pb / pl', category: 'Padding', values: '"0" – "96" | token' },
  { prop: 'm / mx / my / mt / mr / mb / ml', category: 'Margin', values: '"0" – "96" | token' },
  { prop: 'bg', category: 'Background color', values: 'token' },
  { prop: 'color', category: 'Text color', values: 'token' },
  { prop: 'border', category: 'Border width', values: '"0" | "1px" | "2px" | ...' },
  { prop: 'rounded', category: 'Border radius', values: '"none" | "sm" | "md" | "lg" | ...' },
  { prop: 'shadow', category: 'Box shadow', values: '"none" | "sm" | "md" | "lg" | ...' },
  { prop: 'display', category: 'Display type', values: 'block | flex | grid | ...' },
  { prop: 'width / height', category: 'Width / Height', values: 'auto | full | number | token' },
];

function CommonPropsSection({ themeColor = 'indigo' }: { themeColor?: ThemeColor }) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Common Props</h3>
        <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">Box comes with a wide range of style props for layout, spacing, and appearance.</p>
      </div>
      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
        {COMMON_PROPS.map((row, i) => (
          <div key={row.prop} className={`grid grid-cols-3 gap-4 px-4 py-2.5 text-[11px] items-center ${i % 2 === 0 ? 'bg-zinc-50/50 dark:bg-zinc-900/30' : 'bg-white dark:bg-zinc-900'} ${i !== COMMON_PROPS.length - 1 ? 'border-b border-zinc-100 dark:border-zinc-800/60' : ''}`}>
            <code className={`font-mono font-bold ${COLOR_TEXT_MUTED_MAP[themeColor]}`}>{row.prop}</code>
            <span className="text-zinc-500 dark:text-zinc-400">{row.category}</span>
            <code className="font-mono text-zinc-400 dark:text-zinc-500 text-[10px]">{row.values}</code>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

const TABS = ['Demo', 'Usage', 'API', 'Examples', 'Playground'] as const;
type Tab = typeof TABS[number];

const DEFAULT_STATE = {
  padding: 6, margin: 4, display: 'block', width: 'auto', height: 'auto',
  bg: 'green.50', textColor: 'inherit', border: '1px solid', borderColor: 'green.200',
  radius: 4, shadow: 'md', isDark: false, colorScheme: 'green',
  maxWidth: '560', lockPadding: true,
  paddingTop: 6, paddingRight: 6, paddingBottom: 6, paddingLeft: 6,
  marginTop: 4, marginRight: 4, marginBottom: 4, marginLeft: 4,
  textAlign: 'center', role: 'Default', as: 'div',
};

export default function BoxComponentPage() {
  const [activeTab, setActiveTab] = useState<Tab>('Demo');
  const [copied, setCopied] = useState(false);
  const [themeColor, setThemeColor] = useState<ThemeColor>('indigo');

  // Customization state
  const [padding, setPadding] = useState(DEFAULT_STATE.padding);
  const [margin, setMargin] = useState(DEFAULT_STATE.margin);
  const [display, setDisplay] = useState(DEFAULT_STATE.display);
  const [width, setWidth] = useState(DEFAULT_STATE.width);
  const [height, setHeight] = useState(DEFAULT_STATE.height);
  const [bg, setBg] = useState(DEFAULT_STATE.bg);
  const [textColor, setTextColor] = useState(DEFAULT_STATE.textColor);
  const [border, setBorder] = useState(DEFAULT_STATE.border);
  const [borderColor, setBorderColor] = useState(DEFAULT_STATE.borderColor);
  const [radius, setRadius] = useState(DEFAULT_STATE.radius);
  const [shadow, setShadow] = useState(DEFAULT_STATE.shadow);
  const [isDark, setIsDark] = useState(DEFAULT_STATE.isDark);
  const [colorScheme, setColorScheme] = useState(DEFAULT_STATE.colorScheme);
  const [maxWidth, setMaxWidth] = useState(DEFAULT_STATE.maxWidth);
  const [lockPadding, setLockPadding] = useState(DEFAULT_STATE.lockPadding);
  const [paddingTop, setPaddingTop] = useState(DEFAULT_STATE.paddingTop);
  const [paddingRight, setPaddingRight] = useState(DEFAULT_STATE.paddingRight);
  const [paddingBottom, setPaddingBottom] = useState(DEFAULT_STATE.paddingBottom);
  const [paddingLeft, setPaddingLeft] = useState(DEFAULT_STATE.paddingLeft);
  const [marginTop, setMarginTop] = useState(DEFAULT_STATE.marginTop);
  const [marginRight, setMarginRight] = useState(DEFAULT_STATE.marginRight);
  const [marginBottom, setMarginBottom] = useState(DEFAULT_STATE.marginBottom);
  const [marginLeft, setMarginLeft] = useState(DEFAULT_STATE.marginLeft);
  const [textAlign, setTextAlign] = useState(DEFAULT_STATE.textAlign);
  const [role, setRole] = useState(DEFAULT_STATE.role);
  const [as, setAs] = useState(DEFAULT_STATE.as);

  const onReset = useCallback(() => {
    setPadding(DEFAULT_STATE.padding); setMargin(DEFAULT_STATE.margin);
    setDisplay(DEFAULT_STATE.display); setWidth(DEFAULT_STATE.width);
    setHeight(DEFAULT_STATE.height); setBg(DEFAULT_STATE.bg);
    setTextColor(DEFAULT_STATE.textColor); setBorder(DEFAULT_STATE.border);
    setBorderColor(DEFAULT_STATE.borderColor); setRadius(DEFAULT_STATE.radius);
    setShadow(DEFAULT_STATE.shadow);
  }, []);

  const boxProps: BoxPreviewProps = { padding, margin, bg, textColor, border, borderColor, radius, shadow, display, width, height, themeColor };
  const playgroundProps = { ...boxProps, maxWidth, lockPadding, paddingTop, paddingRight, paddingBottom, paddingLeft, marginTop, marginRight, marginBottom, marginLeft, textAlign, role, as };

  return (
    <div className="flex items-start w-full">
      {/* Main Content */}
      <main className="flex-1 min-w-0 px-2 md:px-4 py-6 space-y-6">

        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 dark:text-zinc-500">
          <Link href="/acme-ui" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">Components</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-zinc-700 dark:text-zinc-300 font-semibold">Box</span>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">Box</h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">The most fundamental layout primitive. Use Box to build layouts, controls, and complex UI.</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-zinc-200 dark:border-zinc-800 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all text-zinc-600 dark:text-zinc-400">
              <Star className="w-3.5 h-3.5" />
              <span>1.2k</span>
            </button>
            <button
              onClick={() => { navigator.clipboard.writeText('npm install @acme/ui'); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-zinc-200 dark:border-zinc-800 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all text-zinc-600 dark:text-zinc-400"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-0 border-b border-zinc-200 dark:border-zinc-800">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all -mb-px ${activeTab === tab
                ? `${COLOR_TEXT_MUTED_MAP[themeColor]} ${COLOR_BORDER_MAP[themeColor]}`
                : 'text-zinc-500 dark:text-zinc-400 border-transparent hover:text-zinc-700 dark:hover:text-zinc-300 hover:border-zinc-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {activeTab === 'Demo' && (
            <div className="space-y-6">
              <DemoTab props={boxProps} />
              <CommonPropsSection themeColor={themeColor} />
            </div>
          )}
          {activeTab === 'Usage' && <UsageTab />}
          {activeTab === 'API' && <APITab themeColor={themeColor} />}
          {activeTab === 'Examples' && <ExamplesTab />}
          {activeTab === 'Playground' && (
            <PlaygroundTab
              props={playgroundProps}
              onUpdate={(k, v) => {
                if (k === 'padding') setPadding(v);
                else if (k === 'bg') setBg(v);
              }}
            />
          )}
        </div>
      </main>

      <PageSidebar
        themeColor={themeColor}
        onThemeColorChange={setThemeColor}
        showColorPicker={true}
      >
        <CustomizationSidebar
          activeTab={activeTab.toLowerCase()}
          padding={padding} setPadding={setPadding}
          margin={margin} setMargin={setMargin}
          display={display} setDisplay={setDisplay}
          width={width} setWidth={setWidth}
          height={height} setHeight={setHeight}
          bg={bg} setBg={setBg}
          textColor={textColor} setTextColor={setTextColor}
          border={border} setBorder={setBorder}
          borderColor={borderColor} setBorderColor={setBorderColor}
          radius={radius} setRadius={setRadius}
          shadow={shadow} setShadow={setShadow}
          isDark={isDark} setIsDark={setIsDark}
          colorScheme={colorScheme} setColorScheme={setColorScheme}
          onReset={onReset}
          themeColor={themeColor}
        />
      </PageSidebar>
    </div>
  );
}
