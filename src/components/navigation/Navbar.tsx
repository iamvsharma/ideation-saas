import { Sparkle } from 'lucide-react';
import BaseNavbar from '@/components/navigation/BaseNavbar';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import AuthActions from '@/components/navigation/AuthActions';

/**
 * THE PRIMARY NAVIGATION BAR (IDEATOR)
 * 
 * This is the standard navbar used across the main platform.
 * It configures the 'Ideator' branding, main navigation links,
 * and standard auth/theme actions using the BaseNavbar engine.
 * 
 * @returns {JSX.Element} The rendered Ideator navbar.
 */
export default function Navbar() {
  const logo = {
    label: "Ideator",
    icon: (
      <div className="w-6 h-6 bg-primary rounded flex items-center justify-center shadow-sm">
        <Sparkle className="w-4 h-4 text-primary-foreground" fill="currentColor" />
      </div>
    ),
    href: "/"
  };

  const navItems = [
    { href: "/products", label: "Products" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/examples", label: "Examples" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blog", label: "Blog" }
  ];

  return (
    <BaseNavbar 
      logo={logo} 
      navItems={navItems} 
      themeSlot={<ThemeSwitcher />}
      authSlot={<AuthActions />}
    />
  );
}
