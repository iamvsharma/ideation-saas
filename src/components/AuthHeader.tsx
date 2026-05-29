import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function AuthHeader() {
  const navLinks = [
    { href: "/#features", label: "Features" },
    { href: "/#pricing", label: "Pricing" },
  ];

  return (
    <header 
      aria-label="Platform Utilities" 
      className="absolute top-6 right-6 md:top-8 md:right-8 z-50 animate-in fade-in duration-500 flex items-center gap-1.5 md:gap-2.5 bg-background/70 dark:bg-card/40 backdrop-blur-2xl border border-border/50 p-1.5 rounded-xl shadow-lg shadow-black/5 dark:shadow-black/20 ring-1 ring-white/[0.05] select-none transition-all"
    >
      <nav className="hidden sm:flex items-center gap-0.5 px-2 border-r border-border/40" aria-label="Quick links">
        {navLinks.map((link) => (
          <Link 
            key={link.href}
            href={link.href} 
            className="text-xs font-medium text-muted-foreground hover:text-foreground px-2.5 py-1.5 rounded-lg transition-all duration-200 hover:bg-foreground/5"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      
      <div className="pl-0.5">
        <ThemeSwitcher />
      </div>
      
      <Button 
        variant="ghost" 
        size="sm" 
        asChild 
        className="text-muted-foreground hover:text-foreground h-8 px-3 rounded-lg text-xs font-medium border border-border/20 transition-all duration-200 hover:bg-foreground/5 active:scale-95 shadow-none"
      >
        <Link href="/">
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5 text-muted-foreground/70 group-hover:text-foreground transition-colors" aria-hidden="true" />
          <span>Site</span>
        </Link>
      </Button>
    </header>
  );
}
