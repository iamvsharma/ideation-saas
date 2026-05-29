import React, { useState, useEffect } from "react";
import { useSeoStore } from "../store/seoStore";
import { Code, RefreshCw, AlertCircle, CheckCircle } from "lucide-react";

export const SchemaEditor: React.FC = () => {
  const { jsonLdSchema, isGeneratingSchema, generateSchemaAI, updateField } = useSeoStore();
  const [schemaText, setSchemaText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (jsonLdSchema) {
      setSchemaText(JSON.stringify(jsonLdSchema, null, 2));
      setError(null);
    } else {
      setSchemaText("");
    }
  }, [jsonLdSchema]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setSchemaText(val);
    setSuccess(false);

    if (!val.trim()) {
      setError(null);
      return;
    }

    try {
      const parsed = JSON.parse(val);
      if (!parsed["@context"]) {
        setError("Missing '@context' parameter (usually 'https://schema.org').");
      } else {
        setError(null);
      }
    } catch (err: any) {
      setError(`Invalid JSON syntax: ${err.message}`);
    }
  };

  const handleApply = () => {
    if (error || !schemaText.trim()) return;
    try {
      const parsed = JSON.parse(schemaText);
      // We don't have a direct "jsonLdSchema" field in updateField typing
      // but we can update it in the store directly using a helper action or local dispatch
      useSeoStore.setState({ jsonLdSchema: parsed });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      setError("Failed to apply. Check JSON structure.");
    }
  };

  const handlePreset = (type: "article" | "faq" | "org") => {
    let preset: any = {};
    if (type === "article") {
      preset = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": "My Schema Post Heading",
        "datePublished": new Date().toISOString().split("T")[0],
        "author": {
          "@type": "Person",
          "name": "Author Name"
        }
      };
    } else if (type === "faq") {
      preset = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is SEO A/B Testing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It is the process of testing different metadata elements to see which performs better."
            }
          }
        ]
      };
    } else {
      preset = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Ideation SaaS",
        "url": "https://ideation-saas.com",
        "logo": "https://ideation-saas.com/logo.png"
      };
    }
    useSeoStore.setState({ jsonLdSchema: preset });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">JSON-LD Schema Graph</h4>
        <div className="flex gap-1.5">
          <button
            onClick={() => handlePreset("article")}
            className="text-[10px] bg-muted hover:bg-muted/80 px-2 py-0.5 font-sans rounded-none"
          >
            + Article
          </button>
          <button
            onClick={() => handlePreset("faq")}
            className="text-[10px] bg-muted hover:bg-muted/80 px-2 py-0.5 font-sans rounded-none"
          >
            + FAQ
          </button>
        </div>
      </div>

      {/* Code Textarea editor */}
      <div className="relative">
        <textarea
          value={schemaText}
          onChange={handleTextChange}
          placeholder="Paste or write your structured JSON-LD schema markup here..."
          className="w-full h-64 p-3 bg-[#1e1e1e] text-[#d4d4d4] font-mono text-[11px] border border-border/80 outline-none focus:border-primary/40 resize-y rounded-none"
        />
        {isGeneratingSchema && (
          <div className="absolute inset-0 bg-background/70 flex flex-col items-center justify-center space-y-2 text-xs">
            <RefreshCw className="w-5 h-5 text-primary animate-spin" />
            <span className="text-muted-foreground">Compiling AI Schema Graph...</span>
          </div>
        )}
      </div>

      {/* Validation banners */}
      {error && (
        <div className="flex items-center gap-2 p-2.5 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-none">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 p-2.5 bg-green-500/10 border border-green-500/20 text-green-500 text-xs rounded-none">
          <CheckCircle className="w-4 h-4 flex-shrink-0" />
          <span>Schema changes applied to metadata.</span>
        </div>
      )}

      {/* Footer controls */}
      <div className="flex gap-2">
        <button
          onClick={generateSchemaAI}
          disabled={isGeneratingSchema}
          className="flex-1 flex items-center justify-center gap-1.5 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 py-2 text-xs font-medium cursor-pointer transition-colors duration-150 rounded-none disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Code className="w-3.5 h-3.5" />
          <span>AI Generate Graph</span>
        </button>
        
        <button
          onClick={handleApply}
          disabled={!!error || !schemaText.trim()}
          className="bg-foreground text-background hover:bg-foreground/90 px-4 py-2 text-xs font-semibold cursor-pointer transition-colors duration-150 rounded-none disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Apply Schema
        </button>
      </div>
    </div>
  );
};
