import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { useFocusManager } from "@system/primitives";

const meta: Meta = {
  title: "Hooks/useFocusManager",
};

export default meta;
type Story = StoryObj;

const FocusDemo = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const initialFocusRef = React.useRef<HTMLInputElement>(null);

  // Apply focus trap when isOpen is true
  useFocusManager(containerRef, {
    active: isOpen,
    initialFocusRef: initialFocusRef,
  });

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6 text-gray-800">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">useFocusManager Hook</h1>
        <p className="text-gray-500 text-sm">
          A utility hook to trap and restore focus inside custom modal overlays or plugins.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <button
            onClick={() => setIsOpen(true)}
            className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
          >
            Open Custom Overlay
          </button>
        </div>

        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-xs">
            <div
              ref={containerRef}
              className="w-full max-w-md p-6 bg-white border border-gray-100 rounded-2xl shadow-xl space-y-4"
              role="dialog"
              aria-modal="true"
            >
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-gray-900">Custom Focus Loop</h3>
                <p className="text-xs text-gray-500">
                  Focus is trapped here. Tabbing will cycle only through the elements below. Pressing Esc or clicking Close will restore focus to the trigger button.
                </p>
              </div>

              <div className="space-y-3 py-2">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    First Name (Initial Focus Target)
                  </label>
                  <input
                    ref={initialFocusRef}
                    type="text"
                    placeholder="John"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Doe"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    alert("Submitted!");
                    setIsOpen(false);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg text-sm hover:bg-blue-700 transition-colors"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const Default: Story = {
  render: () => <FocusDemo />,
};
