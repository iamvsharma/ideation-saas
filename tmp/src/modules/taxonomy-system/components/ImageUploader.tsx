import React, { useState, useRef } from "react";
import { Upload, X, Link, Image as ImageIcon, Eye, Crop } from "lucide-react";

export interface ImageUploaderProps {
  value?: string;
  onUpload: (file: File) => void;
  onRemove: () => void;
  onChangeUrl?: (url: string) => void;
  aspectRatio?: "21/9" | "16/9" | "4/3" | "1/1";
  className?: string;
}

/**
 * Premium, Controlled presentational Image Uploader Component.
 * Supports file drag & drop, remote image URLs, visual hover states, 
 * and strict presentational decoupling (no upload APIs or local storage).
 */
export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onUpload,
  onRemove,
  onChangeUrl,
  aspectRatio = "21/9",
  className = ""
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlValue, setUrlValue] = useState("");
  const [objectFit, setObjectFit] = useState<"cover" | "contain">("cover");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Aspect ratio helper CSS class resolvers
  const ratioClasses = {
    "21/9": "aspect-[21/9]",
    "16/9": "aspect-[16/9]",
    "4/3": "aspect-[4/3]",
    "1/1": "aspect-[1/1]"
  }[aspectRatio];

  // Drag & drop state handlers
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
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("image/")) {
        onUpload(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files[0]);
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (urlValue.trim() && onChangeUrl) {
      onChangeUrl(urlValue.trim());
      setUrlValue("");
      setShowUrlInput(false);
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {value ? (
        /* FILLED STATE: Image Preview with hover controls */
        <div 
          className={`relative w-full rounded-lg overflow-hidden border border-zinc-800 bg-zinc-950 group transition-all duration-300 ${ratioClasses}`}
        >
          {/* Blurred Background if in contain/fit mode */}
          {objectFit === "contain" && (
            <img 
              src={value} 
              alt="Blurred background cover" 
              className="absolute inset-0 w-full h-full object-cover blur-xl opacity-40 scale-110 pointer-events-none select-none"
            />
          )}

          {/* Main preview image */}
          <img 
            src={value} 
            alt="Uploaded content preview" 
            className={`w-full h-full transition-all duration-500 group-hover:scale-[1.02] ${
              objectFit === "cover" ? "object-cover" : "object-contain relative z-10"
            }`}
          />

          {/* Premium Hover Actions Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity duration-200 z-20">
            {/* Toggle Fit/Fill (Contain/Cover) option */}
            <button
              type="button"
              onClick={() => setObjectFit(objectFit === "cover" ? "contain" : "cover")}
              className="flex items-center gap-1.5 px-3 py-2 bg-zinc-900 border border-zinc-850 hover:border-zinc-700 text-xs text-zinc-300 hover:text-zinc-100 rounded-md transition-all scale-95 group-hover:scale-100 duration-200"
            >
              <Crop className="w-3.5 h-3.5" />
              <span>{objectFit === "cover" ? "Show Full (Fit)" : "Fill Frame (Crop)"}</span>
            </button>

            {/* Change image / file click trigger */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-2 bg-zinc-900 border border-zinc-850 hover:border-zinc-700 text-xs text-zinc-300 hover:text-zinc-100 rounded-md transition-all scale-95 group-hover:scale-100 duration-200"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Replace File</span>
            </button>

            {/* Remove / Trash action */}
            <button
              type="button"
              onClick={onRemove}
              className="flex items-center justify-center p-2 bg-rose-500/20 border border-rose-500/35 hover:bg-rose-500 text-rose-300 hover:text-white rounded-md transition-all scale-95 group-hover:scale-100 duration-200"
              title="Remove image"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick status badge */}
          <div className="absolute top-3 left-3 px-2 py-1 bg-black/65 border border-zinc-800/80 rounded-md text-[10px] text-zinc-400 font-medium backdrop-blur-sm flex items-center gap-1.5 select-none pointer-events-none z-20">
            <Eye className="w-3 h-3 text-emerald-500" />
            <span>SEO Asset Linked</span>
          </div>
        </div>
      ) : (
        /* EMPTY STATE: Drag & Drop zone */
        <div 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => {
            if (!showUrlInput) fileInputRef.current?.click();
          }}
          className={`w-full rounded-lg border border-dashed flex flex-col items-center justify-center p-6 transition-all duration-300 cursor-pointer ${
            isDragOver 
              ? "border-emerald-500/50 bg-emerald-500/5" 
              : "border-zinc-800 hover:border-zinc-700 bg-zinc-950/40 hover:bg-zinc-950/70"
          } ${ratioClasses}`}
        >
          {!showUrlInput ? (
            <div className="flex flex-col items-center text-center animate-fadeIn">
              <div className="p-3 bg-zinc-900/60 border border-zinc-850 rounded-xl mb-3 text-zinc-400">
                <Upload className="w-5 h-5" />
              </div>
              <p className="text-xs text-zinc-300 font-medium">
                Drag and drop image, or <span className="text-amber-400 font-bold hover:underline">browse</span>
              </p>
              <p className="text-[10px] text-zinc-600 mt-1 select-none">
                Supports PNG, JPEG, WEBP ({aspectRatio} recommended)
              </p>

              {/* URL Import Trigger */}
              {onChangeUrl && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowUrlInput(true);
                  }}
                  className="flex items-center gap-1.5 mt-4 text-[10px] text-zinc-500 hover:text-zinc-300 border border-zinc-900 bg-zinc-950 hover:bg-zinc-900 px-2 py-1 rounded transition-colors"
                >
                  <Link className="w-3 h-3" />
                  <span>Link from URL</span>
                </button>
              )}
            </div>
          ) : (
            /* URL Input Form Area */
            <form 
              onSubmit={handleUrlSubmit}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm px-4 flex flex-col items-center text-center animate-scaleUp"
            >
              <div className="p-2.5 bg-zinc-900/60 border border-zinc-850 rounded-xl mb-3 text-zinc-400">
                <ImageIcon className="w-4 h-4" />
              </div>
              <p className="text-xs text-zinc-300 font-medium mb-3">
                Import image from web URL
              </p>
              
              <div className="flex w-full gap-1.5">
                <input
                  type="url"
                  required
                  placeholder="https://example.com/image.png"
                  value={urlValue}
                  onChange={e => setUrlValue(e.target.value)}
                  className="flex-1 bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-xs text-zinc-350 outline-none focus:border-zinc-700 placeholder-zinc-700"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs rounded transition-all"
                >
                  Load
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowUrlInput(false);
                  setUrlValue("");
                }}
                className="mt-3.5 text-[10px] text-zinc-650 hover:text-zinc-400 transition-colors"
              >
                Back to file upload
              </button>
            </form>
          )}
        </div>
      )}

      {/* Hidden File Input Port */}
      <input 
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};

/* ============================================================================
 * EXTREMELY CLEAN INTEGRATION DEMO (FSD CONTAINER COMPONENT)
 * ============================================================================
 * 
 * import React from "react";
 * import { useMetadata } from "../hooks/use-metadata";
 * import { ImageUploader } from "./ImageUploader";
 * 
 * export const FeaturedImageContainer = ({ postId }: { postId: string }) => {
 *   const { metadata, updateMetadata } = useMetadata(postId, "user-123");
 * 
 *   const handleUpload = async (file: File) => {
 *     // Simulated upload process
 *     const fakeUrl = `https://storage.myplatform.com/assets/${file.name}`;
 *     updateMetadata({ featuredImage: fakeUrl });
 *   };
 * 
 *   return (
 *     <ImageUploader
 *       value={metadata.featuredImage}
 *       onUpload={handleUpload}
 *       onRemove={() => updateMetadata({ featuredImage: "" })}
 *       onChangeUrl={(url) => updateMetadata({ featuredImage: url })}
 *       aspectRatio="21/9"
 *     />
 *   );
 * };
 * ============================================================================
 */
