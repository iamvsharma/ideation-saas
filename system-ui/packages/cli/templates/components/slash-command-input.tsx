import * as React from "react";

export interface SlashCommand {
  id: string;
  title: string;
  description?: string;
  execute: (insertedText: string) => void;
}

export interface SlashCommandInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> {
  value: string;
  onChange: (value: string) => void;
  commands: SlashCommand[];
  placeholder?: string;
}

export const SlashCommandInput = React.forwardRef<HTMLInputElement, SlashCommandInputProps>(
  ({ value, onChange, commands, placeholder = "Type '/' for commands...", className = "", ...props }, ref) => {
    const internalRef = React.useRef<HTMLInputElement>(null);
    const resolvedRef = (ref || internalRef) as React.RefObject<HTMLInputElement>;

    const [menuOpen, setMenuOpen] = React.useState(false);
    const [searchQuery, setSearchQuery] = React.useState("");
    const [activeIndex, setActiveIndex] = React.useState(0);
    const [slashIndex, setSlashIndex] = React.useState(-1);

    const listRef = React.useRef<HTMLDivElement>(null);

    // Filter commands based on slash search query
    const filteredCommands = React.useMemo(() => {
      if (!menuOpen) return [];
      const query = searchQuery.toLowerCase();
      if (!query) return commands;
      return commands.filter(
        (cmd) =>
          cmd.title.toLowerCase().includes(query) ||
          cmd.description?.toLowerCase().includes(query)
      );
    }, [commands, menuOpen, searchQuery]);

    // Handle selection and replacement of command text
    const selectCommand = (command: SlashCommand) => {
      if (resolvedRef.current && slashIndex !== -1) {
        const input = resolvedRef.current;
        const currentCursor = input.selectionStart || 0;

        // Extract text before slash and after current cursor
        const textBefore = value.slice(0, slashIndex);
        const textAfter = value.slice(currentCursor);

        // Replace the "/search" segment with empty string or custom behavior
        const newValue = textBefore + textAfter;
        onChange(newValue);

        // Set cursor position back to where slash was
        setTimeout(() => {
          input.focus();
          input.setSelectionRange(slashIndex, slashIndex);
        }, 0);

        command.execute(newValue);
      }
      setMenuOpen(false);
    };

    // Parse input value changes to detect the slash trigger
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      onChange(val);

      const input = e.target;
      const cursor = input.selectionStart || 0;
      const textBeforeCursor = val.slice(0, cursor);

      // Match a slash followed by letters with no space at the end of the text before the cursor
      const match = textBeforeCursor.match(/\/(\w*)$/);

      if (match) {
        setMenuOpen(true);
        setSearchQuery(match[1] || "");
        setSlashIndex(textBeforeCursor.lastIndexOf("/"));
        setActiveIndex(0);
      } else {
        setMenuOpen(false);
      }
    };

    // Keyboard navigation inside the open autocomplete popup
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (!menuOpen || filteredCommands.length === 0) {
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const selected = filteredCommands[activeIndex];
        if (selected) {
          selectCommand(selected);
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
      }
    };

    // Scroll active item into view
    React.useEffect(() => {
      if (listRef.current) {
        const activeElement = listRef.current.querySelector("[data-active='true']") as HTMLElement;
        if (activeElement) {
          activeElement.scrollIntoView({
            block: "nearest",
          });
        }
      }
    }, [activeIndex]);

    // Handle clicks outside of the popover menu
    React.useEffect(() => {
      const handleOutsideClick = (e: MouseEvent) => {
        if (listRef.current && !listRef.current.contains(e.target as Node)) {
          setMenuOpen(false);
        }
      };

      if (menuOpen) {
        document.addEventListener("mousedown", handleOutsideClick);
      }
      return () => {
        document.removeEventListener("mousedown", handleOutsideClick);
      };
    }, [menuOpen]);

    return (
      <div className="relative w-full">
        <input
          ref={resolvedRef}
          type="text"
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`
            w-full px-4 py-2.5 rounded-[var(--sys-cmp-input-radius,var(--sys-sem-radius-control))] border border-[var(--sys-cmp-input-border-idle,var(--sys-sem-color-border-primary))] bg-[var(--sys-cmp-input-bg,var(--sys-sem-color-bg-primary))] text-sm text-[var(--sys-cmp-input-text,var(--sys-sem-color-text-primary))] font-sans shadow-sm outline-none transition-all
            focus:outline-none focus:ring-4 focus:ring-[color-mix(in_srgb,var(--sys-cmp-input-border-focus,var(--sys-sem-color-brand-primary))_20%,transparent)] focus:border-[var(--sys-cmp-input-border-focus,var(--sys-sem-color-brand-primary))]
            ${className}
          `}
          {...props}
        />

        {/* Floating Autocomplete Dropdown List */}
        {menuOpen && filteredCommands.length > 0 && (
          <div
            ref={listRef}
            className="absolute left-0 right-0 z-50 mt-1.5 max-h-[220px] overflow-y-auto rounded-[var(--sys-cmp-dropdown-radius,var(--sys-sem-radius-control))] border border-[var(--sys-cmp-dropdown-border,var(--sys-sem-color-border-primary))] bg-[var(--sys-cmp-dropdown-bg,var(--sys-sem-color-bg-primary))] backdrop-blur-md p-1.5 shadow-[var(--sys-cmp-dropdown-shadow,var(--sys-sem-shadow-flyout))] transition-all duration-200 animate-in fade-in zoom-in-95"
          >
            {filteredCommands.map((cmd, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={cmd.id}
                  onClick={() => selectCommand(cmd)}
                  data-active={isActive}
                  className={`
                    flex flex-col px-3 py-2 rounded-[var(--sys-sem-radius-control-sm)] cursor-pointer transition-colors duration-150 select-none
                    ${isActive ? "bg-[var(--sys-cmp-dropdown-item-hover-bg,var(--sys-sem-color-bg-secondary))] border-l-2 border-[var(--sys-sem-color-text-primary)] pl-2.5" : "hover:bg-[var(--sys-cmp-dropdown-item-hover-bg,var(--sys-sem-color-bg-secondary))] border-l-2 border-transparent"}
                  `}
                >
                  <span
                    className={`text-xs font-semibold font-sans transition-colors ${
                      isActive ? "text-[var(--sys-sem-color-text-primary)]" : "text-[var(--sys-sem-color-text-primary)] opacity-80"
                    }`}
                  >
                    {cmd.title}
                  </span>
                  {cmd.description && (
                    <span className="text-[10px] text-[var(--sys-sem-color-text-muted)] font-sans mt-0.5">
                      {cmd.description}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }
);

SlashCommandInput.displayName = "SlashCommandInput";
