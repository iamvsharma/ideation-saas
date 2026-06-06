export interface RetryOptions {
  /**
   * Maximum number of retry attempts before bubbling the final error up.
   * @default 3
   */
  maxRetries?: number;

  /**
   * Initial delay in milliseconds for backoff calculations.
   * @default 1000
   */
  initialDelay?: number;

  /**
   * Backoff exponential scaling factor.
   * @default 2
   */
  backoffFactor?: number;
}

/**
 * Executes an asynchronous task with exponential backoff reliability scheduling.
 * 
 * Complies with reliability engineering criteria:
 * 1. Resilient Async Wrappers - automatically schedules retries with backoff delays.
 * 2. Absolute Finite Loop Guard - bubbles up the final caught error strictly once attempt boundaries are crossed.
 * 3. Immediate Resolution Exit - avoids further scheduling the millisecond a transaction resolves.
 */
export async function withRetry<T>(
  fn: () => Promise<T> | T,
  options: RetryOptions = {}
): Promise<T> {
  const { maxRetries = 3, initialDelay = 1000, backoffFactor = 2 } = options;

  let attempt = 0;

  const executeAttempt = async (): Promise<T> => {
    try {
      return await fn();
    } catch (error) {
      attempt++;
      if (attempt > maxRetries) {
        throw error;
      }

      // Compute backoff delay (e.g. 1st: 1000ms, 2nd: 2000ms, 3rd: 4000ms)
      const delay = initialDelay * Math.pow(backoffFactor, attempt - 1);
      
      // Delay scheduling via a clean micro-task
      await new Promise((resolve) => setTimeout(resolve, delay));
      
      return executeAttempt();
    }
  };

  return executeAttempt();
}
