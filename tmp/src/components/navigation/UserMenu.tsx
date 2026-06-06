"use client";

import React, { useState, useMemo, memo, useEffect, useRef, useCallback, forwardRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { User, LogOut, Loader2, AlertCircle, Settings, CreditCard, ChevronDown } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

/**
 * Global Constants & Routes
 */
const ROUTES = {
  HOME: "/",
  PROFILE: "/profile",
  SETTINGS: "/settings",
  BILLING: "/billing",
} as const;

const CONFIG = {
  RESET_TIMEOUT_MS: 3000,
  AVATAR_SIZE: 28,
  DROPDOWN_WIDTH: "w-60",
  HAPTIC_PATTERNS: {
    SUCCESS: [20],
    WARNING: [20, 50, 20],
    ERROR: [50, 100, 50],
  },
} as const;

const DEFAULT_LABELS = {
  AUTHENTICATED_AS: "Authenticated as",
  ACCOUNT: "Account",
  MY_PROFILE: "My Profile",
  SETTINGS: "Settings",
  BILLING: "Billing",
  SIGN_OUT: "Sign Out",
  CONFIRM: "Confirm?",
  PROCESSING: "Processing...",
};

const TRANSITIONS = {
  SPRING_SNAPPY: { type: "spring", stiffness: 400, damping: 30 },
  FADE: { opacity: 0, y: 8, scale: 0.95 },
  VISIBLE: { opacity: 1, y: 0, scale: 1 },
} as const;

/**
 * Configuration for the UserMenu component.
 */
interface UserMenuProps {
  user?: {
    id: string;
    name?: string | null;
    email: string;
    image?: string | null;
  };
  isLoading?: boolean;
  labels?: Partial<typeof DEFAULT_LABELS>;
  onTrackEvent?: (event: string, metadata?: Record<string, any>) => void;
  onSignOutCompleted?: () => void;
}

/**
 * A production-grade hybrid user menu with elite enhancements.
 */
const UserMenuContent = memo(({ user, isLoading, labels, onTrackEvent, onSignOutCompleted }: UserMenuProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  
  const [isOpen, setIsOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const resolvedLabels = useMemo(() => ({ ...DEFAULT_LABELS, ...labels }), [labels]);

  const closeMenu = useCallback((restoreFocus = false) => {
    setIsOpen(false);
    setShowConfirm(false);
    itemRefs.current = [];
    if (restoreFocus) triggerRef.current?.focus();
  }, []);

  const triggerHaptic = useCallback((pattern: keyof typeof CONFIG.HAPTIC_PATTERNS = "SUCCESS") => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try { navigator.vibrate(CONFIG.HAPTIC_PATTERNS[pattern]); } catch (e) {}
    }
  }, []);

  useEffect(() => {
    const handleGlobalEvents = (event: KeyboardEvent | MouseEvent) => {
      if (event instanceof MouseEvent) {
        if (menuRef.current && !menuRef.current.contains(event.target as Node)) closeMenu();
      }
      
      if (event instanceof KeyboardEvent) {
        if (event.key === "j" && (event.metaKey || event.ctrlKey)) {
          event.preventDefault();
          setIsOpen(prev => !prev);
          if (!isOpen) setTimeout(() => triggerRef.current?.focus(), 0);
        }

        if (event.key === "Escape") closeMenu(true);
        
        if (isOpen && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
          event.preventDefault();
          const validRefs = itemRefs.current.filter(Boolean);
          const currentIndex = validRefs.findIndex(el => el === document.activeElement);
          let nextIndex = currentIndex + (event.key === "ArrowDown" ? 1 : -1);
          if (nextIndex < 0) nextIndex = validRefs.length - 1;
          if (nextIndex >= validRefs.length) nextIndex = 0;
          validRefs[nextIndex]?.focus();
        }
      }
    };

    document.addEventListener("mousedown", handleGlobalEvents, true);
    document.addEventListener("keydown", handleGlobalEvents);
    return () => {
      document.removeEventListener("mousedown", handleGlobalEvents, true);
      document.removeEventListener("keydown", handleGlobalEvents);
    };
  }, [closeMenu, isOpen]);

  useEffect(() => {
    if (showConfirm) {
      const timer = setTimeout(() => setShowConfirm(false), CONFIG.RESET_TIMEOUT_MS);
      return () => clearTimeout(timer);
    }
  }, [showConfirm]);

  const displayName = useMemo(() => user?.name || user?.email?.split('@')[0] || user?.email || "", [user]);

  const handleSignOut = async (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    if (isSigningOut) return;
    if (!showConfirm) {
      setShowConfirm(true); triggerHaptic("WARNING");
      onTrackEvent?.("auth_signout_confirm_triggered");
      return;
    }
    setIsSigningOut(true); triggerHaptic("SUCCESS");
    onTrackEvent?.("auth_signout_started");
    try {
      await authClient.signOut();
      onSignOutCompleted?.();
      router.refresh(); 
      router.push(ROUTES.HOME);
    } catch (err) {
      triggerHaptic("ERROR"); setIsSigningOut(false); setShowConfirm(false);
    }
  };

  const handleItemNavigation = useCallback((label: string, path: string) => {
    onTrackEvent?.("nav_item_clicked", { label, path });
    router.push(path);
    closeMenu();
  }, [router, closeMenu, onTrackEvent]);

  if (isLoading || !user) return <UserMenuSkeleton />;

  return (
    <div className="flex items-center gap-3" ref={menuRef}>
      <div className="relative">
        <button 
          ref={triggerRef}
          onClick={() => { setIsOpen(!isOpen); if (!isOpen) onTrackEvent?.("user_menu_opened"); }}
          aria-expanded={isOpen}
          aria-haspopup="true"
          title={`User menu (Cmd + J)`}
          className={cn(
            "flex items-center gap-2.5 px-2 py-1.5 rounded-full border transition-all duration-300 select-none outline-none group",
            "bg-foreground/[0.03] border-border/60 text-foreground hover:bg-foreground/[0.06] hover:border-border",
            "focus-visible:ring-2 focus-visible:ring-primary/20",
            isOpen && "bg-foreground/[0.08] border-primary/30 ring-4 ring-primary/5"
          )}
        >
          <div className="w-7 h-7 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-border/40 group-hover:border-primary/20 transition-colors">
            {user.image ? (
              <Image src={user.image} alt={displayName} width={CONFIG.AVATAR_SIZE} height={CONFIG.AVATAR_SIZE} className="object-cover" priority sizes="28px" />
            ) : (
              <User className="w-4 h-4" />
            )}
          </div>
          <div className="flex flex-col items-start text-left hidden sm:flex pr-1">
            <span className="text-[11px] font-bold tracking-tight leading-none mb-0.5 max-w-[100px] truncate">{displayName}</span>
            <span className="text-[9px] text-muted-foreground font-medium leading-none opacity-60 uppercase tracking-tighter">{resolvedLabels.ACCOUNT}</span>
          </div>
          <ChevronDown className={cn("w-3.5 h-3.5 opacity-40 transition-transform duration-300", isOpen && "rotate-180")} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={TRANSITIONS.FADE} animate={TRANSITIONS.VISIBLE} exit={TRANSITIONS.FADE}
              transition={TRANSITIONS.SPRING_SNAPPY}
              className={cn("absolute right-0 mt-3 bg-background border border-border rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] z-[9999] overflow-hidden backdrop-blur-xl", CONFIG.DROPDOWN_WIDTH)}
            >
              <div className="p-4 bg-foreground/[0.02] border-b border-border/50">
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{resolvedLabels.AUTHENTICATED_AS}</p>
                <p className="text-xs font-bold truncate opacity-80">{user.email}</p>
              </div>
              <div className="p-2" role="menu">
                <MenuButton ref={el => { itemRefs.current[0] = el; }} icon={<User className="w-4 h-4" />} label={resolvedLabels.MY_PROFILE} isActive={pathname === ROUTES.PROFILE} onClick={() => handleItemNavigation(resolvedLabels.MY_PROFILE, ROUTES.PROFILE)} />
                <MenuButton ref={el => { itemRefs.current[1] = el; }} icon={<Settings className="w-4 h-4" />} label={resolvedLabels.SETTINGS} isActive={pathname === ROUTES.SETTINGS} onClick={() => handleItemNavigation(resolvedLabels.SETTINGS, ROUTES.SETTINGS)} />
                <MenuButton ref={el => { itemRefs.current[2] = el; }} icon={<CreditCard className="w-4 h-4" />} label={resolvedLabels.BILLING} isActive={pathname === ROUTES.BILLING} onClick={() => handleItemNavigation(resolvedLabels.BILLING, ROUTES.BILLING)} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        onClick={handleSignOut} disabled={isSigningOut}
        className={cn(
          "relative flex items-center gap-2 px-2.5 py-2.5 rounded-xl transition-all duration-300 group border border-transparent outline-none",
          showConfirm ? "bg-red-500 text-white w-auto px-4 shadow-xl shadow-red-500/30" : "text-muted-foreground hover:text-red-500 hover:bg-red-500/5",
          "active:scale-95"
        )}
      >
        <div className="shrink-0">
          {isSigningOut ? <Loader2 className="w-4 h-4 animate-spin" /> : showConfirm ? <AlertCircle className="w-4 h-4 animate-bounce" /> : <LogOut className="w-4 h-4" />}
        </div>
        <AnimatePresence mode="wait">
          {showConfirm && !isSigningOut && (
            <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: "auto" }} exit={{ opacity: 0, width: 0 }} aria-live="polite" className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap overflow-hidden">
              {resolvedLabels.CONFIRM}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
});

UserMenuContent.displayName = "UserMenuContent";

function UserMenuSkeleton() {
  return (
    <div className="flex items-center gap-3 animate-pulse" role="status" aria-label="Loading user menu">
      <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-full border border-border/50 bg-foreground/5">
        <div className="w-7 h-7 rounded-full bg-foreground/10" />
        <div className="flex flex-col gap-1 pr-2 hidden sm:flex">
          <div className="w-16 h-2 bg-foreground/10 rounded" />
          <div className="w-10 h-1.5 bg-foreground/10 rounded" />
        </div>
      </div>
      <div className="w-9 h-9 rounded-xl bg-foreground/5 border border-border/50" />
    </div>
  );
}

const MenuButton = memo(forwardRef<HTMLButtonElement, { icon: React.ReactNode; label: string; isActive?: boolean; onClick?: () => void }>(({ icon, label, isActive, onClick }, ref) => (
  <button
    ref={ref} role="menuitem" onClick={onClick}
    className={cn(
      "flex items-center gap-3 w-full px-3 py-3 rounded-xl text-[11px] font-bold transition-all group outline-none",
      isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-foreground/5 focus-visible:bg-foreground/5"
    )}
  >
    <div className={cn("shrink-0 transition-opacity", isActive ? "opacity-100" : "opacity-40 group-hover:opacity-100")}>{icon}</div>
    <span>{label}</span>
  </button>
)));

MenuButton.displayName = "MenuButton";

class UserMenuErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: any, errorInfo: any) { console.error("[UserMenuErrorBoundary]", error, errorInfo); }
  render() {
    if (this.state.hasError) return <div className="p-2 text-red-500" role="alert"><AlertCircle className="w-4 h-4" /></div>;
    return this.props.children;
  }
}

export default memo(function UserMenu(props: UserMenuProps) {
  return <UserMenuErrorBoundary><UserMenuContent {...props} /></UserMenuErrorBoundary>;
});
