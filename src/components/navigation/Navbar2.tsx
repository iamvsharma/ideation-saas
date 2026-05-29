'use client';

import { Zap } from 'lucide-react';
import BaseNavbar from '@/components/navigation/BaseNavbar';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import AuthActions from '@/components/navigation/AuthActions';

/**
 * THE SECONDARY NAVIGATION BAR (IDEASPARK)
 * 
 * A specialized variation of the navbar used for alternative landing pages.
 * Features a custom blue branding (Zap icon) and a larger default height (h-20).
 * 
 * @returns {JSX.Element} The rendered IdeaSpark navbar.
 */
export default function Navbar2() {
  const logo = {
    label: "IdeaSpark",
    icon: (
      <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
        <Zap className="w-6 h-6 fill-white" />
      </div>
    ),
    href: "/page2"
  };

  const navItems = [
    { href: "#", label: "Product" },
    { href: "#", label: "How it works" },
    { href: "#", label: "Examples" },
    { href: "#", label: "Pricing" },
    { href: "#", label: "Blog" },
  ];

  return (
    <BaseNavbar 
      logo={logo} 
      navItems={navItems} 
      className="h-20 bg-white/80 dark:bg-slate-950/80 border-gray-100 dark:border-slate-800" 
      themeSlot={<ThemeSwitcher />}
      authSlot={<AuthActions />}
    />
  );
}
