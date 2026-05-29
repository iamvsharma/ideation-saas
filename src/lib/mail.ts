import { Resend } from "resend";

// Initialized conditionally to support zero-config offline workspace reviews
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendWelcomeEmail(email: string, name: string, company?: string) {
  const companyString = company ? ` for ${company}` : "";

  if (!resend) {
    // Console fallback logger mapping delivery parameters natively during offline dry runs
    console.log(`✉️ [Resend Delivery Intercepted]: Welcome HTML dispatched to ${email}`, {
      subject: `Welcome to Ideator Enterprise Synthesis${companyString}`,
      to: email,
      name,
    });
    return { success: true, simulated: true };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "onboarding@ideator-synthesis.com",
      to: email,
      subject: `Welcome to Ideator Continuous Synthesis${companyString} 🚀`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; color: #1a1a1a;">
          <div style="text-align: center; margin-bottom: 32px;">
            <span style="background-color: #5e6ad2; color: #ffffff; padding: 8px 16px; border-radius: 6px; font-weight: bold; font-size: 14px;">
              Ideator Enterprise Engine
            </span>
          </div>
          <h1 style="font-size: 24px; font-weight: bold; margin-bottom: 16px; color: #111111;">
            Welcome to the Sovereign Namespace, ${name}!
          </h1>
          <p style="font-size: 16px; line-height: 1.6; color: #444444; margin-bottom: 24px;">
            Your isolated multi-agent conceptual parameters have been fully initialized inside our high-performance serverless storage arrays. You can now execute persistent generative workflows backed by real-time hardware tracing.
          </p>
          <div style="background-color: #f8f9fa; border: 1px solid #e9ecef; border-radius: 8px; padding: 20px; margin-bottom: 24px;">
            <p style="margin: 0; font-size: 14px; color: #666666; line-height: 1.5;">
              <strong>Workspace Controller Identity:</strong> ${email}<br/>
              <strong>Organization Pool:</strong> ${company || "Independent Sovereign"}<br/>
              <strong>Compute Infrastructure Plan:</strong> Zero-Touch High Throughput Trial
            </p>
          </div>
          <p style="font-size: 14px; color: #888888; text-align: center; border-top: 1px solid #eeeeee; padding-top: 16px; margin-top: 32px;">
            Securely routed via Resend Core delivery layers. Reply to coordinate automated workspace scaling metrics.
          </p>
        </div>
      `,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, id: data?.id };
  } catch (error: any) {
    console.error("Failed to execute transactional Resend welcome delivery dispatch:", error);
    return { success: false, error: error?.message };
  }
}
