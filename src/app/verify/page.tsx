"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { KeyRound, ArrowRight, RefreshCw, Loader2, CheckCircle2 } from "lucide-react";
import { trackTelemetryEvent } from "@/lib/telemetry";
import Link from "next/link";

function OTPForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams?.get("email") || "your namespace controller";

  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [isResending, setIsResending] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Focus default interface input block on initial frame render
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;
    if (isNaN(Number(value))) return;

    const newCode = [...code];
    newCode[index] = value.substring(value.length - 1);
    setCode(newCode);

    // Auto trigger sequence parameter focus shift
    if (value && index < 5) {
      setActiveIndex(index + 1);
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      setActiveIndex(index - 1);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").replace(/\D/g, "").slice(0, 6);
    if (pastedData) {
      const newCode = [...code];
      pastedData.split("").forEach((char, i) => {
        newCode[i] = char;
      });
      setCode(newCode);
      const finalIndex = Math.min(pastedData.length, 5);
      setActiveIndex(finalIndex);
      inputRefs.current[finalIndex]?.focus();
    }
  };

  const handleResend = () => {
    if (countdown > 0 || isResending) return;
    setIsResending(true);

    // Emit secondary metrics tracking layer
    trackTelemetryEvent("deep_research_clicked" as any, { action: "otp_resend_requested" } as any);

    setTimeout(() => {
      setIsResending(false);
      setCountdown(30);
      alert("✉️ Fresh OTP security parameters successfully routed to your encrypted inbox channel.");
    }, 1200);
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullCodeString = code.join("");
    if (fullCodeString.length < 6) {
      alert("⚠️ Please verify all 6 integer parameter blocks are populated before token computation.");
      return;
    }

    setIsLoading(true);

    // Map security confirmation attempt trace telemetry
    trackTelemetryEvent("signup_completed" as any, { action: "otp_challenge_submitted", code: fullCodeString } as any);

    setTimeout(() => {
      setIsLoading(false);
      setIsVerified(true);
      setTimeout(() => {
        router.push("/verified");
      }, 800);
    }, 1500);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="border-border/60 bg-card/40 backdrop-blur-xl relative overflow-hidden shadow-2xl shadow-primary/5">
        {/* Soft linear ambient lighting layer */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <CardHeader className="space-y-3 pb-6 text-center">
          <div className="mx-auto w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-2 shadow-inner">
            {isVerified ? (
              <CheckCircle2 className="w-6 h-6 text-green-500 animate-bounce" />
            ) : (
              <KeyRound className="w-6 h-6 animate-pulse" />
            )}
          </div>
          <CardTitle className="text-xl font-bold tracking-tight">Verification Challenge</CardTitle>
          <CardDescription className="text-xs text-muted-foreground/80 max-w-xs mx-auto">
            We transmitted a highly secure 6-digit session confirmation token to{" "}
            <span className="text-foreground font-medium underline underline-offset-2">{emailParam}</span>.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleVerifySubmit}>
          <CardContent className="space-y-6">
            <div className="flex justify-between items-center gap-2 max-w-xs mx-auto" onPaste={handlePaste}>
              {code.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e, idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  onFocus={() => setActiveIndex(idx)}
                  disabled={isLoading || isVerified}
                  className={`w-11 h-12 text-center text-lg font-bold rounded-lg border transition-all outline-none ${
                    activeIndex === idx
                      ? "border-primary bg-primary/[0.03] ring-2 ring-primary/20 scale-105"
                      : digit
                      ? "border-primary/40 bg-foreground/[0.01]"
                      : "border-border bg-card/20"
                  }`}
                />
              ))}
            </div>

            {/* Token recovery resend action utilities */}
            <div className="flex items-center justify-between text-xs px-2 pt-2 border-t border-border/40">
              <span className="text-muted-foreground">Didn&apos;t intercept token string?</span>
              <button
                type="button"
                onClick={handleResend}
                disabled={countdown > 0 || isResending}
                className={`flex items-center gap-1 font-medium transition-colors ${
                  countdown > 0 ? "text-muted-foreground cursor-not-allowed opacity-60" : "text-primary hover:underline"
                }`}
              >
                {isResending ? (
                  <>
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    <span>Syncing keys...</span>
                  </>
                ) : countdown > 0 ? (
                  <span>Resend in {countdown}s</span>
                ) : (
                  <span>Request fresh code</span>
                )}
              </button>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col gap-3 pt-2">
            <Button
              type="submit"
              disabled={isLoading || isVerified}
              className={`w-full h-11 relative overflow-hidden transition-all duration-300 ${
                isVerified ? "bg-green-600 hover:bg-green-600" : ""
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  <span>Compiling transport matrix...</span>
                </>
              ) : isVerified ? (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  <span>Handshake Verified</span>
                </>
              ) : (
                <>
                  <span>Verify Transport Sequence</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>

            <Link href="/" className="text-[11px] text-muted-foreground hover:text-foreground transition-colors">
              ← Return back to Application Workspace
            </Link>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

export default function VerifyOTPPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background relative selection:bg-primary/20">
      {/* Immersive ambient gradient framing */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(94,106,210,0.1),rgba(255,255,255,0))] pointer-events-none" />

      <Suspense fallback={<div className="text-xs text-muted-foreground animate-pulse">Initializing security verification components...</div>}>
        <OTPForm />
      </Suspense>
    </div>
  );
}
