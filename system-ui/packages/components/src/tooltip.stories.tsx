import type { Meta, StoryObj } from "@storybook/react";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "./tooltip";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

const DefaultTooltipDemo = () => {
  return (
    <div className="flex justify-center p-12 bg-gray-50 rounded-xl">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger className="px-4 py-2 text-sm font-semibold text-white bg-gray-900 rounded-lg hover:bg-gray-800 focus:ring-2 focus:ring-gray-500 focus:outline-none transition shadow-sm">
            Hover or Tab Focus Me
          </TooltipTrigger>
          <TooltipContent>
            <span>This is an accessible tooltip description.</span>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};

export const Default: Story = {
  render: () => <DefaultTooltipDemo />,
};

const DirectionsTooltipDemo = () => {
  const directions = ["top", "right", "bottom", "left"] as const;

  return (
    <div className="flex flex-col items-center justify-center p-12 bg-gray-50 rounded-xl space-y-6">
      <div className="text-sm text-gray-500">
        Hover over the buttons below to see different alignment directions.
      </div>
      <TooltipProvider>
        <div className="grid grid-cols-2 gap-4 max-w-sm">
          {directions.map((side) => (
            <Tooltip key={side}>
              <TooltipTrigger className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none transition shadow-sm capitalize">
                {side} side
              </TooltipTrigger>
              <TooltipContent side={side}>
                <span>Tooltip positioned on the {side} side</span>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </div>
  );
};

export const Directions: Story = {
  render: () => <DirectionsTooltipDemo />,
};

const FastTooltipDemo = () => {
  return (
    <div className="flex justify-center p-12 bg-gray-50 rounded-xl">
      <TooltipProvider>
        <Tooltip delayDuration={0}>
          <TooltipTrigger className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition shadow-sm">
            Instant Tooltip (0ms)
          </TooltipTrigger>
          <TooltipContent>
            <span>Opens instantly without delay!</span>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};

export const Instant: Story = {
  render: () => <FastTooltipDemo />,
};
