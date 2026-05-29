import { NextRequest, NextResponse } from 'next/server';
import { generateStartupIdeas } from '@/lib/openrouter';
import { saveIdea } from '@/lib/db';
import { auth } from '@/lib/auth/server';
import { checkRateLimit } from '@/lib/ratelimit';
import { trackTelemetryEvent, trackTelemetryError } from '@/lib/telemetry';

export async function POST(req: NextRequest) {
  const startTime = performance.now();
  let sanitizedPrompt = "unknown_prompt";
  let userIdString = "anonymous";

  try {
    // 1. Guard endpoint with strict sliding token-bucket rate limiting
    const rateLimit = await checkRateLimit(req, 10, 60);
    
    if (!rateLimit.success) {
      return NextResponse.json(
        { error: 'Too many conceptual generation requests. Please try again later.' },
        { 
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateLimit.limit.toString(),
            'X-RateLimit-Remaining': rateLimit.remaining.toString(),
            'X-RateLimit-Reset': rateLimit.reset.toString(),
          }
        }
      );
    }

    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    sanitizedPrompt = prompt.slice(0, 1000); // Sanitize buffer size constraints

    // Get session using Neon Auth
    const { data: session } = await auth.getSession();
    const userId = session?.user?.id || null;
    if (userId) userIdString = userId;

    // Trace: Request pipeline activation
    trackTelemetryEvent("ai_request_started", {
      prompt_length: sanitizedPrompt.length,
      provider: "openrouter",
    });

    const result = await generateStartupIdeas(prompt);
    const latency = performance.now() - startTime;

    // Trace: Pipeline compilation success
    trackTelemetryEvent("ai_request_success", {
      latency_ms: Math.round(latency),
      status: 200,
      tokens: result ? JSON.stringify(result).length : 0,
    });

    // Save to DB in background
    await saveIdea(userId, prompt, result);

    // Append successful rate limit remaining telemetry headers to API response
    const response = NextResponse.json(result);
    response.headers.set('X-RateLimit-Limit', rateLimit.limit.toString());
    response.headers.set('X-RateLimit-Remaining', rateLimit.remaining.toString());
    response.headers.set('X-RateLimit-Reset', rateLimit.reset.toString());
    
    return response;
  } catch (error: any) {
    const latency = performance.now() - startTime;
    console.error('API Error:', error);

    // Propagate Pipeline Failure metrics directly to global Observability tools
    trackTelemetryError(error, {
      userId: userIdString,
      action: "ai_pipeline",
      tags: { pipeline_stage: "generation_call", status_code: "500" },
      extra: { prompt: sanitizedPrompt, latency_ms: Math.round(latency) },
    });

    trackTelemetryEvent("ai_request_failed", {
      latency_ms: Math.round(latency),
      error_type: error?.name || "PipelineError",
      status: 500,
    });

    return NextResponse.json(
      { error: error?.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
