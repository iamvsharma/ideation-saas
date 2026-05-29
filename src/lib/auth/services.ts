import { authClient } from "@/lib/auth/client";
import { trackTelemetryEvent, identifyTelemetryUser } from "@/lib/telemetry";

export interface AuthPayload {
  email: string;
  password?: string;
  name?: string;
}

/**
 * Orchestrates native user registration workflows via the centralized client SDK adapter.
 */
export async function signUpWithEmail(data: AuthPayload) {
  const userIdCorrelation = data.email.toLowerCase().trim() || "anonymous_user";
  let providerErrorMessage: string | null = null;

  const res = await authClient.signUp.email(
    {
      email: data.email,
      password: data.password || "",
      name: data.name || "",
    },
    {
      onError: (ctx) => {
        console.log("Signup error", ctx.error.message);
        providerErrorMessage = ctx.error.message || "Registration failed.";
      },
    }
  );

  if (providerErrorMessage || res?.error) {
    const finalErrMsg = providerErrorMessage || res?.error?.message || "Could not register your account.";
    throw new Error(finalErrMsg);
  }

  // Correlate cross-platform user attributes securely
  identifyTelemetryUser(userIdCorrelation, {
    email: userIdCorrelation,
    plan: "free",
  });

  // Funnel Metric: Track Completed Registration conversion
  trackTelemetryEvent("signup_completed", {
    email: userIdCorrelation,
    plan: "free",
  });

  return { email: data.email, type: "signup" as const };
}

/**
 * Orchestrates native user session sign-in evaluations via the centralized client SDK adapter.
 */
export async function signInWithEmail(data: AuthPayload) {
  const userIdCorrelation = data.email.toLowerCase().trim() || "anonymous_user";
  let providerErrorMessage: string | null = null;

  const res = await authClient.signIn.email(
    {
      email: data.email,
      password: data.password || "",
    },
    {
      onError: (ctx) => {
        console.log("Login error", ctx.error.message);
        providerErrorMessage = ctx.error.message || "Invalid account credentials submitted.";
      },
    }
  );

  if (providerErrorMessage || res?.error) {
    const finalErrMsg = providerErrorMessage || res?.error?.message || "Invalid email or password combination.";
    throw new Error(finalErrMsg);
  }

  identifyTelemetryUser(userIdCorrelation, { email: userIdCorrelation, plan: "free" });
  trackTelemetryEvent("login_success", { email: userIdCorrelation });
  return { email: data.email, type: "login" as const };
}
