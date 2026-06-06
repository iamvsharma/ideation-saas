import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

import { Loader2 } from "lucide-react"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[5px] text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-95",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground border border-primary/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_0_20px_rgba(94,106,210,0.2)] hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground border border-destructive/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_0_20px_rgba(239,68,68,0.2)] hover:bg-destructive/90",
        outline:
          "border border-border/50 bg-background/30 backdrop-blur-md shadow-sm hover:bg-card/80 hover:text-foreground hover:border-primary/50",
        secondary:
          "bg-secondary/60 backdrop-blur-md border border-white/5 text-secondary-foreground shadow-sm hover:bg-secondary/80 hover:border-white/10",
        ghost: "hover:bg-card/50 hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        premium:
          "bg-gradient-to-b from-primary to-indigo-600 text-primary-foreground border border-indigo-400/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_0_20px_rgba(94,106,210,0.4)] hover:opacity-95",
      },
      size: {
        default: "h-11 px-6 py-2",
        xs: "h-8 px-3 text-xs",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-10 text-base",
        icon: "h-11 w-11",
        "icon-xs": "h-8 w-8",
        "icon-sm": "h-9 w-9",
        "icon-lg": "h-14 w-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  customColor?: string
  customBgColor?: string
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, customColor, customBgColor, style, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    
    const customStyles = {
      ...style,
      ...(customColor ? { color: customColor } : {}),
      ...(customBgColor ? { backgroundColor: customBgColor, borderColor: customBgColor } : {}),
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        style={Object.keys(customStyles).length > 0 ? customStyles : undefined}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
