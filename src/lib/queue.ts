import { Queue, Worker, Job } from "bullmq";
import { getRedisClient } from "./redis";
import { revalidatePath } from "next/cache";

const redis = getRedisClient();

export const queueName = "seo-background-jobs";

// Instantiate the BullMQ Queue if Redis is active
export const seoQueue = redis 
  ? new Queue(queueName, { connection: redis as any }) 
  : null;

/**
 * Interface detailing structural properties of a queued SEO job.
 */
export interface SeoJobData {
  type: "revalidate" | "audit" | "sitemap";
  slug?: string;
  url?: string;
  pageId?: string;
}

/**
 * Worker handler to process background jobs.
 */
export async function processSeoJob(job: Job<SeoJobData>) {
  const { type, slug, url } = job.data;
  console.log(`[Queue Worker] Processing job ID ${job.id} of type "${type}"...`);

  switch (type) {
    case "revalidate":
      if (slug) {
        try {
          console.log(`[Queue Worker] Purging cache via revalidatePath for /blog/${slug}`);
          revalidatePath(`/blog/${slug}`);
          revalidatePath("/blog");
        } catch (err) {
          console.error(`[Queue Worker] Revalidation failed for slug "${slug}":`, err);
        }
      }
      break;

    case "sitemap":
      try {
        console.log("[Queue Worker] Refreshing sitemap cache references...");
        revalidatePath("/sitemap.xml");
      } catch (err) {
        console.error("[Queue Worker] Sitemap revalidation failed:", err);
      }
      break;

    case "audit":
      if (url) {
        console.log(`[Queue Worker] Starting simulated link audit and response trace on target: ${url}`);
        // Simulate crawling response times and finding broken anchor text elements
        const start = Date.now();
        try {
          const res = await fetch(url, { method: "HEAD", timeout: 8000 } as any);
          const responseTime = Date.now() - start;
          console.log(`[Queue Worker] Crawl complete: ${url} returned ${res.status} in ${responseTime}ms`);
        } catch (err) {
          console.error(`[Queue Worker] Simulated crawl audit failed for ${url}:`, err);
        }
      }
      break;

    default:
      console.warn(`[Queue Worker] Received unknown job type: ${type}`);
  }
}

// Instantiate the background worker in NodeJS process context if Redis is connected
let worker: Worker | null = null;
if (redis) {
  try {
    worker = new Worker(
      queueName,
      async (job: Job<SeoJobData>) => {
        await processSeoJob(job);
      },
      { connection: redis as any, concurrency: 2 }
    );
    
    worker.on("completed", (job) => {
      console.log(`[Queue Worker] Job ${job.id} completed successfully.`);
    });

    worker.on("failed", (job, err) => {
      console.error(`[Queue Worker] Job ${job?.id} failed:`, err);
    });
  } catch (err) {
    console.error("[Queue Worker] Failed to instantiate worker process:", err);
  }
}

export { worker as seoWorker };
