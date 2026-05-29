import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { useDropdown, UseDropdownProps } from "@system/primitives";

export interface DropdownProps extends UseDropdownProps {
  children?: React.ReactNode;
}

export const Dropdown: React.FC<DropdownProps> = ({
  children,
  defaultOpen,
  open: controlledOpen,
  onOpenChange,
  items,
}) => {
  const { isOpen, setOpen } = useDropdown({
    defaultOpen,
    open: controlledOpen,
    onOpenChange,
    items,
  });

  return (
    <DropdownMenuPrimitive.Root open={isOpen} onOpenChange={setOpen}>
      {children}
    </DropdownMenuPrimitive.Root>
  );
};

export interface DropdownTriggerProps extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Trigger> {
  asChild?: boolean;
}

export const DropdownTrigger = React.forwardRef<HTMLButtonElement, DropdownTriggerProps>(
  ({ className = "", children, asChild = false, ...props }, ref) => {
    return (
      <DropdownMenuPrimitive.Trigger
        ref={ref}
        asChild={asChild}
        className={`outline-none cursor-pointer ${className}`}
        {...props}
      >
        {children}
      </DropdownMenuPrimitive.Trigger>
    );
  }
);
DropdownTrigger.displayName = "DropdownTrigger";

export interface DropdownContentProps extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content> {
  portalled?: boolean;
}

export const DropdownContent = React.forwardRef<HTMLDivElement, DropdownContentProps>(
  ({ className = "", children, portalled = true, sideOffset = 4, ...props }, ref) => {
    const content = (
      <DropdownMenuPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        className={`
          z-50 min-w-[8rem] overflow-hidden rounded-[var(--sys-cmp-dropdown-radius,var(--sys-sem-radius-control))] border border-[var(--sys-cmp-dropdown-border,var(--sys-sem-color-border-primary))] bg-[var(--sys-cmp-dropdown-bg,var(--sys-sem-color-bg-primary))] p-1 shadow-[var(--sys-cmp-dropdown-shadow,var(--sys-sem-shadow-flyout))] text-[var(--sys-sem-color-text-primary)] font-sans
          data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95
          data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95
          data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2
          ${className}
        `}
        {...props}
      >
        {children}
      </DropdownMenuPrimitive.Content>
    );

    if (portalled) {
      return <DropdownMenuPrimitive.Portal>{content}</DropdownMenuPrimitive.Portal>;
    }

    return content;
  }
);
DropdownContent.displayName = "DropdownContent";

export interface DropdownItemProps extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> {
  inset?: boolean;
}

export const DropdownItem = React.forwardRef<HTMLDivElement, DropdownItemProps>(
  ({ className = "", children, inset = false, ...props }, ref) => {
    return (
      <DropdownMenuPrimitive.Item
        ref={ref}
        className={`
          relative flex cursor-pointer select-none items-center rounded-[var(--sys-sem-radius-control-sm)] px-2.5 py-2 text-sm outline-none transition-colors
          focus:bg-[var(--sys-cmp-dropdown-item-hover-bg,var(--sys-sem-color-bg-secondary))] focus:text-[var(--sys-cmp-dropdown-item-hover-text,var(--sys-sem-color-text-primary))] data-[disabled]:pointer-events-none data-[disabled]:opacity-50
          ${inset ? "pl-8" : ""}
          ${className}
        `}
        {...props}
      >
        {children}
      </DropdownMenuPrimitive.Item>
    );
  }
);
DropdownItem.displayName = "DropdownItem";

export interface DropdownLabelProps extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> {
  inset?: boolean;
}

export const DropdownLabel = React.forwardRef<HTMLDivElement, DropdownLabelProps>(
  ({ className = "", inset = false, ...props }, ref) => {
    return (
      <DropdownMenuPrimitive.Label
        ref={ref}
        className={`px-2.5 py-1.5 text-xs font-semibold text-[var(--sys-sem-color-text-muted)] tracking-wider uppercase font-sans ${inset ? "pl-8" : ""} ${className}`}
        {...props}
      />
    );
  }
);
DropdownLabel.displayName = "DropdownLabel";

export const DropdownSeparator = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className = "", ...props }, ref) => {
  return (
    <DropdownMenuPrimitive.Separator
      ref={ref}
      className={`my-1 h-px bg-[var(--sys-cmp-dropdown-border,var(--sys-sem-color-border-primary))] ${className}`}
      {...props}
    />
  );
});
DropdownSeparator.displayName = "DropdownSeparator";
