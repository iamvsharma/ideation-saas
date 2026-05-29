import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { useKeyboardShortcut } from "@system/primitives";

const meta: Meta = {
  title: "Hooks/useKeyboardShortcut",
};

export default meta;
type Story = StoryObj;

const ShortcutDemo = () => {
  const [logs, setLogs] = React.useState<string[]>([]);
  const scopeRef = React.useRef<HTMLDivElement>(null);

  const addLog = (message: string) => {
    setLogs((prev) => [
      `[${new Date().toLocaleTimeString()}] ${message}`,
      ...prev.slice(0, 9),
    ]);
  };

  // 1. Global shortcut (e.g. Cmd+K or Ctrl+K)
  useKeyboardShortcut("meta+k", () => {
    addLog("Activated: Global search shortcut (meta+k)");
  });

  // 2. High-priority vs Low-priority override (meta+p)
  useKeyboardShortcut(
    "meta+p",
    () => {
      addLog("Activated: Low Priority shortcut (meta+p)");
    },
    { priority: 1 }
  );

  useKeyboardShortcut(
    "meta+p",
    () => {
      addLog("Activated: High Priority shortcut (meta+p) - Suppressed Low Priority!");
    },
    { priority: 10 }
  );

  // 3. Scoped shortcut (e.g. meta+s, only works when focused inside the blue scope card)
  useKeyboardShortcut(
    "meta+s",
    () => {
      addLog("Activated: Scoped Save shortcut (meta+s) within the focus boundary!");
    },
    { scopeRef }
  );

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6 text-gray-800">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">useKeyboardShortcut Hook</h1>
        <p className="text-gray-500 text-sm">
          Test different shortcut scenarios below. Focus inputs or specific scopes to verify priority and boundaries.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left pane: interactive cases */}
        <div className="space-y-4">
          <div className="p-4 border border-gray-200 rounded-xl bg-white space-y-2 shadow-sm">
            <h3 className="font-semibold text-gray-900">1. Global Shortcut</h3>
            <p className="text-xs text-gray-500">Press <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-300 rounded text-xs">⌘ + K</kbd> anywhere.</p>
          </div>

          <div className="p-4 border border-gray-200 rounded-xl bg-white space-y-2 shadow-sm">
            <h3 className="font-semibold text-gray-900">2. Priority Conflict</h3>
            <p className="text-xs text-gray-500">
              Press <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-300 rounded text-xs">⌘ + P</kbd>. The priority 10 callback should override priority 1.
            </p>
          </div>

          <div
            ref={scopeRef}
            className="p-4 border-2 border-dashed border-blue-300 rounded-xl bg-blue-50/50 space-y-3"
          >
            <h3 className="font-semibold text-blue-900">3. Focus-Scoped Area</h3>
            <p className="text-xs text-blue-700">
              Pressing <kbd className="px-1.5 py-0.5 bg-blue-100 border border-blue-300 rounded text-xs">⌘ + S</kbd> will ONLY fire if focus is active within this card:
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Click here to focus..."
                className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors">
                Focus button
              </button>
            </div>
          </div>
        </div>

        {/* Right pane: console logs */}
        <div className="p-4 border border-gray-200 rounded-xl bg-gray-50 flex flex-col h-64 shadow-inner">
          <div className="flex justify-between items-center pb-2 border-b border-gray-200 mb-2">
            <span className="font-semibold text-xs uppercase tracking-wider text-gray-500">Event Console</span>
            <button
              onClick={() => setLogs([])}
              className="text-xs text-blue-600 hover:underline"
            >
              Clear
            </button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-1.5 font-mono text-xs">
            {logs.length === 0 ? (
              <span className="text-gray-400 italic">No events triggered yet. Try some hotkeys!</span>
            ) : (
              logs.map((log, idx) => (
                <div key={idx} className="text-gray-700">
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Default: Story = {
  render: () => <ShortcutDemo />,
};
