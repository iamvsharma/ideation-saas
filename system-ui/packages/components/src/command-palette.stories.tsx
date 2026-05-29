import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { CommandPalette, CommandPaletteItem } from "./command-palette";
import { useKeyboardShortcut } from "@system/primitives";

const meta: Meta = {
  title: "Components/CommandPalette",
};

export default meta;
type Story = StoryObj;

const CommandPaletteDemo = () => {
  const [open, setOpen] = React.useState(false);
  const [activeRoute, setActiveRoute] = React.useState("Dashboard");
  const [logs, setLogs] = React.useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs((prev) => [
      `[${new Date().toLocaleTimeString()}] ${message}`,
      ...prev.slice(0, 9),
    ]);
  };

  // 1. Global chord to open the palette: Cmd+K / Ctrl+K
  useKeyboardShortcut("meta+k", () => {
    setOpen((prev) => !prev);
    addLog("Keyboard shortcut triggered: Toggle Command Palette (meta+k)");
  });

  // 2. Sequential shortcut: g d -> go to Dashboard
  useKeyboardShortcut("g d", () => {
    setActiveRoute("Dashboard");
    addLog("Sequential shortcut triggered: Navigate to Dashboard (g d)");
  });

  // 3. Sequential shortcut: g s -> go to Settings
  useKeyboardShortcut("g s", () => {
    setActiveRoute("Settings");
    addLog("Sequential shortcut triggered: Navigate to Settings (g s)");
  });

  // 4. Sequential shortcut: g p -> go to Profile
  useKeyboardShortcut("g p", () => {
    setActiveRoute("Profile");
    addLog("Sequential shortcut triggered: Navigate to Profile (g p)");
  });

  // 5. Global shortcut to toggle command list helper
  useKeyboardShortcut("shift+?", () => {
    addLog("Help overlay requested: Toggle Help Sheet (shift+?)");
    alert("Help commands:\n- meta+k : Toggle Command Palette\n- g d : Go to Dashboard\n- g s : Go to Settings\n- g p : Go to Profile");
  });

  const commands: CommandPaletteItem[] = [
    {
      id: "go-dashboard",
      title: "Go to Dashboard",
      description: "Navigate back to the main home statistics view",
      category: "Navigation",
      shortcut: "g d",
      action: () => {
        setActiveRoute("Dashboard");
        addLog("Action Executed: Navigate to Dashboard");
      },
    },
    {
      id: "go-settings",
      title: "Go to Settings",
      description: "Open user preferences and interface options",
      category: "Navigation",
      shortcut: "g s",
      action: () => {
        setActiveRoute("Settings");
        addLog("Action Executed: Navigate to Settings");
      },
    },
    {
      id: "go-profile",
      title: "Go to Profile",
      description: "View user account details and profile fields",
      category: "Navigation",
      shortcut: "g p",
      action: () => {
        setActiveRoute("Profile");
        addLog("Action Executed: Navigate to Profile");
      },
    },
    {
      id: "action-search",
      title: "Search Workspace Docs",
      description: "Find files, docs, and assets across your space",
      category: "Actions",
      action: () => {
        addLog("Action Executed: Search Workspace Docs");
      },
    },
    {
      id: "action-logout",
      title: "Sign Out",
      description: "Log out of the current active platform session",
      category: "System",
      action: () => {
        addLog("Action Executed: Logged out");
        alert("Logged out successfully");
      },
    },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6 text-gray-800">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">Linear-style Command Palette Teardown</h1>
        <p className="text-gray-500 text-sm">
          Press <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-300 rounded text-xs">⌘ + K</kbd> to open the palette modal.
          Or press sequence <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-300 rounded text-xs">G</kbd> then <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-300 rounded text-xs">D</kbd> or <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-300 rounded text-xs">S</kbd> to switch routes instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Control Panel */}
        <div className="space-y-4">
          <div className="p-5 border border-gray-200 rounded-2xl bg-white shadow-sm space-y-3">
            <h3 className="font-semibold text-gray-900">Workspace Status</h3>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Current View:</span>
              <span className="px-2.5 py-1 bg-slate-900 text-white rounded-lg text-xs font-semibold">
                {activeRoute}
              </span>
            </div>
            <button
              onClick={() => setOpen(true)}
              className="w-full mt-2 px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-xl shadow-sm transition-all"
            >
              Open Command Palette (Button Click)
            </button>
          </div>

          <div className="p-4 border border-gray-200 rounded-2xl bg-white space-y-2.5 shadow-sm text-xs text-gray-500">
            <h4 className="font-semibold text-gray-900">Available Shortcuts:</h4>
            <ul className="space-y-1.5 font-mono">
              <li className="flex justify-between">
                <span>Toggle Palette:</span>
                <kbd className="px-1 bg-gray-100 border border-gray-200 rounded">⌘+K</kbd>
              </li>
              <li className="flex justify-between">
                <span>Go to Dashboard:</span>
                <kbd className="px-1 bg-gray-100 border border-gray-200 rounded">G then D</kbd>
              </li>
              <li className="flex justify-between">
                <span>Go to Settings:</span>
                <kbd className="px-1 bg-gray-100 border border-gray-200 rounded">G then S</kbd>
              </li>
              <li className="flex justify-between">
                <span>Go to Profile:</span>
                <kbd className="px-1 bg-gray-100 border border-gray-200 rounded">G then P</kbd>
              </li>
              <li className="flex justify-between">
                <span>Help Sheet:</span>
                <kbd className="px-1 bg-gray-100 border border-gray-200 rounded">Shift+?</kbd>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Event Console */}
        <div className="p-4 border border-gray-200 rounded-2xl bg-gray-50 flex flex-col h-64 shadow-inner">
          <div className="flex justify-between items-center pb-2 border-b border-gray-200 mb-2">
            <span className="font-semibold text-xs uppercase tracking-wider text-gray-500">Command Events Log</span>
            <button onClick={() => setLogs([])} className="text-xs text-blue-600 hover:underline">
              Clear
            </button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-1.5 font-mono text-xs">
            {logs.length === 0 ? (
              <span className="text-gray-400 italic">No events recorded. Perform shortcut actions to log.</span>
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

      <CommandPalette open={open} onOpenChange={setOpen} items={commands} />
    </div>
  );
};

export const Default: Story = {
  render: () => <CommandPaletteDemo />,
};
