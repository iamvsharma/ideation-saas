import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./button";
import { useState } from "react";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "danger", "ghost"],
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
    },
    disabled: {
      control: "boolean",
    },
    loading: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: "Button Label",
    variant: "primary",
    size: "medium",
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
      <Button disabled>Disabled State</Button>
      <Button loading>Loading State</Button>
      <Button variant="secondary" loading>Secondary Loading</Button>
    </div>
  ),
};

export const Polymorphic: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
      <Button asChild variant="secondary">
        <a href="https://google.com" target="_blank" rel="noopener noreferrer">
          Rendered as Link Element (a tag)
        </a>
      </Button>
    </div>
  ),
};

export const SuccessStates: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
      <Button success variant="primary">Primary Success</Button>
      <Button success variant="secondary">Secondary Success</Button>
      <Button success variant="danger">Danger Success</Button>
      <Button success variant="ghost">Ghost Success</Button>
    </div>
  ),
};

export const SuccessMorphFlow: Story = {
  render: () => {
    const InteractiveButton = () => {
      const [loading, setLoading] = useState(false);
      const [success, setSuccess] = useState(false);

      const handleClick = () => {
        setLoading(true);
        setSuccess(false);
        setTimeout(() => {
          setLoading(false);
          setSuccess(true);
          setTimeout(() => {
            setSuccess(false);
          }, 2000);
        }, 1000);
      };

      return (
        <Button
          loading={loading}
          success={success}
          onClick={handleClick}
          variant="primary"
        >
          Click to Submit
        </Button>
      );
    };

    return (
      <div className="flex flex-col gap-4 items-center p-8 bg-gray-50 rounded-xl">
        <p className="text-sm text-gray-500 font-medium">
          {"Click the button below to trigger: Loading (1s) -> Success (2s) -> Idle"}
        </p>
        <InteractiveButton />
      </div>
    );
  },
};

