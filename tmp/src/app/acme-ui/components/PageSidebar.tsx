'use client';

import React from 'react';
import {
  Palette, Check, Github, MessageSquare, Sparkles, ArrowRight, ExternalLink
} from 'lucide-react';

// ─── Token Maps ───────────────────────────────────────────────────────────────

const COLOR_TEXT_MAP: Record<string, string> = {
  indigo: 'text-indigo-600 dark:text-indigo-400',
  emerald: 'text-emerald-600 dark:text-emerald-400',
  amber: 'text-amber-500 dark:text-amber-400',
  rose: 'text-rose-600 dark:text-rose-400',
  violet: 'text-violet-600 dark:text-violet-400',
  teal: 'text-teal-600 dark:text-teal-400',
};

const COLOR_BG_MAP: Record<string, string> = {
  indigo: 'bg-indigo-600 hover:bg-indigo-700',
  emerald: 'bg-emerald-600 hover:bg-emerald-700',
  amber: 'bg-amber-500 hover:bg-amber-600',
  rose: 'bg-rose-600 hover:bg-rose-700',
  violet: 'bg-violet-600 hover:bg-violet-700',
  teal: 'bg-teal-600 hover:bg-teal-700',
};

const COLOR_HOVER_BORDER_MAP: Record<string, string> = {
  indigo: 'hover:border-indigo-400 dark:hover:border-indigo-700',
  emerald: 'hover:border-emerald-400 dark:hover:border-emerald-700',
  amber: 'hover:border-amber-400 dark:hover:border-amber-700',
  rose: 'hover:border-rose-400 dark:hover:border-rose-700',
  violet: 'hover:border-violet-400 dark:hover:border-violet-700',
  teal: 'hover:border-teal-400 dark:hover:border-teal-700',
};

const COLOR_TINT_MAP: Record<string, string> = {
  indigo: 'border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/60 dark:bg-indigo-950/20',
  emerald: 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20',
  amber: 'border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/20',
  rose: 'border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/20',
  violet: 'border-violet-200 dark:border-violet-900/60 bg-violet-50/60 dark:bg-violet-950/20',
  teal: 'border-teal-200 dark:border-teal-900/60 bg-teal-50/60 dark:bg-teal-950/20',
};

const COLOR_DOT_MAP: Record<string, string> = {
  indigo: 'bg-indigo-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-400',
  rose: 'bg-rose-500',
  violet: 'bg-violet-500',
  teal: 'bg-teal-500',
};

// ─── Types ────────────────────────────────────────────────────────────────────

export type ThemeColor = 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'teal';

export interface TocItem {
  href: string;
  label: string;
  /** 1 = top-level (with dot indicator), 2 = indented child */
  level?: 1 | 2;
}

export interface SidebarCard {
  title: string;
  description: string;
  action: {
    label: string;
    href: string;
    icon?: React.ReactNode;
    variant?: 'outline' | 'solid';
    external?: boolean;
  };
  /** Optional tint using the current theme color */
  tinted?: boolean;
}

export interface SidebarLinkPair {
  left: { href: string; label: string; icon?: React.ReactNode; external?: boolean };
  right: { href: string; label: string; icon?: React.ReactNode; external?: boolean };
}

export interface PageSidebarProps {
  /** Active theme color — drives accent color picker & tints */
  themeColor?: ThemeColor;
  /** Called when user picks a new accent color */
  onThemeColorChange?: (color: ThemeColor) => void;
  /** Show/hide the accent color picker block */
  showColorPicker?: boolean;

  /** "On this page" table of contents */
  toc?: TocItem[];

  /** Cards shown below the TOC */
  cards?: SidebarCard[];

  /** Optional pair of equal-width links (e.g. GitHub + Discord) */
  linkPair?: SidebarLinkPair;

