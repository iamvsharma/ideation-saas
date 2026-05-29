/**
 * Design Tokens & Shared Component Styles for SaaSStarter Admin Portal.
 * Ensures consistent branding, layout spacing, shadow weights, and color accents.
 */
export const UI_TOKENS = {
  // 1. Layout tokens
  layout: {
    sidebarWidth: 'w-64',
    sidebarWidthCollapsed: 'w-20',
    headerHeight: 'h-16',
    pageContainer: 'p-6 md:p-8 space-y-8 max-w-[1600px] mx-auto',
    bg: 'bg-zinc-50/50',
  },

  // 2. Core Brand & Status Colors
  colors: {
    brand: {
      primary: 'purple-600',
      primaryHover: 'purple-700',
      accent: 'purple-50',
      text: 'purple-700',
    },
    status: {
      success: {
        bg: 'bg-emerald-50',
        text: 'text-emerald-600',
        border: 'border-emerald-100',
        icon: 'text-emerald-500',
      },
      warning: {
        bg: 'bg-amber-50',
        text: 'text-amber-600',
        border: 'border-amber-100',
        icon: 'text-amber-500',
      },
      danger: {
        bg: 'bg-rose-50',
        text: 'text-rose-600',
        border: 'border-rose-100',
        icon: 'text-rose-500',
      },
      info: {
        bg: 'bg-blue-50',
        text: 'text-blue-600',
        border: 'border-blue-100',
        icon: 'text-blue-500',
      },
    },
  },

  // 3. Component Classes
  components: {
    // Premium cards matching Apple-like flat shadows
    card: 'bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-zinc-300/80 transition-all duration-300',
    cardTitle: 'text-xs font-bold text-zinc-400 uppercase tracking-wider',
    cardMetric: 'text-3xl font-black text-zinc-900 tracking-tight',
    
    // Buttons
    buttonPrimary: 'px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl transition-all shadow-sm shadow-purple-500/10 hover:shadow-md active:scale-95 cursor-pointer',
    buttonOutline: 'px-4 py-2 bg-white border border-zinc-200 rounded-xl text-xs font-bold text-zinc-700 shadow-sm hover:border-zinc-300 hover:bg-zinc-50 active:scale-95 transition-all cursor-pointer',
    buttonGhost: 'p-2 rounded-xl text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 transition-all active:scale-95 cursor-pointer',
    
    // Form Inputs
    input: 'w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-zinc-300 focus:bg-white transition-all font-medium text-zinc-700 placeholder:text-zinc-400',
    select: 'bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1 text-xs font-bold text-zinc-650 cursor-pointer focus:outline-none focus:border-zinc-300',

    // Tables
    tableHeader: 'border-b border-zinc-100 text-[10px] font-bold text-zinc-400 uppercase tracking-wider py-2.5',
    tableRow: 'border-b border-zinc-50 hover:bg-zinc-50/30 transition-colors',
    tableCell: 'py-3 text-xs font-bold text-zinc-700',
  },
};
