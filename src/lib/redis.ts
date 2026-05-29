import Redis from "ioredis";

let redisClient: Redis | null = null;

export function getRedisClient(): Redis | null {
  if (typeof window !== "undefined") {
    // Prevent client-side rendering compilation issues
    return null;
  }

  const redisUrl = process.env.REDIS_URL;
  if (!redisUrl) {
    return null; // Gracefully fall back if Redis is not configured in current environment
  }

  if (!redisClient) {
    try {
      redisClient = new Redis(redisUrl, {
        maxRetriesPerRequest: null, // Required configuration for BullMQ integration
        enableReadyCheck: false,
      });
      console.log("[Redis] Connection pool successfully established.");
    } catch (err) {
      console.error("[Redis] Failed to initialize connection pool:", err);
      redisClient = null;
    }
  }

  return redisClient;
}
export default getRedisClient;
