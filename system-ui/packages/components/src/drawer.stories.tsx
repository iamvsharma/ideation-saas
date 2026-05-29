import type { Meta, StoryObj } from "@storybook/react";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "./drawer";

const meta: Meta<typeof Drawer> = {
  title: "Components/Drawer",
  component: Drawer,
};

export default meta;
type Story = StoryObj<typeof Drawer>;

export const Default: Story = {
  render: () => (
    <div className="p-8">
      <Drawer>
        <DrawerTrigger asChild>
          <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
            Open Default Drawer
          </button>
        </DrawerTrigger>
        <DrawerContent size="md">
          <DrawerHeader>
            <DrawerTitle>Contextual Drawer</DrawerTitle>
            <DrawerDescription>
              This is a standard slide-out drawer container. Focus is trapped here.
            </DrawerDescription>
          </DrawerHeader>
          <div className="py-4 space-y-4 text-sm text-gray-600">
            <p>
              Drawers are ideal for showing detailed metadata, sub-resource parameters,
              or nested action configurations side-by-side with list-views.
            </p>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
              <span className="font-semibold text-gray-900 block mb-1">Keyboard Interactions:</span>
              <ul className="list-disc pl-5 space-y-1">
                <li>Press <kbd className="px-1 bg-white border rounded shadow-sm text-xs font-mono">Esc</kbd> to close the drawer.</li>
                <li>Focus is trapped inside the panel and loops correctly.</li>
                <li>Clicking outside the drawer or the overlay closes it.</li>
              </ul>
            </div>
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
            </DrawerClose>
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
              Confirm Action
            </button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="p-8 flex flex-wrap gap-4">
      {(["sm", "md", "lg", "xl", "full"] as const).map((size) => (
        <Drawer key={size}>
          <DrawerTrigger asChild>
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors capitalize">
              Size: {size}
            </button>
          </DrawerTrigger>
          <DrawerContent size={size}>
            <DrawerHeader>
              <DrawerTitle className="capitalize">Drawer Size: {size}</DrawerTitle>
              <DrawerDescription>
                Testing width scaling boundaries for pluggable responsive layouts.
              </DrawerDescription>
            </DrawerHeader>
            <div className="py-4 text-sm text-gray-600">
              This drawer has a width configuration of <code className="px-1.5 py-0.5 bg-gray-100 rounded text-xs font-mono">{size}</code>.
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
                  Close Drawer
                </button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  ),
};

export const LinearMetadata: Story = {
  render: () => (
    <div className="p-8">
      <Drawer>
        <DrawerTrigger asChild>
          <button className="px-4 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2">
            <span>Issue details: LIN-108</span>
            <span className="text-slate-400 text-xs">→</span>
          </button>
        </DrawerTrigger>
        <DrawerContent size="lg" className="flex flex-col h-full bg-slate-50 border-l border-slate-200">
          <DrawerHeader className="border-b border-slate-200 bg-white px-6 py-4 mb-0 pb-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-xs font-mono text-slate-600">LIN-108</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span className="text-xs text-slate-500">In Progress</span>
            </div>
            <DrawerTitle className="text-xl font-bold text-slate-900">Implement sequential shortcut matching in primitives</DrawerTitle>
            <DrawerDescription className="text-slate-500">
              Added in Sprint 12 • Assigned to Vaibhav Sharma
            </DrawerDescription>
          </DrawerHeader>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Description</h4>
              <p className="text-sm text-slate-700 leading-relaxed bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                We need to support multi-stroke sequential hotkeys (e.g. <kbd className="px-1.5 py-0.5 bg-slate-100 border rounded text-xs font-mono">g</kbd> then <kbd className="px-1.5 py-0.5 bg-slate-100 border rounded text-xs font-mono">d</kbd>)
                to allow users to jump to directories instantly. The delay buffer threshold should be configurable up to 800ms.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Properties</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Assignee</span>
                    <span className="font-medium text-slate-800">Vaibhav Sharma</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Priority</span>
                    <span className="font-medium text-slate-800">High</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Estimate</span>
                    <span className="font-medium text-slate-800">3 Points</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Subtasks</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded text-blue-600 focus:ring-blue-500" />
                    <span className="text-slate-500 line-through">Refactor useKeyboardShortcut hook</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                    <span className="text-slate-700">Add Storybook coverage stories</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                    <span className="text-slate-700">Validate monorepo package bundles</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DrawerFooter className="border-t border-slate-200 bg-white px-6 py-4 mt-0">
            <DrawerClose asChild>
              <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors text-sm">
                Cancel
              </button>
            </DrawerClose>
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors text-sm">
              Save & Exit
            </button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  ),
};
