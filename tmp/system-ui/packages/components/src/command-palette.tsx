import * as React from "react";
import { Dialog, DialogContent } from "./dialog";

export interface CommandPaletteItem {
  id: string;
  title: string;
  description?: string;
  category?: string;
  shortcut?: string;
  action: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CommandPaletteItem[];
  placeholder?: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  items,
  placeholder = "Type a command or search...",
}) => {
  const [search, setSearch] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const listContainerRef = React.useRef<HTMLDivElement>(null);

  // Reset search and active index when opening/closing
  React.useEffect(() => {
    if (open) {
      setSearch("");
      setActiveIndex(0);
    }
  }, [open]);

  // Filter items based on search query
  const filteredItems = React.useMemo(() => {
    const query = search.toLowerCase().trim();
    if (!query) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query) ||
        item.category?.toLowerCase().includes(query)
    );
  }, [items, search]);

  // Reset active index when filter changes to avoid out-of-bounds
  React.useEffect(() => {
    setActiveIndex(0);
  }, [filteredItems]);

  // Group filtered items by category for rendering
  const groupedItems = React.useMemo(() => {
    const groups: { [key: string]: CommandPaletteItem[] } = {};
    filteredItems.forEach((item) => {
      const category = item.category || "General";
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(item);
    });
    return groups;
  }, [filteredItems]);

  // Handle keydown actions for list navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (filteredItems.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const selectedItem = filteredItems[activeIndex];
      if (selectedItem) {
        selectedItem.action();
        onOpenChange(false);
      }
    }
  };

  // Auto-scroll active item into view
  React.useEffect(() => {
    if (listContainerRef.current) {
      const activeElement = listContainerRef.current.querySelector(
        "[data-active='true']"
      ) as HTMLElement;
      if (activeElement) {
        activeElement.scrollIntoView({
          block: "nearest",
        });
      }
    }
  }, [activeIndex]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl overflow-hidden p-0 border border-[var(--sys-cmp-dialog-content-border,var(--sys-sem-color-border-primary))] bg-[var(--sys-cmp-dialog-content-bg,var(--sys-sem-color-bg-primary))] backdrop-blur-md shadow-[var(--sys-cmp-dialog-content-shadow,var(--sys-sem-shadow-flyout))]">
        <div onKeyDown={handleKeyDown} className="flex flex-col">
          {/* Search Header */}
          <div className="flex items-center border-b border-[var(--sys-cmp-dialog-content-border,var(--sys-sem-color-border-primary))] px-4 py-3.5">
            <svg
              className="h-5 w-5 text-[var(--sys-sem-color-text-muted)] mr-3 shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              className="w-full bg-transparent text-sm text-[var(--sys-sem-color-text-primary)] outline-none placeholder-[var(--sys-sem-color-text-muted)] font-sans"
              placeholder={placeholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>

          {/* List Container */}
          <div
            ref={listContainerRef}
            className="max-h-[330px] overflow-y-auto p-2 space-y-3 scroll-py-2"
          >
            {filteredItems.length === 0 ? (
              <div className="py-8 text-center text-sm text-[var(--sys-sem-color-text-muted)] font-sans">
                No commands found.
              </div>
            ) : (
              Object.entries(groupedItems).map(([category, itemsInGroup]) => (
                <div key={category} className="space-y-1">
                  <div className="px-3 py-1 text-[10px] font-semibold text-[var(--sys-sem-color-text-muted)] tracking-wider uppercase font-sans">
                    {category}
                  </div>
                  <div className="space-y-0.5">
                    {itemsInGroup.map((item) => {
                      // Determine global index in filteredItems array
                      const globalIndex = filteredItems.findIndex((fi) => fi.id === item.id);
                      const isActive = globalIndex === activeIndex;

                      return (
                        <div
                          key={item.id}
                          onClick={() => {
                            item.action();
                            onOpenChange(false);
                          }}
                          data-active={isActive}
                          className={`
                            group flex items-center justify-between px-3 py-2.5 rounded-[var(--sys-sem-radius-control)] cursor-pointer transition-all duration-150 select-none
                            ${
                              isActive
                                ? "bg-[var(--sys-sem-color-bg-secondary)] border-l-2 border-[var(--sys-sem-color-text-primary)] pl-2.5"
                                : "hover:bg-[var(--sys-sem-color-bg-secondary)] border-l-2 border-transparent"
                            }
                          `}
                        >
                          <div className="flex flex-col min-w-0 pr-4">
                            <span
                              className={`text-xs font-semibold font-sans transition-colors ${
                                isActive ? "text-[var(--sys-sem-color-text-primary)]" : "text-[var(--sys-sem-color-text-primary)] opacity-80"
                              }`}
                            >
                              {item.title}
                            </span>
                            {item.description && (
                              <span className="text-[11px] text-[var(--sys-sem-color-text-muted)] font-sans truncate">
                                {item.description}
                              </span>
                            )}
                          </div>
                          {item.shortcut && (
                            <div className="flex shrink-0 items-center gap-0.5">
                              {item.shortcut.split(" ").map((key, keyIdx) => (
                                <kbd
                                  key={keyIdx}
                                  className={`
                                    min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-[var(--sys-sem-radius-control-sm)] text-[10px] font-mono border transition-colors shadow-sm
                                    ${
                                      isActive
                                        ? "bg-[var(--sys-sem-color-bg-primary)] border-[var(--sys-sem-color-border-primary)] text-[var(--sys-sem-color-text-primary)]"
                                        : "bg-[var(--sys-sem-color-bg-secondary)] border-[var(--sys-sem-color-border-primary)] text-[var(--sys-sem-color-text-muted)]"
                                    }
                                  `}
                                >
                                  {key}
                                </kbd>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Keyboard Legends Footer */}
          <div className="flex items-center justify-between border-t border-[var(--sys-cmp-dialog-content-border,var(--sys-sem-color-border-primary))] bg-[color-mix(in_srgb,var(--sys-sem-color-bg-secondary)_50%,transparent)] px-4 py-2 text-[10px] text-[var(--sys-sem-color-text-muted)] font-sans select-none shrink-0">
            <div className="flex gap-4">
              <span className="flex items-center gap-1.5">
                <kbd className="px-1 bg-[var(--sys-sem-color-bg-primary)] border border-[var(--sys-sem-color-border-primary)] rounded-[var(--sys-sem-radius-control-sm)] font-mono shadow-sm">↑↓</kbd> Navigate
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="px-1 bg-[var(--sys-sem-color-bg-primary)] border border-[var(--sys-sem-color-border-primary)] rounded-[var(--sys-sem-radius-control-sm)] font-mono shadow-sm">↵</kbd> Select
              </span>
            </div>
            <span className="flex items-center gap-1.5">
              <kbd className="px-1 bg-[var(--sys-sem-color-bg-primary)] border border-[var(--sys-sem-color-border-primary)] rounded-[var(--sys-sem-radius-control-sm)] font-mono shadow-sm">esc</kbd> Dismiss
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
