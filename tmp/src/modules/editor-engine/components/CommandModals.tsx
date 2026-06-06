"use client";

import React, { useState, useRef, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { ActiveModalState, EditorInstance, PreviewData } from "..";

export interface CommandModalsProps {
  /**
   * Active modal trigger payload from the hook.
   */
  activeModal: ActiveModalState | null;

  /**
   * Resets active modal popup, dismissing overlay interactions.
   */
  closeModal: () => void;

  /**
   * Transactionally submits custom user inputs (e.g. upload images or validated urls),
   * inserting block content, resetting caret focus positions, and cleaning triggers.
   */
  submitModal: (data: any, editor: EditorInstance | null) => Promise<boolean>;

  /**
   * Target EditorInstance canvas to execute command block insertions against.
   */
  editor: EditorInstance | null;
}

/**
 * --- TASK 7.1: Modal Flow Components & TASK 7.3: Preview Before Insert ---
 * High-fidelity, premium, client-side React dialog suite representing CMS-grade modals
 * with dynamic live content previews.
 * 
 * Design Aesthetics:
 * 1. Deep Cosmic Dark Aesthetics - cosmic borders, sleek background glows, glassmorphism.
 * 2. Drag & Drop Previews - interactive drag files area and image aspect preview box.
 * 3. Validation Bounds Checking - YouTube/Twitter embeds structure validators.
 * 4. Task 7.3 Dynamic Live Preview Cards - renders dynamic preview thumbnails, descriptions,
 *    and titles immediately before user insert confirmation.
 */
export const CommandModals: React.FC<CommandModalsProps> = ({
  activeModal,
  closeModal,
  submitModal,
  editor
}) => {
  const [isMounted, setIsMounted] = useState(false);
  const [imageSrc, setImageSrc] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [embedUrl, setEmbedUrl] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [previewData, setPreviewData] = useState<PreviewData | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mount detection to safeguard Next.js client-side execution/hydration
  useEffect(() => {
    setIsMounted(true);
    if (!activeModal) {
      // Clear inputs when closed
      setImageSrc("");
      setImageAlt("");
      setEmbedUrl("");
      setErrorMessage("");
      setPreviewData(null);
      setStatus("idle");
    }
  }, [activeModal]);

  // Dynamic preview update listener
  useEffect(() => {
    if (!activeModal) return;

    const input = activeModal.type === "image-upload" ? imageSrc : embedUrl;
    if (!input || !activeModal.command.generatePreview) {
      setPreviewData(null);
      return;
    }

    // Resolve preview asynchronously
    try {
      const resolvedInput = activeModal.type === "embed-url" ? validateAndFormatUrl(input) : input;
      const res = activeModal.command.generatePreview(resolvedInput);
      Promise.resolve(res)
        .then((data) => {
          setPreviewData(data);
        })
        .catch((err) => {
          console.error("Preview generation failed:", err);
        });
    } catch {
      // Fail silently during active typing, clear active preview card
      setPreviewData(null);
    }
  }, [imageSrc, embedUrl, activeModal]);

  if (!isMounted || !activeModal) {
    return null;
  }

  // YouTube / general video URL match checking
  const validateAndFormatUrl = (rawUrl: string): string => {
    if (!rawUrl) {
      throw new Error("URL is required.");
    }
    // Standard URL format checking
    try {
      new URL(rawUrl);
    } catch {
      throw new Error("Invalid URL format. Please start with http:// or https://");
    }

    if (rawUrl.includes("youtube.com/watch") || rawUrl.includes("youtu.be")) {
      // Convert standard youtube URL to embed compatible source
      try {
        const urlObj = new URL(rawUrl);
        let videoId = "";
        if (rawUrl.includes("youtu.be")) {
          videoId = urlObj.pathname.slice(1);
        } else {
          videoId = urlObj.searchParams.get("v") || "";
        }
        if (videoId) {
          return `https://www.youtube.com/embed/${videoId}`;
        }
      } catch {
        // Fallback
      }
    }
    return rawUrl;
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImageSrc(event.target.result as string);
          setImageAlt(file.name.split(".")[0]);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setErrorMessage("Please drop a valid image file.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImageSrc(event.target.result as string);
          setImageAlt(file.name.split(".")[0]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageSrc) {
      setErrorMessage("Please upload or paste an image URL first.");
      return;
    }
    try {
      setStatus("loading");
      setErrorMessage("");
      const success = await submitModal({ src: imageSrc, alt: imageAlt }, editor);
      if (success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage("Insertion failed. Please verify the file is not corrupted.");
      }
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Failed to upload image. Please try again.");
    }
  };

  const handleEmbedSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setStatus("loading");
      setErrorMessage("");
      const formatted = validateAndFormatUrl(embedUrl);
      const success = await submitModal({ url: formatted }, editor);
      if (success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage("Embedding failed. Please verify the URL remains online.");
      }
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Failed to parse URL.");
    }
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-neutral-900 bg-neutral-950 p-6 shadow-2xl transition-all animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
          <h3 className="text-base font-semibold text-neutral-100 flex items-center gap-2">
            {activeModal.type === "image-upload" ? (
              <>🖼️ <span className="font-semibold">Upload Image Block</span></>
            ) : (
              <>🔗 <span className="font-semibold">Insert Web Embed</span></>
            )}
          </h3>
          <button
            onClick={closeModal}
            className="rounded-lg p-1 text-neutral-500 hover:bg-neutral-900 hover:text-neutral-200 transition"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="mt-4">
          {activeModal.type === "image-upload" && (
            <form onSubmit={handleImageSubmit} className="flex flex-col gap-4">
              {/* Drag Area */}
              <div
                onDragOver={status === "loading" ? undefined : handleDragOver}
                onDragLeave={status === "loading" ? undefined : handleDragLeave}
                onDrop={status === "loading" ? undefined : handleDrop}
                onClick={status === "loading" ? undefined : () => fileInputRef.current?.click()}
                className={`relative flex flex-col items-center justify-center border border-dashed rounded-xl p-8 cursor-pointer transition ${
                  isDragOver 
                    ? "border-indigo-500 bg-indigo-950/15" 
                    : "border-neutral-800 bg-neutral-950 hover:border-neutral-700"
                } ${status === "loading" ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  disabled={status === "loading"}
                  className="hidden"
                />

                {imageSrc ? (
                  <div className="w-full max-h-48 overflow-hidden rounded-lg border border-neutral-800">
                    <img 
                      src={imageSrc} 
                      alt="Aspect Preview" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-3xl text-neutral-600">📁</span>
                    <span className="text-sm font-medium text-neutral-300">
                      Drag & drop or <span className="text-indigo-400">browse file</span>
                    </span>
                    <span className="text-xs text-neutral-600">Supports PNG, JPG, GIF, WebP</span>
                  </div>
                )}
              </div>

              {/* Paste Image URL Fallback */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-neutral-400 font-medium">Or paste image web URL</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={imageSrc.startsWith("data:") ? "" : imageSrc}
                  disabled={status === "loading"}
                  onChange={(e) => setImageSrc(e.target.value)}
                  className="w-full rounded-lg border border-neutral-900 bg-neutral-950 px-3 py-2 text-sm text-neutral-200 placeholder-neutral-700 focus:border-indigo-500 focus:outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-neutral-400 font-medium">Alternative Text (SEO)</label>
                <input
                  type="text"
                  placeholder="Descriptive caption for seo context..."
                  value={imageAlt}
                  disabled={status === "loading"}
                  onChange={(e) => setImageAlt(e.target.value)}
                  className="w-full rounded-lg border border-neutral-900 bg-neutral-950 px-3 py-2 text-sm text-neutral-200 placeholder-neutral-700 focus:border-indigo-500 focus:outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {/* TASK 7.3 Preview Card */}
              {previewData && (
                <div className="overflow-hidden rounded-xl border border-neutral-900 bg-neutral-950/40 p-3.5 animate-in slide-in-from-bottom-2 duration-200">
                  <div className="text-[10px] uppercase tracking-wider text-indigo-400 font-bold mb-2">Live Content Preview</div>
                  <div className="flex gap-3">
                    {previewData.thumbnail && (
                      <div className="h-14 w-20 flex-shrink-0 overflow-hidden rounded border border-neutral-900 bg-black">
                        <img 
                          src={previewData.thumbnail} 
                          alt="Preview Thumbnail" 
                          className="h-full w-full object-cover" 
                        />
                      </div>
                    )}
                    <div className="flex flex-col justify-center">
                      <div className="text-xs font-semibold text-neutral-200">{previewData.title}</div>
                      {previewData.description && (
                        <div className="text-[10px] text-neutral-500 mt-0.5 line-clamp-2">{previewData.description}</div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className="text-xs text-red-500 font-medium">{errorMessage}</div>
              )}

              {/* Actions */}
              <div className="flex justify-end gap-2 border-t border-neutral-900 pt-4 mt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={status === "loading"}
                  className="rounded-lg px-4 py-2 text-xs font-semibold text-neutral-400 hover:bg-neutral-900 hover:text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition shadow-lg shadow-indigo-600/10 disabled:bg-indigo-700 disabled:opacity-80 flex items-center gap-1.5"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Uploading & Processing...
                    </>
                  ) : (
                    "Confirm & Insert Image"
                  )}
                </button>
              </div>
            </form>
          )}

          {activeModal.type === "embed-url" && (
            <form onSubmit={handleEmbedSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-neutral-400 font-medium">Web Resource / Embed URL</label>
                <input
                  type="text"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={embedUrl}
                  disabled={status === "loading"}
                  onChange={(e) => setEmbedUrl(e.target.value)}
                  className="w-full rounded-lg border border-neutral-900 bg-neutral-950 px-3 py-2 text-sm text-neutral-200 placeholder-neutral-700 focus:border-indigo-500 focus:outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span className="text-[10px] text-neutral-600">Supports YouTube clips, Twitter/X cards, CodePen screens.</span>
              </div>

              {/* TASK 7.3 Preview Card */}
              {previewData && (
                <div className="overflow-hidden rounded-xl border border-neutral-900 bg-neutral-950/40 p-3.5 animate-in slide-in-from-bottom-2 duration-200">
                  <div className="text-[10px] uppercase tracking-wider text-indigo-400 font-bold mb-2">Live Embed Preview</div>
                  <div className="flex gap-3">
                    {previewData.thumbnail && (
                      <div className="h-14 w-20 flex-shrink-0 overflow-hidden rounded border border-neutral-900 bg-black">
                        <img 
                          src={previewData.thumbnail} 
                          alt="Preview Thumbnail" 
                          className="h-full w-full object-cover" 
                        />
                      </div>
                    )}
                    <div className="flex flex-col justify-center">
                      <div className="text-xs font-semibold text-neutral-200">{previewData.title}</div>
                      {previewData.description && (
                        <div className="text-[10px] text-neutral-500 mt-0.5 line-clamp-2">{previewData.description}</div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className="text-xs text-red-500 font-medium">{errorMessage}</div>
              )}

              {/* Actions */}
              <div className="flex justify-end gap-2 border-t border-neutral-900 pt-4 mt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={status === "loading"}
                  className="rounded-lg px-4 py-2 text-xs font-semibold text-neutral-400 hover:bg-neutral-900 hover:text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition shadow-lg shadow-indigo-600/10 disabled:bg-indigo-700 disabled:opacity-80 flex items-center gap-1.5"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Connecting & Embedding...
                    </>
                  ) : (
                    "Confirm & Embed Content"
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
