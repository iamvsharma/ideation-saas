"use client";

import React, { memo, Component, ErrorInfo, ReactNode, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/providers/AuthProvider';
import LinkButton from '@/components/navigation/LinkButton';
import NavLink from '@/components/navigation/NavLink';
import { cn } from '@/lib/utils';
import { trackTelemetryEvent } from '@/lib/telemetry';
import { ANIMATION_VARIANTS } from '@/config/animations';

/**
 * Standardized Telemetry Constants
 */
const TELEMETRY_ORIGIN = "navbar_auth_actions";

/**
 * High-Performance Dynamic Imports
 */
const UserMenu = dynamic(() => import('@/components/navigation/UserMenu'), {
  loading: () => <AuthActionsSkeleton />,
  ssr: false, 
});

/**
 * Predictive Loading Trigger
 * Pre-fetches the UserMenu chunk when a user expresses intent to sign in.
 */
const preloadUserMenu = () => import('@/components/navigation/UserMenu');

/**
 * Design System Constants
 */
const ROUTES = {
  LOGIN: "/login",
  SIGNUP: "/signup",
} as const;

/**
 * Production-Grade Local Error Boundary.
 */
class AuthActionsErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Detailed logging for Staff-level observability
    console.error(`[ErrorBoundary:${TELEMETRY_ORIGIN}]`, error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center gap-4 text-sm font-medium">
          <NavLink href={ROUTES.LOGIN}>Login</NavLink>
          <LinkButton href={ROUTES.SIGNUP}>Sign Up</LinkButton>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * Premium Glassmorphic Skeleton.
 */
const AuthActionsSkeleton = memo(() => (
  <div 
    role="status"
    className={cn(
      "flex items-center gap-3 px-3 py-2 rounded-full overflow-hidden relative",
      "border border-border bg-foreground/[0.03] backdrop-blur-md"
    )}
  >
    <div className="absolute inset-0 -translate-x-full animate-[shimmer_2.5s_infinite] bg-gradient-to-r from-transparent via-foreground/[0.05] to-transparent" />
    <div className="w-6 h-6 rounded-full bg-foreground/10 shrink-0" />
    <div className="hidden sm:flex flex-col gap-1.5 w-20">
      <div className="w-full h-2 bg-foreground/10 rounded-full" />
      <div className="w-2/3 h-1.5 bg-foreground/5 rounded-full" />
    </div>
    <span className="sr-only">Checking authentication status...</span>
  </div>
));

AuthActionsSkeleton.displayName = "AuthActionsSkeleton";

/**
 * Main logical content for AuthActions.
 */
const AuthActionsContent = memo(() => {
  const { user, status, refresh } = useAuth();

  const handleSignOut = useCallback(async () => {
    if (user?.id) {
      trackTelemetryEvent("user_signed_out", { 
        user_id: user.id,
        method: TELEMETRY_ORIGIN
      });
    }
    await refresh();
  }, [user?.id, refresh]);

  return (
    <div className="flex items-center min-h-[40px]">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'loading' ? (
          <motion.div 
            key="loading" 
            layout="position"
            {...ANIMATION_VARIANTS.FADE}
          >
            <AuthActionsSkeleton />
          </motion.div>
        ) : status === 'authenticated' && user ? (
          <motion.div 
            key="authenticated" 
            layout="position"
            {...ANIMATION_VARIANTS.SPRING_POP}
          >
            <UserMenu 
              user={user} 
              onSignOutCompleted={handleSignOut} 
            />
          </motion.div>
        ) : (
          <motion.div
            key="unauthenticated"
            layout="position"
            {...ANIMATION_VARIANTS.SLIDE_IN}
            className="flex items-center gap-3 md:gap-5 flex-nowrap whitespace-nowrap"
          >
            <NavLink 
              href={ROUTES.LOGIN} 
              className="hidden sm:inline-flex text-muted-foreground hover:text-foreground transition-colors"
              onMouseEnter={preloadUserMenu}
            >
              Sign In
            </NavLink>
            <LinkButton 
              href={ROUTES.SIGNUP}
              variant="primary"
              className="font-semibold text-sm"
              size='sm'
            >
              Get Started
            </LinkButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

AuthActionsContent.displayName = "AuthActionsContent";

export default function AuthActions() {
  return (
    <AuthActionsErrorBoundary>
      <AuthActionsContent />
    </AuthActionsErrorBoundary>
  );
}
