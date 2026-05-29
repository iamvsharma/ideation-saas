import React from "react";
import { useSeoStore } from "../store/seoStore";

export const SerpPreview: React.FC = () => {
  const { title, description, slug, serpPreview } = useSeoStore();
  const siteUrl = typeof window !== "undefined" ? window.location.origin : "https://example.com";

  return (
    <div className="space-y-6 bg-card/20 p-4 border border-border/60 rounded-none">
      <div className="flex items-center justify-between pb-2 border-b border-border/40">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Google SERP Preview</h4>
        <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 font-mono rounded-none">Desktop Simulated</span>
      </div>

      {/* Actual Search Preview Mockup */}
      <div className="space-y-1.5 p-4 bg-white dark:bg-[#171717] border border-border/50 shadow-sm transition-all duration-300 rounded-none">
        {/* URL Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-[#202124] dark:text-[#bdc1c6] truncate">
          <div className="w-4 h-4 rounded-full bg-[#f1f3f4] dark:bg-[#303134] flex items-center justify-center flex-shrink-0 text-[10px]">
            🌐
          </div>
          <span className="truncate">{siteUrl} › blog › {slug || "my-post-slug"}</span>
        </div>

        {/* Title Link */}
        <h3 className="text-[#1a0dab] dark:text-[#8ab4f8] text-xl font-sans hover:underline cursor-pointer leading-[1.3] truncate max-w-[580px]">
          {serpPreview.title.display || "Please enter a page title..."}
        </h3>

        {/* Description Text */}
        <p className="text-[#4d5156] dark:text-[#bdc1c6] text-[14px] font-sans leading-[1.58] max-w-[600px] break-words">
          {serpPreview.description.display || "Provide a meta description meta tag to describe the content summary..."}
        </p>
      </div>

      {/* Responsive Pixel Metric Progress Bars */}
      <div className="space-y-4 pt-2 text-xs">
        {/* Title progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between font-mono text-[10px]">
            <span className="text-muted-foreground uppercase">Title Width</span>
            <span className={`${serpPreview.title.isTruncated ? "text-red-500 font-bold" : "text-muted-foreground"}`}>
              {serpPreview.title.widthPx}px / {serpPreview.title.maxPx}px
            </span>
          </div>
          <div className="w-full h-1.5 bg-muted rounded-none overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                serpPreview.title.isTruncated ? "bg-red-500" : serpPreview.title.widthPx > 350 ? "bg-green-500" : "bg-yellow-500"
              }`}
              style={{ width: `${serpPreview.title.percentage}%` }}
            />
          </div>
          {serpPreview.title.isTruncated && (
            <p className="text-[10px] text-red-500 font-medium">⚠️ Title will truncate in Google results. Shorten it.</p>
          )}
        </div>

        {/* Description progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between font-mono text-[10px]">
            <span className="text-muted-foreground uppercase">Description Width</span>
            <span className={`${serpPreview.description.isTruncated ? "text-red-500 font-bold" : "text-muted-foreground"}`}>
              {serpPreview.description.widthPx}px / {serpPreview.description.maxPx}px
            </span>
          </div>
          <div className="w-full h-1.5 bg-muted rounded-none overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                serpPreview.description.isTruncated ? "bg-red-500" : serpPreview.description.widthPx > 600 ? "bg-green-500" : "bg-yellow-500"
              }`}
              style={{ width: `${serpPreview.description.percentage}%` }}
            />
          </div>
          {serpPreview.description.isTruncated && (
            <p className="text-[10px] text-red-500 font-medium">⚠️ Description is too long and will display cut off.</p>
          )}
        </div>
      </div>
    </div>
  );
};
