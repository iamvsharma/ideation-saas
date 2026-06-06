import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-[5px] border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80 shadow-sm",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80 shadow-sm",
        outline: "text-foreground",
        success:
          "border-transparent bg-green-500/15 text-green-600 dark:text-green-400 hover:bg-green-500/25",
        warning:
          "border-transparent bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25",
        info:
          "border-transparent bg-blue-500/15 text-blue-600 dark:text-blue-400 hover:bg-blue-500/25",
        premium:
          "border-transparent bg-gradient-to-r from-primary to-indigo-500 text-primary-foreground shadow-[0_0_15px_rgba(94,106,210,0.3)] hover:opacity-90",
        ghost:
          "border-transparent bg-transparent hover:bg-muted text-muted-foreground hover:text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  icon?: React.ReactNode;
  iconPlacement?: "left" | "right";
  iconSize?: "xs" | "sm" | "md" | "lg" | "xl";
  customColor?: string;
  customBgColor?: string;
}

const iconSizeClasses = {
  xs: "[&>svg]:w-2.5 [&>svg]:h-2.5",
  sm: "[&>svg]:w-3 [&>svg]:h-3",
  md: "[&>svg]:w-4 [&>svg]:h-4",
  lg: "[&>svg]:w-5 [&>svg]:h-5",
  xl: "[&>svg]:w-6 [&>svg]:h-6",
};

function Badge({ 
  className, 
  variant, 
  icon, 
  iconPlacement = "left", 
  iconSize = "sm", 
  customColor,
  customBgColor,
  style,
  children, 
  ...props 
}: BadgeProps) {
  
  const customStyles = {
    ...(customColor ? { color: customColor, borderColor: customColor } : {}),
    ...(customBgColor ? { backgroundColor: customBgColor } : {}),
    ...(customColor && !customBgColor ? { backgroundColor: `${customColor}15` } : {}),
    ...style,
  };

  return (
    <div 
      className={cn(badgeVariants({ variant }), className)} 
      style={customStyles}
      {...props}
    >
      {icon && iconPlacement === "left" && (
        <span className={cn("flex items-center justify-center", iconSizeClasses[iconSize])}>{icon}</span>
      )}
      {children}
      {icon && iconPlacement === "right" && (
        <span className={cn("flex items-center justify-center", iconSizeClasses[iconSize])}>{icon}</span>
      )}
    </div>
  )
}

export { Badge, badgeVariants }
