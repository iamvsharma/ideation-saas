import React, { useState, useEffect, useRef } from "react";
import { X, Plus, ChevronDown, Check, AlertCircle, ExternalLink } from "lucide-react";
import { Tag, createTagSchema } from "../domain/tag.model";
import { ZodI18nAdapter } from "../utils/i18n-adapter";
import { generateSlug } from "../domain/taxonomy.validation";

export interface TagSelectorProps {
  tags: Tag[];
  selectedTags: Tag[];
  onSearch: (query: string) => void;
  onCreate: (name: string) => void;
  onSelect: (tag: Tag) => void;
  onRemove: (tagId: string) => void;
  loading?: boolean;
  maxLimit?: number;
  className?: string;
  translator?: (key: string, defaultMessage: string) => string;
}

/**
 * Enterprise-Grade, Accessibility-First (WAI-ARIA) Popover Tag Checklist.
 * Styled to perfectly match a premium dark-slate workspace aesthetic.
 */
export const TagSelector: React.FC<TagSelectorProps> = ({
  tags,
  selectedTags,
  onSearch,
  onCreate,
  onSelect,
  onRemove,
  loading = false,
  maxLimit = 6,
  className = "",
  translator
}) => {
  const [inputValue, setInputValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [validationError, setValidationError] = useState<string | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);

  // Trigger search on query state alterations
  useEffect(() => {
    onSearch(inputValue);
    setFocusedIndex(-1);
  }, [inputValue, onSearch]);

  // Click outside detection to collapse listbox
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sync scroll positioning of listbox container when arrow-keying
  useEffect(() => {
    if (focusedIndex >= 0 && listboxRef.current) {
      const activeElement = listboxRef.current.querySelector(`[id="tag-option-${focusedIndex}"]`) as HTMLElement;
      if (activeElement) {
        activeElement.scrollIntoView({ block: "nearest" });
      }
    }
  }, [focusedIndex]);

  // Filter available suggestions matching current query
  const suggestions = tags.filter(tag =>
    tag.name.toLowerCase().includes(inputValue.toLowerCase())
  );

  // Validate if custom dynamic addition option should be mounted
  const canCreate = 
    inputValue.trim() !== "" && 
    !tags.some(t => t.name.toLowerCase() === inputValue.trim().toLowerCase()) &&
    selectedTags.length < maxLimit;

  // Text Highlighting Helper: highlights exact search substring matches
  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return <span>{text}</span>;
    const escapedQuery = query.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
    const regex = new RegExp(`(${escapedQuery})`, "gi");
    const parts = text.split(regex);

    return (
      <span>
        {parts.map((part, i) => 
          regex.test(part) ? (
            <mark key={i} className="bg-pink-500/20 text-pink-400 font-medium px-0.5 rounded-sm">
              {part}
            </mark>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
      </span>
    );
  };

  const handleToggleSelect = (tag: Tag) => {
    const isSelected = selectedTags.some(s => s.id === tag.id);
    if (isSelected) {
      onRemove(tag.id);
    } else {
      if (selectedTags.length >= maxLimit) {
        setValidationError("Optimal search engine indexing quota full");
        setTimeout(() => setValidationError(null), 3000);
        return;
      }
      onSelect(tag);
    }
  };

  const handleExecuteCreate = (tagName: string) => {
    const defaultTranslator = (key: string, fallback: string) => fallback;
    const activeTranslator = translator || defaultTranslator;

    // Validate inputs using ZodI18nAdapter with local translator
    const validationResult = ZodI18nAdapter.safeParseWithLocale(
      createTagSchema,
      { 
        name: tagName, 
        slug: generateSlug(tagName) || "temp-slug"
      },
      activeTranslator
    );

    if (!validationResult.success) {
      const fieldErrors = ZodI18nAdapter.formatFieldErrors(
        validationResult.error,
        activeTranslator
      );
      const errorMessage = fieldErrors.name?.[0] || fieldErrors.slug?.[0] || "Invalid tag name";
      setValidationError(errorMessage);
      setTimeout(() => setValidationError(null), 5000);
      return;
    }

    setValidationError(null);
    onCreate(tagName);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        setIsOpen(true);
        e.preventDefault();
      }
      return;
    }

    const totalItems = suggestions.length;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setFocusedIndex(prev => (prev + 1 >= totalItems ? 0 : prev + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setFocusedIndex(prev => (prev - 1 < 0 ? totalItems - 1 : prev - 1));
        break;
      case "Enter":
        e.preventDefault();
        if (focusedIndex >= 0 && focusedIndex < totalItems) {
          handleToggleSelect(suggestions[focusedIndex]);
        } else if (canCreate && inputValue.trim()) {
          handleExecuteCreate(inputValue.trim());
        }
        break;
      case "Escape":
        e.preventDefault();
        setIsOpen(false);
        setFocusedIndex(-1);
        break;
      case "Tab":
        setIsOpen(false);
        break;
      default:
        break;
    }
  };

  const isLimitReached = selectedTags.length >= maxLimit;

  return (
    <div ref={containerRef} className={`relative w-full flex flex-col gap-2 ${className}`}>
      {/* Trigger Input/Box */}
      <div 
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-zinc-950 border border-zinc-800 rounded-xl focus-within:border-zinc-700 transition-all cursor-pointer min-h-[46px]"
        onClick={() => {
          setIsOpen(prev => !prev);
          setTimeout(() => inputRef.current?.focus(), 50);
        }}
      >
        <div className="flex flex-wrap items-center gap-1.5 flex-1">
          {selectedTags.length === 0 ? (
            <span className="text-sm text-zinc-500 px-1 select-none">Search and select tags...</span>
          ) : (
            selectedTags.map(tag => (
              <span
                key={tag.id}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-zinc-300 bg-zinc-900 border border-zinc-800 rounded-full hover:border-zinc-700 transition-all group animate-fadeIn"
                onClick={(e) => e.stopPropagation()}
              >
                {tag.name}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(tag.id);
                  }}
                  className="p-0.5 ml-0.5 text-zinc-500 hover:text-zinc-200 rounded-full hover:bg-zinc-800 transition-colors"
                  aria-label={`Remove tag ${tag.name}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))
          )}
        </div>
        <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180" : ""}`} />
      </div>

      {/* Localized Validation Alert */}
      {validationError && (
        <div className="flex items-center gap-2 p-2 bg-red-950/40 border border-red-900/60 rounded-lg text-xs text-red-400 animate-slideDown">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {/* SEO quota indicator */}
      <div className="flex items-center justify-between text-xxs px-1 text-zinc-600 select-none">
        <span>SEO Indexing Optimization Indicator</span>
        <span>{selectedTags.length} / {maxLimit} tags</span>
      </div>

      {/* Custom popover dropdown */}
      {isOpen && (
        <div 
          role="listbox"
          id="tag-selector-listbox"
          className="absolute top-full left-0 z-50 w-full mt-2 bg-[#1e2025] border border-zinc-800/80 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.6)] overflow-hidden p-3 space-y-3 animate-scaleUp min-w-[280px]"
        >
          {/* Popover Search Bar */}
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={e => {
                setInputValue(e.target.value);
                setFocusedIndex(-1);
              }}
              placeholder="Search and select"
              className="w-full bg-[#131417] text-sm text-zinc-200 placeholder-zinc-650 rounded-xl px-3.5 py-2.5 outline-none border border-zinc-850/80 focus:border-zinc-800 transition-colors"
              onKeyDown={handleKeyDown}
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          {/* List of scrollable checkbox items */}
          <div 
            ref={listboxRef}
            className="max-h-60 overflow-y-auto pr-1 space-y-0.5"
          >
            {suggestions.length === 0 && !canCreate && (
              <div className="text-center py-6 text-xs text-zinc-500 select-none">
                No tags found
              </div>
            )}

            {suggestions.map((tag, idx) => {
              const isSelected = selectedTags.some(s => s.id === tag.id);
              const isFocused = idx === focusedIndex;
              
              return (
                <div
                  key={tag.id}
                  role="option"
                  id={`tag-option-${idx}`}
                  aria-selected={isSelected}
                  onMouseEnter={() => setFocusedIndex(idx)}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleSelect(tag);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl cursor-pointer transition-colors ${
                    isFocused ? "bg-zinc-850/40" : "hover:bg-zinc-850/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Circular Checklist Box */}
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                      isSelected 
                        ? "bg-[#ec4899] border-[#ec4899] text-white animate-scaleUp" 
                        : "border-zinc-700 bg-zinc-800/30 text-transparent"
                    }`}>
                      <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                    </div>
                    <span className="text-sm font-medium text-zinc-200">
                      {highlightMatch(tag.name, inputValue)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Separator & Footer Actions */}
          <div className="border-t border-zinc-800/80 pt-2 space-y-0.5">
            {canCreate && (
              <div 
                onClick={(e) => {
                  e.stopPropagation();
                  handleExecuteCreate(inputValue.trim());
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-zinc-850/40 cursor-pointer text-zinc-300 hover:text-white transition-colors"
              >
                <span className="text-sm font-medium">Create content tag</span>
                <Plus className="w-4 h-4 text-zinc-400" />
              </div>
            )}
            
            <div 
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-zinc-850/40 cursor-pointer text-zinc-300 hover:text-white transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                alert("Redirecting to tags management panel...");
              }}
            >
              <span className="text-sm font-medium">Manage content tags</span>
              <ExternalLink className="w-4 h-4 text-zinc-400" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

