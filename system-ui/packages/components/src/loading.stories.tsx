import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { Skeleton, Spinner, DeferredLoader, BlockingOverlay } from "./loading";
import { Button } from "./button";

const meta: Meta = {
  title: "Components/Loading",
  parameters: {
    layout: "centered",
  },
};

export default meta;

// ==========================================
// 1. SKELETON & SPINNER BASE COMPONENT STORIES
// ==========================================

export const BasicPlaceholders: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-6 w-[400px] p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm">
      <div>
        <h3 className="text-xs font-semibold text-gray-400 font-mono mb-3">SKELETON SHAPES</h3>
        <div className="space-y-3">
          <Skeleton variant="text" />
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="rect" height={60} />
          <div className="flex items-center gap-3">
            <Skeleton variant="circle" width={40} height={40} />
            <div className="flex-1 space-y-1.5">
              <Skeleton variant="text" width="40%" />
              <Skeleton variant="text" width="70%" />
            </div>
          </div>
        </div>
      </div>

      <hr className="border-gray-150 dark:border-gray-800" />

      <div>
        <h3 className="text-xs font-semibold text-gray-400 font-mono mb-3">SPINNER SIZES</h3>
        <div className="flex items-center gap-4">
          <Spinner size="small" />
          <Spinner size="medium" />
          <Spinner size="large" />
          <Spinner size="xl" />
        </div>
      </div>
    </div>
  ),
};

// ==========================================
// 2. ANTI-FLICKER DEFERRED LOADER DEMO
// ==========================================

const DeferredLoaderDemo = ({ delay = 200, minDuration = 500 }) => {
  const [loadingState, setLoadingState] = React.useState<"idle" | "fetching" | "done">("idle");
  const [fetchDuration, setFetchDuration] = React.useState<number>(100); // ms

  const triggerFetch = (duration: number) => {
    setFetchDuration(duration);
    setLoadingState("fetching");
    setTimeout(() => {
      setLoadingState("done");
    }, duration);
  };

  const handleReset = () => {
    setLoadingState("idle");
  };

  const mockCard = (
    <div className="p-4 border border-gray-150 dark:border-gray-800 rounded-xl bg-gray-50/50 dark:bg-gray-950/20 max-w-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-600/10 text-blue-600 flex items-center justify-center font-bold">
          JD
        </div>
        <div>
          <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">Jane Doe</h4>
          <p className="text-xs text-gray-500">System Administrator</p>
        </div>
      </div>
      <p className="text-xs text-gray-600 dark:text-gray-400 mt-3 leading-relaxed">
        Active connection established. Diagnostic latency is currently normal at 14ms.
      </p>
    </div>
  );

  const cardSkeleton = (
    <div className="p-4 border border-gray-250 dark:border-gray-800 rounded-xl max-w-sm w-full space-y-3">
      <div className="flex items-center gap-3">
        <Skeleton variant="circle" width={40} height={40} />
        <div className="flex-1 space-y-1.5">
          <Skeleton variant="text" width="50%" />
          <Skeleton variant="text" width="30%" />
        </div>
      </div>
      <Skeleton variant="rect" height={32} />
    </div>
  );

  return (
    <div className="w-[600px] p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-gray-400 font-mono">
          Deferred Loader (Anti-Flicker)
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          Configured with: <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">delay={delay}ms</code>,{" "}
          <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">minDuration={minDuration}ms</code>.
        </p>
      </div>

      <div className="flex gap-3">
        <Button onClick={() => triggerFetch(100)} variant="secondary" size="small">
          Simulate Fast Fetch (100ms)
        </Button>
        <Button onClick={() => triggerFetch(1200)} variant="primary" size="small">
          Simulate Slow Fetch (1200ms)
        </Button>
        <Button onClick={handleReset} variant="ghost" size="small">
          Reset View
        </Button>
      </div>

      <div className="border border-dashed border-gray-200 dark:border-gray-800 rounded-xl p-8 flex justify-center items-center min-h-[160px]">
        {loadingState === "idle" ? (
          <p className="text-xs text-gray-400">Click one of the simulate buttons above to fetch.</p>
        ) : (
          <DeferredLoader
            isLoading={loadingState === "fetching"}
            delay={delay}
            minDuration={minDuration}
            fallback={cardSkeleton}
          >
            {mockCard}
          </DeferredLoader>
        )}
      </div>

      <div className="text-[11px] font-mono text-gray-500 space-y-1">
        <div>• Fast Fetch (100ms) resolves before the 200ms delay. The skeleton is never displayed.</div>
        <div>• Slow Fetch (1200ms) exceeds 200ms. The skeleton fades in, remains for at least 500ms, and fades out.</div>
      </div>
    </div>
  );
};

export const AntiFlickerLoader: StoryObj = {
  render: () => <DeferredLoaderDemo delay={200} minDuration={500} />,
};

// ==========================================
// 3. BLOCKING OVERLAY DEMO (Transactional)
// ==========================================

const BlockingOverlayDemo = () => {
  const [submitting, setSubmitting] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess(false);
    
    // Simulate transaction submission
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
    }, 1800);
  };

  return (
    <div className="w-[500px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm overflow-hidden">
      <BlockingOverlay active={submitting} message="Processing payment transactions...">
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-400 font-mono">
              Transactional Form (Blocking Overlay)
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Blocks UI actions and dims input layout, showing spinner to prevent duplicate events.
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">
                Account Owner Name
              </label>
              <input
                type="text"
                required
                defaultValue="Jane Smith"
                className="w-full text-sm px-3 py-2 border rounded-lg bg-gray-50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">
                Billing Plan Amount
              </label>
              <input
                type="text"
                disabled
                defaultValue="$49.00 / month"
                className="w-full text-sm px-3 py-2 border rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-3">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold shadow-sm transition-colors"
            >
              Authorize Charge
            </button>

            {success && (
              <span className="text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-1.5 animate-bounce">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                Payment Successful!
              </span>
            )}
          </div>
        </form>
      </BlockingOverlay>
    </div>
  );
};

export const TransactionalBlocking: StoryObj = {
  render: () => <BlockingOverlayDemo />,
};
