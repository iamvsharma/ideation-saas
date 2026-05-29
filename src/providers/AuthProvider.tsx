"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth/client";

/**
 * Basic profile information for an authenticated user.
 */
interface UserProfile {
  id: string;
  name?: string | null;
  email: string;
  image?: string | null;
}

/**
 * The shape of the global authentication context state.
 */
interface AuthContextType {
  /** The current user profile, or null if unauthenticated */
  user: UserProfile | null;
  /** Current authentication lifecycle state */
  status: 'loading' | 'authenticated' | 'unauthenticated';
  /** Function to manually trigger a session refresh */
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Global provider component that manages and distributes authentication state.
 * Wrap your root layout with this to enable session-aware features.
 * 
 * @param {Object} props - Component props.
 * @param {ReactNode} props.children - The child components to provide context to.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [status, setStatus] = useState<'loading' | 'authenticated' | 'unauthenticated'>('loading');

  // Re-verify session on specific route changes if stuck in loading
  useEffect(() => {
    if (status === 'loading') {
      fetchSession();
    }
  }, [pathname]);

  const fetchSession = async () => {
    try {
      const { data } = await authClient.getSession();
      const sessionUser = data?.user;

      if (sessionUser) {
        setUser({
          id: sessionUser.id,
          name: sessionUser.name,
          email: sessionUser.email,
          image: sessionUser.image
        });
        setStatus('authenticated');
      } else {
        setUser(null);
        setStatus('unauthenticated');
      }
    } catch (err) {
      console.error("Auth session check failed:", err);
      setUser(null);
      setStatus('unauthenticated');
    }
  };

  useEffect(() => {
    let isMounted = true;
    const SAFETY_TIMEOUT_MS = 5000; // 5s safety net

    const initializeAuth = async () => {
      // Start a safety timeout to prevent permanent skeleton hangs
      const timeoutId = setTimeout(() => {
        if (isMounted && status === 'loading') {
          console.warn("[Auth] Session fetch timed out, falling back to unauthenticated.");
          setStatus('unauthenticated');
        }
      }, SAFETY_TIMEOUT_MS);

      try {
        await fetchSession();
      } finally {
        clearTimeout(timeoutId);
      }
    };

    initializeAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, status, refresh: fetchSession }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Custom hook to access the current authentication context.
 * Throws an error if used outside of an AuthProvider.
 * 
 * @returns {AuthContextType} The current authentication state and controls.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
