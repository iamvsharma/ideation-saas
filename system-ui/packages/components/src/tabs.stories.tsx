import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { Tabs, RadixTabs } from "./tabs";

const meta: Meta = {
  title: "Components/Tabs",
  parameters: {
    layout: "centered",
  },
};

export default meta;

// ==========================================
// 1. HEADLESS TABS STORIES (useTabs Hook)
// ==========================================

const HeadlessTabsDemo = ({
  orientation = "horizontal" as "horizontal" | "vertical",
  activationMode = "automatic" as "automatic" | "manual",
}) => {
  return (
    <div className="w-[600px] p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm">
      <h3 className="text-sm font-semibold text-gray-400 mb-4 font-mono">
        Headless Tabs (useTabs Hook) — {orientation.toUpperCase()} ({activationMode.toUpperCase()})
      </h3>
      
      <Tabs.Root defaultValue="profile" orientation={orientation} activationMode={activationMode}>
        <Tabs.List>
          <Tabs.Trigger value="profile">Profile</Tabs.Trigger>
          <Tabs.Trigger value="account">Account Settings</Tabs.Trigger>
          <Tabs.Trigger value="notifications" disabled>
            Notifications (Disabled)
          </Tabs.Trigger>
          <Tabs.Trigger value="security">Security</Tabs.Trigger>
        </Tabs.List>
        
        <div className="flex-1 p-4 bg-gray-50 dark:bg-gray-950/40 rounded-lg min-h-[160px] border border-gray-100 dark:border-gray-900">
          <Tabs.Content value="profile">
            <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">User Profile</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
              Manage your public bio, profile picture, display name, and local timezone settings.
            </p>
          </Tabs.Content>
          <Tabs.Content value="account">
            <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">Account Settings</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
              Change your registered email address, primary workspace name, and billing preferences.
            </p>
          </Tabs.Content>
          <Tabs.Content value="notifications">
            <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">Notification Settings</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
              Customize email alerts, browser push notifications, and weekly digest schedules.
            </p>
          </Tabs.Content>
          <Tabs.Content value="security">
            <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">Security Credentials</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
              Update your password, enable two-factor authentication (2FA), and manage active sessions.
            </p>
          </Tabs.Content>
        </div>
      </Tabs.Root>
    </div>
  );
};

export const HeadlessHorizontalAuto: StoryObj = {
  render: () => <HeadlessTabsDemo orientation="horizontal" activationMode="automatic" />,
};

export const HeadlessHorizontalManual: StoryObj = {
  render: () => <HeadlessTabsDemo orientation="horizontal" activationMode="manual" />,
};

export const HeadlessVerticalAuto: StoryObj = {
  render: () => <HeadlessTabsDemo orientation="vertical" activationMode="automatic" />,
};

// ==========================================
// 2. DYNAMIC TABS STORY
// ==========================================

const DynamicTabsDemo = () => {
  const [tabsList, setTabsList] = React.useState([
    { id: "tab-1", title: "General Info", content: "General system parameters and uptime metrics." },
    { id: "tab-2", title: "Database", content: "Active database connections and pool statistics." },
  ]);
  const [tabCounter, setTabCounter] = React.useState(3);

  const addTab = () => {
    setTabsList((prev) => [
      ...prev,
      {
        id: `tab-${tabCounter}`,
        title: `Service ${tabCounter}`,
        content: `Details and diagnostics for microservice instance ${tabCounter}.`,
      },
    ]);
    setTabCounter((prev) => prev + 1);
  };

  const removeTab = (id: string) => {
    setTabsList((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="w-[650px] p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-400 font-mono">Dynamic Headless Tabs</h3>
          <p className="text-xs text-gray-500 mt-1">
            Adding/removing tabs automatically updates keydown lists and accessibility paths.
          </p>
        </div>
        <button
          onClick={addTab}
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold shadow-sm transition-colors"
        >
          + Add New Tab
        </button>
      </div>

      {tabsList.length > 0 ? (
        <Tabs.Root defaultValue={tabsList[0]?.id}>
          <Tabs.List>
            {tabsList.map((t) => (
              <div key={t.id} className="relative group inline-flex items-center">
                <Tabs.Trigger value={t.id} className="pr-8">
                  {t.title}
                </Tabs.Trigger>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeTab(t.id);
                  }}
                  aria-label={`Remove ${t.title}`}
                  className="absolute right-2 opacity-0 group-hover:opacity-100 hover:text-red-500 text-gray-400 transition-opacity p-0.5 rounded"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </Tabs.List>

          <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-950/40 rounded-lg min-h-[120px] border border-gray-100 dark:border-gray-900">
            {tabsList.map((t) => (
              <Tabs.Content key={t.id} value={t.id}>
                <h4 className="text-base font-bold text-gray-900 dark:text-gray-100">{t.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                  {t.content}
                </p>
              </Tabs.Content>
            ))}
          </div>
        </Tabs.Root>
      ) : (
        <div className="flex flex-col items-center justify-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-200">
          <p className="text-sm text-gray-500">No active tabs. Click button to add one.</p>
        </div>
      )}
    </div>
  );
};

export const DynamicTabs: StoryObj = {
  render: () => <DynamicTabsDemo />,
};

// ==========================================
// 3. RADIX TABS STORIES (Standard Wrapper)
// ==========================================

const RadixTabsDemo = ({
  orientation = "horizontal" as "horizontal" | "vertical",
}) => {
  return (
    <div className="w-[600px] p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm">
      <h3 className="text-sm font-semibold text-gray-400 mb-4 font-mono">
        Radix Tabs (Wrapped `@radix-ui/react-tabs`) — {orientation.toUpperCase()}
      </h3>
      
      <RadixTabs.Root defaultValue="profile" orientation={orientation}>
        <RadixTabs.List>
          <RadixTabs.Trigger value="profile">Profile</RadixTabs.Trigger>
          <RadixTabs.Trigger value="account">Account Settings</RadixTabs.Trigger>
          <RadixTabs.Trigger value="notifications" disabled>
            Notifications (Disabled)
          </RadixTabs.Trigger>
          <RadixTabs.Trigger value="security">Security</RadixTabs.Trigger>
        </RadixTabs.List>
        
        <div className="flex-1 p-4 bg-gray-50 dark:bg-gray-950/40 rounded-lg min-h-[160px] border border-gray-100 dark:border-gray-900">
          <RadixTabs.Content value="profile">
            <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">User Profile</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
              Manage your public bio, profile picture, display name, and local timezone settings.
            </p>
          </RadixTabs.Content>
          <RadixTabs.Content value="account">
            <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">Account Settings</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
              Change your registered email address, primary workspace name, and billing preferences.
            </p>
          </RadixTabs.Content>
          <RadixTabs.Content value="notifications">
            <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">Notification Settings</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
              Customize email alerts, browser push notifications, and weekly digest schedules.
            </p>
          </RadixTabs.Content>
          <RadixTabs.Content value="security">
            <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">Security Credentials</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
              Update your password, enable two-factor authentication (2FA), and manage active sessions.
            </p>
          </RadixTabs.Content>
        </div>
      </RadixTabs.Root>
    </div>
  );
};

export const RadixHorizontal: StoryObj = {
  render: () => <RadixTabsDemo orientation="horizontal" />,
};

export const RadixVertical: StoryObj = {
  render: () => <RadixTabsDemo orientation="vertical" />,
};
