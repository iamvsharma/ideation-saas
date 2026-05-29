import * as React from "react";
import { useLoading, UseLoadingProps } from "@system/primitives";

// ==========================================
// 1. SKELETON (Non-blocking Placeholder)
// ==========================================

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The geometric shape. Defaults to "rect". */
  variant?: "text" | "rect" | "circle";
  /** Optional width override (e.g. "100%", 150). */
  width?: string | number;
  /** Optional height override (e.g. "1rem", 40). */
  height?: string | number;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ variant = "rect", width, height, className = "", style, ...props }, ref) => {
    const variantClasses = {
      text: "h-3 w-4/5 rounded-[var(--sys-sem-radius-control-sm)]",
      rect: "rounded-[var(--sys-sem-radius-control)]",
      circle: "rounded-[var(--sys-sem-radius-full)]",
    };

    const customStyle: React.CSSProperties = {
      width: typeof width === "number" ? `${width}px` : width,
      height: typeof height === "number" ? `${height}px` : height,
      ...style,
    };

    return (
      <div
        ref={ref}
        className={`animate-pulse bg-[var(--sys-sem-color-bg-tertiary)] ${variantClasses[variant]} ${className}`}
        style={customStyle}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Loading placeholder"
        {...props}
      />
    );
  }
);
Skeleton.displayName = "Skeleton";

// ==========================================
// 2. SPINNER (Inline / Overlays indicator)
// ==========================================

export interface SpinnerProps extends React.SVGProps<SVGSVGElement> {
  /** Visual scale size. Defaults to "medium". */
  size?: "small" | "medium" | "large" | "xl";
  /** Visual variant style. Defaults to "primary". */
  variant?: "primary" | "current" | "white";
}

export const Spinner = React.forwardRef<SVGSVGElement, SpinnerProps>(
  ({ size = "medium", variant = "primary", className = "", ...props }, ref) => {
    const sizeClasses = {
      small: "h-4 w-4 stroke-2",
      medium: "h-6 w-6 stroke-2",
      large: "h-8 w-8 stroke-2",
      xl: "h-12 w-12 stroke-[2.5]",
    };

    const variantClasses = {
      primary: "text-[var(--sys-sem-color-brand-primary)]",
      current: "text-current",
      white: "text-[var(--sys-sem-color-text-inverse)]",
    };

    return (
      <svg
        ref={ref}
        className={`animate-spin ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
        fill="none"
        viewBox="0 0 24 24"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Loading"
        {...props}
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    );
  }
);
Spinner.displayName = "Spinner";

// ==========================================
// 3. DEFERRED LOADER (Transition wrapper)
// ==========================================

export interface DeferredLoaderProps extends UseLoadingProps {
  /** The final content to render when isLoading is false. */
  children: React.ReactNode;
  /** The placeholder element (e.g. Skeleton) to show when isLoading is true. */
  fallback: React.ReactNode;
}

export function DeferredLoader({
  isLoading,
  delay = 200,
  minDuration = 500,
  children,
  fallback,
}: DeferredLoaderProps) {
  const { shouldRender, containerProps } = useLoading({
    isLoading,
    delay,
    minDuration,
  });

  if (shouldRender) {
    return (
      <div {...containerProps} className={`${containerProps.className} w-full`}>
        {fallback}
      </div>
    );
  }

  return <>{children}</>;
}

// ==========================================
// 4. BLOCKING OVERLAY (Transactional block)
// ==========================================

export interface BlockingOverlayProps extends UseLoadingProps {
  /** Visual indicator state toggle. */
  active: boolean;
  /** Message displayed beneath spinner. Defaults to "Loading...". */
  message?: string;
  /** The content overlay container surrounds. */
  children?: React.ReactNode;
}

export function BlockingOverlay({
  active,
  message = "Loading...",
  delay = 200,
  minDuration = 500,
  children,
}: BlockingOverlayProps) {
  const { shouldRender, containerProps } = useLoading({
    isLoading: active,
    delay,
    minDuration,
  });

  return (
    <div className="relative w-full h-full">
      {children}
      {shouldRender && (
        <div
          {...containerProps}
          className={`absolute inset-0 z-50 flex flex-col items-center justify-center bg-[color-mix(in_srgb,var(--sys-sem-color-bg-primary)_75%,transparent)] backdrop-blur-[1px] transition-opacity duration-150 ${containerProps.className}`}
          role="dialog"
          aria-modal="true"
          aria-label={message}
        >
          <div className="flex flex-col items-center gap-3 p-5 bg-[var(--sys-sem-color-bg-primary)] rounded-[var(--sys-sem-radius-control)] shadow-[var(--sys-sem-shadow-card)] border border-[var(--sys-sem-color-border-primary)]">
            <Spinner size="large" />
            <p className="text-xs font-semibold text-[var(--sys-sem-color-text-muted)] font-mono tracking-wider">
              {message}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
