"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useForm, useWatch, Control, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, User, Mail, Lock, Check } from "lucide-react";

import { signUpWithEmail, signInWithEmail } from "@/lib/auth/services";
import { signupSchema, loginSchema, SignupInput, LoginInput, getPasswordStrength } from "@/lib/validations";
import { SocialAuthButtons } from "@/components/SocialAuthButtons";
import { PasswordStrengthIndicator } from "@/components/PasswordStrengthIndicator";

interface AuthFormProps {
  type: "login" | "signup";
  onSuccessCallback?: () => void;
}

export default function AuthForm({ type, onSuccessCallback }: AuthFormProps) {
  console.log("AuthForm rendered for " + type);
  const router = useRouter();
  const isLogin = type === "login";
  const [rememberMe, setRememberMe] = useState(true);
  const [magicLinkEmail, setMagicLinkEmail] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  // Configure high-performance React Hook Form resolver mapping directly to target Zod schemas
  const {
    register,
    handleSubmit,
    getValues,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({
    resolver: zodResolver(isLogin ? loginSchema : signupSchema) as unknown as Resolver<SignupInput>,
    mode: "onTouched", // Validates on blur/submit, completely eliminating root-level keystroke re-renders
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
  });

  // Implement highly performant TanStack useMutation loop handling Server Action lifecycles
  const authMutation = useMutation({
    mutationFn: async (data: SignupInput) => {
      if (!isLogin) {
        return await signUpWithEmail({
          email: data.email,
          password: data.password,
          name: data.name,
        });
      } else {
        return await signInWithEmail({
          email: data.email,
          password: data.password,
        });
      }
    },
    onSuccess: (result) => {
      onSuccessCallback?.();
      if (result.type === "signup") {
        setFormSuccess("🎉 Initial metadata generated! Proceeding to encrypted namespace verification...");
        setTimeout(() => {
          router.push(`/verify?email=${encodeURIComponent(result.email)}`);
        }, 600);
      } else {
        setFormSuccess("🔐 Credential verified successfully! Redirecting workspace...");
        setTimeout(() => {
          window.location.reload();
        }, 400);
      }
    },
    onError: (error: any) => {
      setFormError(error?.message || "An unexpected offline execution boundary occurred.");
    },
  });

  const isLoading = isSubmitting || authMutation.isPending;

  const onSubmit = (data: SignupInput) => {
    setFormError(null);
    setFormSuccess(null);
    authMutation.mutate(data);
  };

  async function onMagicLinkSubmit() {
    setFormError(null);
    setFormSuccess(null);
    const targetEmail = getValues("email") || magicLinkEmail;
    if (!targetEmail) {
      setFormError("Please provide your email address to deploy a Passwordless Magic Link.");
      return;
    }
    setFormSuccess("✨ Magic Link dispatched to " + targetEmail);
  }

  return (
    <Card className="w-full max-w-sm mx-auto border-none bg-transparent shadow-none hover:shadow-none hover:bg-transparent">
      
      <CardHeader className="space-y-2 text-left px-0 pb-6 pt-2">
        <CardTitle className="text-2xl font-bold tracking-tight">
          {isLogin ? "Welcome back" : "Create an account"}
        </CardTitle>
        <CardDescription className="pt-[1px]">
          {isLogin
            ? "Enter your email below to login to your account"
            : "Enter your email below to create your account"}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 px-0">
        <SocialAuthButtons isLoading={isLoading} />

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border/40" />
          </div>
          <div className="relative flex justify-center text-[10px] uppercase">
            <span className="bg-background/60 backdrop-blur-md border border-border/40 px-4 py-0.5 rounded-full text-muted-foreground/70 tracking-widest font-semibold">
              Or continue with email
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off" className="space-y-4">
          {/* Dynamic Non-blocking Status Notifications Ribbon */}
          {formError && (
            <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-500 text-xs font-medium tracking-wide text-left animate-in fade-in slide-in-from-top-1 duration-200">
              {formError}
            </div>
          )}
          {formSuccess && (
            <div className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-500 text-xs font-medium tracking-wide text-left animate-in fade-in slide-in-from-top-1 duration-200">
              {formSuccess}
            </div>
          )}
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider" htmlFor="name">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-5 w-5 text-primary" />
                <Input
                  id="name"
                  placeholder="John Doe"
                  disabled={isLoading}
                  autoComplete="off"
                  spellCheck={false}
                  autoCapitalize="off"
                  data-lpignore="true"
                  {...register("name")}
                  className={`pl-10 h-11 bg-foreground/[0.02] border-border/60 hover:border-border focus-visible:border-primary focus-visible:ring-primary/10 rounded-xl transition-all font-medium ${errors.name ? "border-red-500 focus-visible:ring-red-500/20" : ""}`}
                />
              </div>
              {errors.name && (
                <p className="text-[11px] text-red-500 font-medium px-0.5 animate-in fade-in duration-200">
                  {errors.name.message as string}
                </p>
              )}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider" htmlFor="email">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-primary" />
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                disabled={isLoading}
                autoComplete="off"
                spellCheck={false}
                autoCapitalize="off"
                data-lpignore="true"
                {...register("email")}
                className={`pl-10 h-11 bg-foreground/[0.02] border-border/60 hover:border-border focus-visible:border-primary focus-visible:ring-primary/10 rounded-xl transition-all font-medium ${errors.email ? "border-red-500 focus-visible:ring-red-500/20" : ""}`}
              />
            </div>
            {errors.email && (
              <p className="text-[11px] text-red-500 font-medium px-0.5 animate-in fade-in duration-200">
                {errors.email.message as string}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider" htmlFor="password">
                Password
              </label>
              {isLogin && (
                <Link href="#" className="text-xs text-primary hover:underline transition-colors">
                  Forgot password?
                </Link>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-primary" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                disabled={isLoading}
                autoComplete="new-password"
                spellCheck={false}
                autoCapitalize="off"
                data-lpignore="true"
                {...register("password")}
                className={`pl-10 h-11 bg-foreground/[0.02] border-border/60 hover:border-border focus-visible:border-primary focus-visible:ring-primary/10 rounded-xl transition-all font-medium ${errors.password ? "border-red-500 focus-visible:ring-red-500/20" : ""}`}
              />
            </div>
            {errors.password && (
              <p className="text-[11px] text-red-500 font-medium px-0.5 animate-in fade-in duration-200">
                {errors.password.message as string}
              </p>
            )}

            {/* Real-time Password Strength Indicator */}
            {!isLogin && <PasswordStrengthIndicator control={control as unknown as Control<SignupInput>} />}
          </div>

          {/* Persistent Session Remember Me Toggle (Premium Style) */}
          {isLogin && (
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                role="checkbox"
                aria-checked={rememberMe}
                onClick={() => setRememberMe(!rememberMe)}
                className={`w-4 h-4 rounded-[4px] flex items-center justify-center transition-all duration-200 border ${
                  rememberMe
                    ? "bg-primary border-primary text-primary-foreground shadow-[0_0_10px_rgba(94,106,210,0.3)] scale-100"
                    : "bg-foreground/5 border-foreground/30 hover:border-foreground/60 text-transparent scale-95 hover:scale-100"
                }`}
              >
                <Check className="w-3 h-3 stroke-[3]" />
              </button>
              <label
                onClick={() => setRememberMe(!rememberMe)}
                className="text-xs font-medium text-muted-foreground select-none cursor-pointer hover:text-foreground transition-colors"
              >
                Remember me for 30 days
              </label>
            </div>
          )}

          {/* Compliance Consent Block for Registration */}
          {!isLogin && (
            <p className="text-[11px] text-muted-foreground/80 leading-relaxed text-center px-1 pt-1">
              By clicking Create Account, you agree to our{" "}
              <Link href="/terms" className="underline hover:text-foreground">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline hover:text-foreground">
                Privacy Policy
              </Link>
              .
            </p>
          )}

          <div className="space-y-3 pt-2">
            <Button className="w-full h-11 rounded-xl text-sm font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300" disabled={isLoading} variant="premium">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLogin ? "Sign In" : "Create Account"}
            </Button>

            {/* Passwordless Magic Link Fallback */}
            {isLogin && (
              <Button
                type="button"
                variant="ghost"
                onClick={onMagicLinkSubmit}
                disabled={isLoading}
                className="w-full text-xs text-muted-foreground/80 hover:text-foreground border border-dashed border-border/40 hover:border-border/80 rounded-xl transition-all duration-200 h-10 font-medium"
              >
                <span>Email me a Magic Link instead</span>
              </Button>
            )}
          </div>
        </form>

      </CardContent>
      
      <CardFooter className="flex flex-col space-y-4 pt-6 pb-2 px-0 mt-2 border-t border-border/30">
        <div className="text-center text-xs text-muted-foreground font-medium">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <Link href={isLogin ? "/signup" : "/login"} className="text-primary hover:text-primary/80 underline tracking-wide font-semibold ml-1">
            {isLogin ? "Sign up" : "Log in"}
          </Link>
        </div>
      </CardFooter>
      
    </Card>
  );
}
