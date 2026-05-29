# 🔌 Headless Command Engine Integration Guide

This guide provides a comprehensive walkthrough for consumer applications to integrate and consume the **Headless Command Engine Platform**. It details how to bootstrap the lifecycle plugin, inject custom application commands, subscribe to reactive state changes, and implement a premium Glassmorphic UI view with circular keyboard navigation.

---

## 🗺️ Headless Integration Architecture

```txt
  Consumer App View Layer (React/Next.js)
            │
            ├─► Hook: useCommandEngine()         ➔ Read-only state (isOpen, items, query)
            ├─► Hook: useCommandEngineActions()  ➔ Stable callback actions (navigate, selectItem)
            │
            ▼
  ┌──────────────────────────────────────────────────────────────────┐
  │  HEADLESS PLATFORM ENGINE (modules/editor-engine)                │
  │                                                                  │
  │  - Holds private reference to EditorInstance                     │
  │  - Caret detection observers listen for "/" and "+" triggers     │
  │  - Dynamic registry blends default & custom external commands    │
  └──────────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Step 1: Bootstrapping the Plugin & Injecting Commands

In the editor initialization setup, register the `createTriggerPlugin` lifecycle hook and inject custom commands immutably using the registry manager:

```ts
import { 
  initEditor, 
  createTriggerPlugin, 
  initCommandEngine, 
  getDefaultCommands 
} from "@/modules/editor-engine";

// 1. Define custom commands specific to your app (e.g. Taxonomy controls)
const customAppCommands = [
  {
    id: "insert-taxonomy-tag",
    label: "Taxonomy Tag",
    description: "Insert a dynamic classification tag block",
    icon: "TagIcon",
    category: "text" as const,
    triggers: ["/"] as ("/" | "+")[], // Trigger-specific scope
    action: (editor) => {
      // Direct ProseMirror block insertion transaction
      editor.chain().focus().insertContent("<span data-type='taxonomy-tag'>[New Tag]</span>").run();
    }
  }
];

// 2. Initialize the merged engine registry immutably
const commandEngine = initCommandEngine({
  commands: customAppCommands
});

// 3. Register the trigger observer inside your plugin list
const editor = initEditor({
  element: document.getElementById("editor-container")!,
  plugins: [
    createTriggerPlugin({
      triggers: ["/", "+"]
    })
  ]
});
```

---

## ⏳ Step 2: Headless Consumption (Hooks API)

Any React/Next.js client view can easily hook into state and dispatch actions. The hooks rely on `useSyncExternalStore` ensuring sub-millisecond keyboard responsiveness and **zero typing lag**:

```tsx
import React, { useEffect, useRef } from "react";
import { useCommandEngine, useCommandEngineActions } from "@/modules/editor-engine";

export function CommandDropdown() {
  // 1. Fetch read-only serializable state
  const { isOpen, items, query, position, activeIndex, trigger } = useCommandEngine();

  // 2. Fetch static address-bound callback actions
  const { navigate, selectItem, close } = useCommandEngineActions();
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 3. Close the panel if the user clicks outside the menu boundaries
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        close();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isOpen, close]);

  // 4. If the panel is closed or matches empty items, render nothing
  if (!isOpen || items.length === 0) return null;

  return (
    <div
      ref={dropdownRef}
      style={{
        position: "absolute",
        top: position ? `${position.y}px` : "100%",
        left: position ? `${position.x}px` : "0px",
        zIndex: 50
      }}
      className="w-72 overflow-hidden rounded-xl border border-white/10 bg-black/80 backdrop-blur-xl shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100 ease-out"
    >
      <div className="text-[10px] font-semibold text-zinc-500 uppercase px-2 py-1 select-none">
        {trigger === "/" ? "Format & Actions" : "Insert Block"}
      </div>

      <ul role="listbox" className="mt-1 space-y-0.5 max-h-80 overflow-y-auto">
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li
              key={item.id}
              role="option"
              aria-selected={isActive}
              onClick={() => selectItem(idx)}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all duration-100 ${
                isActive 
                  ? "bg-zinc-800 text-white shadow-inner scale-[0.99]" 
                  : "text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200"
              }`}
            >
              <div className={`p-1.5 rounded-md ${isActive ? "bg-zinc-700 text-white" : "bg-zinc-900 text-zinc-500"}`}>
                {/* Dynamically render your icon based on item.icon string */}
                <span className="text-xs font-mono font-bold select-none">{item.label[0]}</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-medium truncate">{item.label}</span>
                <span className="text-[10px] text-zinc-500 truncate mt-0.5">{item.description}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
```

---

## ⌨️ Step 3: Keyboard Handling Integration

To bind circular keyboard navigation (Up/Down arrow selectors, Esc key close, and Enter selection execute), wire a standard key listener inside your editor container component:

```tsx
import React from "react";
import { useCommandEngine, useCommandEngineActions } from "@/modules/editor-engine";

export function EditorWorkspace() {
  const { isOpen, activeIndex } = useCommandEngine();
  const { navigate, selectItem, close } = useCommandEngineActions();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        navigate("down");
        break;
      case "ArrowUp":
        e.preventDefault();
        navigate("up");
        break;
      case "Enter":
        e.preventDefault();
        selectItem(activeIndex);
        break;
      case "Escape":
        e.preventDefault();
        close();
        break;
      default:
        break;
    }
  };

  return (
    <div onKeyDown={handleKeyDown} className="relative w-full h-full">
      {/* Editor Canvas */}
      <div id="editor-container" className="prose prose-invert max-w-none min-h-[500px]" />
      
      {/* Headless Command Dropdown Overlay */}
      <CommandDropdown />
    </div>
  );
}
```

---

## 💎 Design and Performance Recommendations

1.  **Glassmorphism & Aesthetics**:
    Use dark modes with low alpha borders (`border-white/10`), backing them with standard CSS blur filters (`backdrop-blur-xl bg-black/80`) to achieve beautiful premium surfaces (like Linear.app or Notion) without visual clutter.
2.  **Zero Layout Jitter**:
    Always absolute position the command panel using caret offset metrics (`position.x`, `position.y`) to prevent layout shifts.
3.  **Clean Teardowns**:
    Ensure that when unmounting your editor views, the active observer releases standard `onDestroy` methods to guarantee zero memory footprint leaks.
