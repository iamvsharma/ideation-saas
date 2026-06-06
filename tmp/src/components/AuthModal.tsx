"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import AuthForm from "./AuthForm";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Premium overlay dialog containing isolated authentication sub-views for non-blocking onboarding workflows.
 */
export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Deep immersive backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/90 backdrop-blur-xl"
          />

          {/* Premium Glassmorphic Modal Shell */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative w-full max-w-md bg-background/95 backdrop-blur-3xl border border-primary/20 rounded-[2.5rem] p-8 shadow-[0_0_100px_rgba(94,106,210,0.2)] overflow-hidden"
          >
            {/* Prismatic decorative background lights */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-48 bg-[radial-gradient(ellipse_at_top,rgba(94,106,210,0.25),transparent_70%)] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-[radial-gradient(circle_at_bottom_right,rgba(94,106,210,0.08),transparent_60%)] pointer-events-none" />

            {/* Premium Subtle Inner Ring */}
            <div className="absolute inset-0 rounded-[2.5rem] border border-white/5 pointer-events-none" />

            {/* Elevated Close Control Button */}
            <button
              onClick={onClose}
              className="absolute right-6 top-6 w-9 h-9 rounded-full bg-foreground/5 hover:bg-foreground/10 flex items-center justify-center text-foreground/40 hover:text-foreground transition-all duration-200 z-20 group"
            >
              <X className="w-4 h-4 transition-transform group-hover:rotate-90 duration-300" />
            </button>

            <div className="relative z-10">
              <AuthForm type="login" onSuccessCallback={onClose} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
