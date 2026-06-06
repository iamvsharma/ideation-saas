import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { Plus, Minus } from "lucide-react"

import { cn } from "@/lib/utils"

const Accordion = AccordionPrimitive.Root

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "group relative overflow-hidden transition-all duration-500 rounded-2xl mb-4 border data-[state=open]:bg-card/60 data-[state=open]:backdrop-blur-xl data-[state=open]:border-primary/50 data-[state=open]:shadow-[0_0_40px_rgba(94,106,210,0.15)] data-[state=open]:ring-1 data-[state=open]:ring-primary/20 data-[state=closed]:bg-card/20 data-[state=closed]:backdrop-blur-sm data-[state=closed]:border-border/50 hover:data-[state=closed]:border-primary/30 hover:data-[state=closed]:bg-card/40",
      className
    )}
    {...props}
  >
    {/* Active state inner glow (using absolute pseudo-element approach within children or here) */}
    <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none opacity-0 group-data-[state=open]:opacity-100 transition-opacity duration-500" />
    {props.children}
  </AccordionPrimitive.Item>
))
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex relative z-10">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between px-6 py-4 text-base font-semibold tracking-tight transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl data-[state=open]:text-primary data-[state=open]:drop-shadow-[0_0_8px_rgba(94,106,210,0.5)] data-[state=closed]:text-foreground/80 group-hover:data-[state=closed]:text-foreground",
        className
      )}
      {...props}
    >
      <span className="flex-1 text-left">{children}</span>
      <div className="flex-shrink-0 ml-4">
        <div className="w-6 h-6 flex items-center justify-center rounded-full border transition-all duration-500 ease-out group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground group-data-[state=open]:border-primary group-data-[state=open]:shadow-[0_0_20px_rgba(94,106,210,0.4)] group-data-[state=closed]:bg-foreground/[0.03] group-data-[state=closed]:text-foreground/50 group-data-[state=closed]:border-border group-hover:group-data-[state=closed]:border-primary/40 group-hover:group-data-[state=closed]:text-primary group-hover:group-data-[state=closed]:scale-110">
          <Plus className="w-3 h-3 transition-transform duration-500 group-data-[state=open]:hidden" />
          <Minus className="w-3 h-3 transition-transform duration-500 hidden group-data-[state=open]:block group-data-[state=open]:rotate-180" />
        </div>
      </div>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down relative z-10"
    {...props}
  >
    <div className={cn("px-6 pb-6 pt-0", className)}>
      <div className="text-foreground/60 leading-relaxed max-w-2xl font-medium border-l-2 border-primary/20 pl-4 py-1">
        {children}
      </div>
    </div>
  </AccordionPrimitive.Content>
))
AccordionContent.displayName = AccordionPrimitive.Content.displayName

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
