import type { Meta, StoryObj } from "@storybook/react";
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
} from "./dropdown";

const meta: Meta<typeof Dropdown> = {
  title: "Components/Dropdown",
  component: Dropdown,
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

const DefaultDropdownDemo = () => {
  return (
    <div className="flex justify-center p-12 bg-gray-50 rounded-xl min-h-[300px]">
      <Dropdown>
        <DropdownTrigger className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition shadow-sm">
          Open Dropdown
        </DropdownTrigger>
        <DropdownContent className="w-56">
          <DropdownLabel>My Account</DropdownLabel>
          <DropdownSeparator />
          <DropdownItem onClick={() => alert("Profile Clicked")}>Profile</DropdownItem>
          <DropdownItem onClick={() => alert("Billing Clicked")}>Billing</DropdownItem>
          <DropdownItem onClick={() => alert("Settings Clicked")}>Settings</DropdownItem>
          <DropdownSeparator />
          <DropdownItem className="text-red-600 focus:bg-red-50 focus:text-red-700" onClick={() => alert("Logout Clicked")}>
            Log out
          </DropdownItem>
        </DropdownContent>
      </Dropdown>
    </div>
  );
};

export const Default: Story = {
  render: () => <DefaultDropdownDemo />,
};

const TypeaheadDropdownDemo = () => {
  const countries = ["Argentina", "Belgium", "Canada", "Denmark", "Ecuador", "Finland", "Germany", "Hungary", "India", "Japan"];

  return (
    <div className="flex flex-col items-center p-12 bg-gray-50 rounded-xl min-h-[400px] space-y-4">
      <div className="text-sm text-gray-500 max-w-xs text-center">
        Open the dropdown and type character keys (e.g. <b>D</b> or <b>I</b>) to jump straight to that option.
      </div>
      <Dropdown items={countries}>
        <DropdownTrigger className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition shadow-sm">
          Select Country (Typeahead)
        </DropdownTrigger>
        <DropdownContent className="w-64 max-h-60 overflow-y-auto">
          <DropdownLabel>Country List</DropdownLabel>
          <DropdownSeparator />
          {countries.map((country) => (
            <DropdownItem key={country} onClick={() => alert(`Selected ${country}`)}>
              {country}
            </DropdownItem>
          ))}
        </DropdownContent>
      </Dropdown>
    </div>
  );
};

export const Typeahead: Story = {
  render: () => <TypeaheadDropdownDemo />,
};

const RichItemsDropdownDemo = () => {
  return (
    <div className="flex justify-center p-12 bg-gray-50 rounded-xl min-h-[350px]">
      <Dropdown>
        <DropdownTrigger className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition shadow-sm">
          Options Menu
        </DropdownTrigger>
        <DropdownContent className="w-56">
          <DropdownLabel>Workspace</DropdownLabel>
          <DropdownSeparator />
          <DropdownItem>
            <svg className="mr-2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span>New Team</span>
          </DropdownItem>
          <DropdownItem>
            <svg className="mr-2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span>Preferences</span>
          </DropdownItem>
          <DropdownSeparator />
          <DropdownItem disabled>
            <svg className="mr-2 h-4 w-4 text-gray-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
            </svg>
            <span>Export Data (Cloud)</span>
          </DropdownItem>
        </DropdownContent>
      </Dropdown>
    </div>
  );
};

export const RichItems: Story = {
  render: () => <RichItemsDropdownDemo />,
};
