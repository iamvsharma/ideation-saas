import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { Input } from "./input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  argTypes: {
    disabled: {
      control: "boolean",
    },
    required: {
      control: "boolean",
    },
    sizeVariant: {
      control: "select",
      options: ["small", "medium", "large"],
    },
    label: {
      control: "text",
    },
    helperText: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: "Username",
    helperText: "Enter your custom unique handle.",
    placeholder: "@vaibhav",
    sizeVariant: "medium",
  },
};

export const Disabled: Story = {
  args: {
    label: "Email Address",
    defaultValue: "hello@gmail.com",
    disabled: true,
  },
};

export const Required: Story = {
  args: {
    label: "Full Name",
    required: true,
    placeholder: "Vaibhav Sharma",
  },
};

const SyncValidatedInput = () => {
  return (
    <div className="max-w-xs p-6 bg-white border border-gray-200 rounded-xl space-y-4 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-800">Password Validator</h3>
      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        required
        validation={{
          rules: [
            {
              validate: (val) => val.length >= 6,
              message: "Password must be at least 6 characters long.",
            },
            {
              validate: (val) => /[A-Z]/.test(val),
              message: "Password must contain at least one uppercase letter.",
            },
          ],
        }}
      />
    </div>
  );
};

export const SyncValidation: Story = {
  render: () => <SyncValidatedInput />,
};

const AsyncValidatedInput = () => {
  return (
    <div className="max-w-xs p-6 bg-white border border-gray-200 rounded-xl space-y-4 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-800">Unique Username Checker</h3>
      <Input
        label="Email Username"
        placeholder="vaibhav"
        required
        validateOn="change"
        helperText="Checks availability in our databases."
        validation={{
          asyncDebounceMs: 600,
          asyncRules: [
            {
              validate: async (val) => {
                // Simulate backend API call
                await new Promise((resolve) => setTimeout(resolve, 1000));
                // Reject username 'admin' or 'root'
                return !["admin", "root", "system"].includes(val.toLowerCase());
              },
              message: "This username is already taken.",
            },
          ],
        }}
      />
    </div>
  );
};

export const AsyncValidation: Story = {
  render: () => <AsyncValidatedInput />,
};

const FormSubmitExample = () => {
  const [val1, setVal1] = React.useState("");
  const [val2, setVal2] = React.useState("");
  
  const ref1 = React.useRef<HTMLInputElement>(null);
  const ref2 = React.useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Submitted!\nEmail: ${val1}\nProfile: ${val2}`);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md p-6 bg-white border border-gray-200 rounded-xl space-y-4 shadow-sm">
      <h3 className="text-base font-semibold text-gray-800 mb-2">Registration Form</h3>
      <Input
        ref={ref1}
        label="Email"
        type="email"
        value={val1}
        onChange={setVal1}
        placeholder="vaibhav@deepmind.com"
        required
      />
      <Input
        ref={ref2}
        label="GitHub Handle"
        value={val2}
        onChange={setVal2}
        placeholder="vaibsha3"
        required
        validation={{
          rules: [
            {
              validate: (val) => val.startsWith("@") || val.length === 0,
              message: "GitHub Handle must start with @.",
            },
          ],
        }}
      />
      <button
        type="submit"
        className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 active:bg-blue-800 transition"
      >
        Submit Registration
      </button>
    </form>
  );
};

export const FormIntegration: Story = {
  render: () => <FormSubmitExample />,
};
