import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { Stack, Grid } from "./layout";

const meta: Meta = {
  title: "Layout/StackAndGrid",
};

export default meta;
type Story = StoryObj;

const LayoutDemo = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12 text-gray-800">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">Chakra-style Build-time Layout Helpers</h1>
        <p className="text-gray-500 text-sm">
          These helpers wrap standard Tailwind classes with strict typings to ensure design-system spacing consistency without runtime compilation styles.
        </p>
      </div>

      {/* 1. Stack Demo */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-2">1. Stack Primitive (Flex Container)</h3>
        
        <div className="space-y-6">
          {/* Vertical Stack */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Vertical Stack (Direction="column", gap=4)</span>
            <Stack direction="column" gap={4} className="p-4 bg-gray-50 border border-gray-200 rounded-2xl">
              <div className="p-3 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold rounded-lg">Item 1</div>
              <div className="p-3 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold rounded-lg">Item 2</div>
              <div className="p-3 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold rounded-lg">Item 3</div>
            </Stack>
          </div>

          {/* Horizontal Stack */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Horizontal Stack (Direction="row", gap=6, align="center")</span>
            <Stack direction="row" gap={6} align="center" className="p-4 bg-gray-50 border border-gray-200 rounded-2xl">
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold rounded-lg">Horizontal Row 1</div>
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold rounded-lg">Horizontal Row 2</div>
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold rounded-lg">Horizontal Row 3</div>
            </Stack>
          </div>
        </div>
      </section>

      {/* 2. Grid Demo */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-2">2. Grid Primitive (CSS Grid Container)</h3>
        
        <div className="space-y-6">
          {/* Three Column Grid */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Grid Columns (Cols=3, gap=4)</span>
            <Grid cols={3} gap={4} className="p-4 bg-gray-50 border border-gray-200 rounded-2xl">
              <div className="p-4 bg-slate-900 text-slate-100 text-center text-xs font-semibold rounded-lg shadow-sm">Grid Box 1</div>
              <div className="p-4 bg-slate-900 text-slate-100 text-center text-xs font-semibold rounded-lg shadow-sm">Grid Box 2</div>
              <div className="p-4 bg-slate-900 text-slate-100 text-center text-xs font-semibold rounded-lg shadow-sm">Grid Box 3</div>
              <div className="p-4 bg-slate-900 text-slate-100 text-center text-xs font-semibold rounded-lg shadow-sm">Grid Box 4</div>
              <div className="p-4 bg-slate-900 text-slate-100 text-center text-xs font-semibold rounded-lg shadow-sm">Grid Box 5</div>
              <div className="p-4 bg-slate-900 text-slate-100 text-center text-xs font-semibold rounded-lg shadow-sm">Grid Box 6</div>
            </Grid>
          </div>

          {/* Four Column Grid */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Grid Columns (Cols=4, gap=8)</span>
            <Grid cols={4} gap={8} className="p-4 bg-gray-50 border border-gray-200 rounded-2xl">
              <div className="p-4 bg-white border border-gray-300 text-gray-700 text-center text-xs font-semibold rounded-lg shadow-sm">Col 1</div>
              <div className="p-4 bg-white border border-gray-300 text-gray-700 text-center text-xs font-semibold rounded-lg shadow-sm">Col 2</div>
              <div className="p-4 bg-white border border-gray-300 text-gray-700 text-center text-xs font-semibold rounded-lg shadow-sm">Col 3</div>
              <div className="p-4 bg-white border border-gray-300 text-gray-700 text-center text-xs font-semibold rounded-lg shadow-sm">Col 4</div>
            </Grid>
          </div>
        </div>
      </section>
    </div>
  );
};

export const Default: Story = {
  render: () => <LayoutDemo />,
};
