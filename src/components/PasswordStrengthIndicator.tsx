"use client";

import { useWatch, Control } from "react-hook-form";
import { getPasswordStrength, SignupInput } from "@/lib/validations";

interface PasswordStrengthIndicatorProps {
  control: Control<SignupInput>;
}

/**
 * Isolated dynamic password strength visual layout rendering score updates reactively without triggering global form state reconciliations.
 */
export function PasswordStrengthIndicator({ control }: PasswordStrengthIndicatorProps) {
  const watchedPassword = useWatch({ control, name: "password" }) || "";
  const strengthScore = getPasswordStrength(watchedPassword);

  return (
    <div className="space-y-1.5 pt-1 animate-in fade-in duration-300">
      <div className="flex gap-1.5 h-1">
        <div
          className={`flex-1 rounded-full transition-all duration-300 ${
            watchedPassword.length > 0
              ? strengthScore >= 1
                ? "bg-red-500"
                : "bg-red-500/40"
              : "bg-border"
          }`}
        />
        <div
          className={`flex-1 rounded-full transition-all duration-300 ${
            strengthScore >= 2 ? "bg-amber-500" : "bg-border"
          }`}
        />
        <div
          className={`flex-1 rounded-full transition-all duration-300 ${
            strengthScore >= 3 ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" : "bg-border"
          }`}
        />
      </div>
      <div className="flex justify-between items-center text-[10px] text-muted-foreground px-0.5">
        <span>Password strength</span>
        <span className="font-medium">
          {strengthScore === 0 && "Enter password"}
          {strengthScore === 1 && <span className="text-red-500">Weak</span>}
          {strengthScore === 2 && <span className="text-amber-500">Good</span>}
          {strengthScore === 3 && <span className="text-emerald-500 font-semibold">Strong</span>}
        </span>
      </div>
    </div>
  );
}
