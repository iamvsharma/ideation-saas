/**
 * Mandatory Observability Abstraction Contract ensuring absolute separation 
 * from framework-specific or vendor-coupled tracing transports.
 */
export interface ILogger {
  info(context: string, message: string, meta?: Record<string, unknown>): void;
  warn(context: string, message: string, meta?: Record<string, unknown>): void;
  error(context: string, message: string, error?: unknown, meta?: Record<string, unknown>): void;
}

/**
 * Concrete Default Structured Console Logger mapping production-ready traces.
 */
export class StructuredConsoleLogger implements ILogger {
  info(context: string, message: string, meta?: Record<string, unknown>): void {
    console.info(JSON.stringify({ level: "INFO", timestamp: new Date().toISOString(), context, message, ...meta }));
  }

  warn(context: string, message: string, meta?: Record<string, unknown>): void {
    console.warn(JSON.stringify({ level: "WARN", timestamp: new Date().toISOString(), context, message, ...meta }));
  }

  error(context: string, message: string, error?: unknown, meta?: Record<string, unknown>): void {
    const errorTrace = error instanceof Error ? { errorMsg: error.message, stack: error.stack } : { rawError: String(error) };
    console.error(JSON.stringify({ level: "ERROR", timestamp: new Date().toISOString(), context, message, ...errorTrace, ...meta }));
  }
}
