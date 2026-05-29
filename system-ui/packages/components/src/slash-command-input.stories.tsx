import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { SlashCommandInput, SlashCommand } from "./slash-command-input";

const meta: Meta = {
  title: "Components/SlashCommandInput",
};

export default meta;
type Story = StoryObj;

const SlashCommandDemo = () => {
  const [val, setVal] = React.useState("");
  const [logs, setLogs] = React.useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs((prev) => [
      `[${new Date().toLocaleTimeString()}] ${message}`,
      ...prev.slice(0, 9),
    ]);
  };

  const commands: SlashCommand[] = [
    {
      id: "insert-image",
      title: "Insert Image",
      description: "Embed an image from URL or upload files",
      execute: (currentVal) => {
        addLog("Slash Command selected: Insert Image");
        setVal((prev) => prev + " 🖼️ [Image Placeholder] ");
      },
    },
    {
      id: "insert-code",
      title: "Insert Code Block",
      description: "Insert an syntax-highlighted code block",
      execute: (currentVal) => {
        addLog("Slash Command selected: Insert Code Block");
        setVal((prev) => prev + "\n```javascript\n// Code goes here\n```\n");
      },
    },
    {
      id: "insert-table",
      title: "Insert Data Table",
      description: "Add a database spreadsheet row layout",
      execute: (currentVal) => {
        addLog("Slash Command selected: Insert Table");
        setVal((prev) => prev + "\n| Column 1 | Column 2 |\n|---|---|\n| Data | Data |\n");
      },
    },
    {
      id: "insert-callout",
      title: "Insert Callout Panel",
      description: "Highlight important note details in a color box",
      execute: (currentVal) => {
        addLog("Slash Command selected: Insert Callout");
        setVal((prev) => prev + " 💡 Note: [Highlight content details] ");
      },
    },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6 text-gray-800">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">Notion-style Slash Command Input Teardown</h1>
        <p className="text-gray-500 text-sm">
          Type a forward slash <kbd className="px-1 bg-gray-100 border border-gray-300 rounded font-mono text-xs">/</kbd> inside the field below to bring up the command suggestion menu. Use Arrow keys to navigate and press Enter to select.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Side: Input Arena */}
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Slash Input Field</label>
            <SlashCommandInput
              value={val}
              onChange={setVal}
              commands={commands}
              placeholder="Type '/' to insert formatting blocks..."
            />
          </div>

          <div className="space-y-1 flex flex-col">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Raw Text Value Output</label>
            <textarea
              readOnly
              value={val}
              className="w-full h-40 px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 font-mono text-xs outline-none"
              placeholder="Text outputs will render here..."
            />
          </div>
        </div>

        {/* Right Side: Command Logs */}
        <div className="p-4 border border-gray-200 rounded-2xl bg-gray-50 flex flex-col h-64 shadow-inner">
          <div className="flex justify-between items-center pb-2 border-b border-gray-200 mb-2">
            <span className="font-semibold text-xs uppercase tracking-wider text-gray-500">Command Events Log</span>
            <button onClick={() => setLogs([])} className="text-xs text-blue-600 hover:underline">
              Clear
            </button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-1.5 font-mono text-xs">
            {logs.length === 0 ? (
              <span className="text-gray-400 italic">No slash command actions executed yet.</span>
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
  render: () => <SlashCommandDemo />,
};