  /** Completely custom content injected at the bottom */
  children?: React.ReactNode;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ColorPicker({
  themeColor,
  onThemeColorChange,
}: {
  themeColor: ThemeColor;
  onThemeColorChange: (c: ThemeColor) => void;
}) {
  const COLORS = [
    { key: 'indigo', bg: 'bg-indigo-600', name: 'Indigo' },
    { key: 'emerald', bg: 'bg-emerald-600', name: 'Emerald' },
    { key: 'amber', bg: 'bg-amber-500', name: 'Amber' },
    { key: 'rose', bg: 'bg-rose-600', name: 'Rose' },
    { key: 'violet', bg: 'bg-violet-600', name: 'Violet' },
    { key: 'teal', bg: 'bg-teal-600', name: 'Teal' },
  ] as const;

  return (
    <div className="p-4 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/60 space-y-3 shadow-xs">
      <div className="flex items-center justify-between">
        <h5 className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
          <Palette className="w-3.5 h-3.5" />
          <span>Accent Color</span>
        </h5>
        <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-md ${COLOR_TEXT_MAP[themeColor]} bg-zinc-100 dark:bg-zinc-800`}>
          {themeColor}
        </span>
      </div>
      <div className="flex items-center justify-between gap-1.5">
        {COLORS.map(c => (
          <button
            key={c.key}
            onClick={() => onThemeColorChange(c.key)}
            className={`w-7 h-7 rounded-full ${c.bg} flex items-center justify-center text-white transition-all shadow-xs ${
              themeColor === c.key
                ? 'ring-2 ring-zinc-400 dark:ring-zinc-600 ring-offset-2 dark:ring-offset-zinc-900 scale-110'
                : 'opacity-70 hover:opacity-100 hover:scale-105'
            }`}
            title={`Switch to ${c.name}`}
            aria-label={`Select ${c.name} accent`}
          >
            {themeColor === c.key && <Check className="w-3.5 h-3.5 stroke-[3]" />}
          </button>
        ))}
      </div>
    </div>
  );
}

function TableOfContents({ items, themeColor }: { items: TocItem[]; themeColor: ThemeColor }) {
  return (
    <div className="space-y-3">
      <h4 className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
        On this page
      </h4>
      <ul className="space-y-2 text-[10px] font-semibold text-zinc-500 dark:text-zinc-400">
        {items.map((item) => (
          <li key={item.href}>
            {item.level === 1 ? (
              <a
                href={item.href}
                className="hover:text-zinc-800 dark:hover:text-zinc-200 flex items-center gap-1.5 transition-colors"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${COLOR_DOT_MAP[themeColor]} animate-pulse shrink-0`} />
                <span className="font-bold">{item.label}</span>
              </a>
            ) : (
              <a
                href={item.href}
                className="hover:text-zinc-800 dark:hover:text-zinc-200 pl-3.5 block font-bold transition-colors"
              >
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SidebarCardBlock({ card, themeColor }: { card: SidebarCard; themeColor: ThemeColor }) {
  const isOutline = card.action.variant !== 'solid';
  const isTinted = card.tinted;

  return (
    <div
      className={`p-4 border rounded-xl space-y-3 shadow-xs transition-all duration-300 ${
        isTinted
          ? COLOR_TINT_MAP[themeColor]
          : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60'
      }`}
    >
      <h5 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{card.title}</h5>
      <p className="text-[10px] text-zinc-400 leading-relaxed font-medium">{card.description}</p>
      <a
        href={card.action.href}
        target={card.action.external ? '_blank' : undefined}
        rel={card.action.external ? 'noreferrer' : undefined}
        className={`w-full py-1.5 text-[10px] font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
          isOutline
            ? `border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/55 text-zinc-700 dark:text-zinc-300 ${COLOR_HOVER_BORDER_MAP[themeColor]}`
            : `${COLOR_BG_MAP[themeColor]} text-white shadow-md hover:brightness-105 active:brightness-95`
        }`}
      >
        {card.action.icon}
        <span>{card.action.label}</span>
        {card.action.external && !card.action.icon && <ExternalLink className="w-3 h-3" />}
        {!isOutline && !card.action.icon && <ArrowRight className="w-3 h-3" />}
      </a>
    </div>
  );
}

function SidebarLinkPairBlock({
  linkPair,
  themeColor,
}: {
  linkPair: SidebarLinkPair;
  themeColor: ThemeColor;
}) {
  const renderLink = (link: SidebarLinkPair['left'] | SidebarLinkPair['right']) => (
    <a
      href={link.href}
      target={link.external ? '_blank' : undefined}
      rel={link.external ? 'noreferrer' : undefined}
      className={`py-1.5 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/55 text-[10px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all text-zinc-700 dark:text-zinc-300 ${COLOR_HOVER_BORDER_MAP[themeColor]}`}
    >
      {link.icon}
      <span>{link.label}</span>
    </a>
  );

  return (
    <div className="grid grid-cols-2 gap-2">
      {renderLink(linkPair.left)}
      {renderLink(linkPair.right)}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function PageSidebar({
  themeColor = 'indigo',
  onThemeColorChange,
  showColorPicker = true,
  toc,
  cards = [],
  linkPair,
  children,
}: PageSidebarProps) {
  return (
    <aside className="w-72 hidden lg:block shrink-0 border-l border-zinc-200 dark:border-zinc-800 select-none">
      <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto pl-5 pr-[5px] py-8 space-y-6">

        {/* Accent Color Picker */}
        {showColorPicker && onThemeColorChange && (
          <ColorPicker themeColor={themeColor} onThemeColorChange={onThemeColorChange} />
        )}

        {/* Table of Contents */}
        {toc && toc.length > 0 && (
          <TableOfContents items={toc} themeColor={themeColor} />
        )}

        {/* Cards */}
        {cards.map((card, i) => (
          <SidebarCardBlock key={i} card={card} themeColor={themeColor} />
        ))}

        {/* Link Pair (e.g. GitHub + Discord) */}
        {linkPair && (
          <div className="p-4 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 rounded-xl space-y-3 shadow-xs">
            <h5 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Need help?</h5>
            <p className="text-[10px] text-zinc-400 leading-relaxed font-medium">
              Join our community or open an issue on GitHub.
            </p>
            <SidebarLinkPairBlock linkPair={linkPair} themeColor={themeColor} />
          </div>
        )}

        {/* Custom slot for page-specific content */}
        {children}
      </div>
    </aside>
  );
}
