import React from "react";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, Lock, Database, EyeOff, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Ideator Security Governance",
  description: "Comprehensive privacy strategy, data protection boundaries, and cookie telemetry frameworks for the Ideator continuous platform.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 selection:text-primary selection:rounded">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 pt-28 pb-20 mt-16">
        {/* Breadcrumb Navigation */}
        <Link 
          href="/signup" 
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors mb-8 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Registration</span>
        </Link>

        {/* Page Header */}
        <div className="space-y-3 border-b border-border pb-8">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-medium border border-emerald-500/20">
            <Lock className="w-3.5 h-3.5" />
            <span>Data Protection Framework</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">
            Strictly complying with GDPR, CCPA, and modern Zero-Touch infrastructure compliance schemas.
          </p>
        </div>

        {/* Content Body */}
        <article className="prose prose-neutral dark:prose-invert max-w-none mt-10 space-y-8 text-sm md:text-base leading-relaxed text-muted-foreground/90">
          
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground tracking-tight flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-500" />
              1. Information Collection &amp; Telemetry Scope
            </h2>
            <p>
              When you onboard into the Ideator Platform infrastructure, we collect designated registration vectors strictly limited to your verified corporate email, structural password hash tokens, and optional workspace metadata strings. We do not track personal consumer telemetry behavior outside standard authenticated workspace runtime actions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground tracking-tight flex items-center gap-2">
              <EyeOff className="w-4 h-4 text-emerald-500" />
              2. Compute Isolation &amp; LLM Pipeline Strictness
            </h2>
            <p>
              Your proprietary business configurations and generative model prompts are maintained inside strictly isolated database rows. We pledge under absolute cryptographic architecture that your input parameters are never used to train global public base LLM weights or disseminated to concurrent external SaaS tenants.
            </p>
            <div className="bg-card p-4 rounded-xl border border-border/60 text-xs text-muted-foreground space-y-2 mt-2">
              <div className="font-semibold text-foreground flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                <span>Zero-Retention Promise Enabled</span>
              </div>
              <p>
                Session state keys stored via cookies operate solely to authenticate active client viewports. Once expired or logged out, local machine tokens automatically zero out without server caching footprints.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground tracking-tight">
              3. Sub-Processors &amp; Third-Party Providers
            </h2>
            <p>
              To process secure telemetry workflows, we utilize cloud orchestration services (Vercel Core compute layers) and distributed storage backends (Neon serverless PostgreSQL pools). All partner infrastructures operate under direct contractual alignment enforcing SOC2 Type II security criteria.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground tracking-tight">
              4. Your Sovereign Data Rights
            </h2>
            <p>
              Under international statutes, you retain full operational autonomy to execute complete Data Subject Access Requests (DSAR), trigger programmatic profile export pipelines in valid machine-readable JSON schemas, or demand explicit hard deletion of persistent state metrics directly via the account management command bar.
            </p>
          </section>

        </article>

        {/* Action Re-Engagement Strip */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 bg-card/30 p-6 rounded-xl border border-border/40">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Secure Onboarding Verified</h3>
            <p className="text-xs text-muted-foreground">Return securely to complete your high-fidelity SaaS validation setup.</p>
          </div>
          <Link 
            href="/signup" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-medium px-4 py-2 rounded-lg transition-all active:scale-95 shadow-sm inline-flex items-center gap-1.5"
          >
            <span>Complete Registration</span>
            <Lock className="w-3.5 h-3.5" />
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
