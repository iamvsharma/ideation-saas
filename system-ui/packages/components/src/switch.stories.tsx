import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { Switch } from "./switch";

const meta: Meta<typeof Switch> = {
  title: "Components/Switch",
  component: Switch,
  argTypes: {
    disabled: {
      control: "boolean",
    },
    label: {
      control: "text",
    },
    description: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  args: {
    label: "Enable Notifications",
    description: "Receive push notifications for new events.",
  },
};

export const Disabled: Story = {
  args: {
    label: "Marketing Emails",
    description: "Opt-in to weekly newsletters (Unavailable).",
    disabled: true,
    checked: true,
  },
};

const ControlledSwitch = () => {
  const [checked, setChecked] = React.useState(false);
  return (
    <div className="p-4 space-y-4 max-w-sm border border-gray-200 rounded-xl bg-white shadow-sm">
      <Switch
        checked={checked}
        onCheckedChange={setChecked}
        label="Sync data automatically"
        description="Save your edits to the cloud in real-time."
      />
      <div className="text-xs text-gray-500 font-mono">
        Current State: {checked ? "ENABLED" : "DISABLED"}
      </div>
    </div>
  );
};

export const Controlled: Story = {
  render: () => <ControlledSwitch />,
};
