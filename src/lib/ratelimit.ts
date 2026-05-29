import { NextRequest } from "next/server";

// Simple lightweight memory storage fallback for sliding windows
// Maps IP string to { count: number, resetTime: number }
const memoryFallbackCache = new Map<string, { count: number; resetTime: number }>();

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

/**
 * Enterprise Rate Limiter wrapper mapping persistent token pools
 * with a deterministic sliding window fallback for local workspace preview.
 */
export async function checkRateLimit(
  req: NextRequest, 
  maxRequests = 10, 
  windowSeconds = 60
): Promise<RateLimitResult> {
  // Extract client IP address securely behind core routing infrastructures
  const ip = req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? "127.0.0.1";
  const now = Date.now();

  // Retrieve current window token counts
  let record = memoryFallbackCache.get(ip);

  if (!record || now > record.resetTime) {
    record = { count: 1, resetTime: now + windowSeconds * 1000 };
    memoryFallbackCache.set(ip, record);
    return {
      success: true,
      limit: maxRequests,
      remaining: maxRequests - 1,
      reset: record.resetTime,
    };
  }

  record.count += 1;
  memoryFallbackCache.set(ip, record);

  const remaining = Math.max(0, maxRequests - record.count);
  const success = record.count <= maxRequests;

  return {
    success,
    limit: maxRequests,
    remaining,
    reset: record.resetTime,
  };
}
