import React from "react";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Scale, FileText } from "lucide-react";

export const metadata = {
  title: "Terms of Service | Ideator Platform",
  description: "Enterprise Terms of Service and usage framework for the Ideator continuous synthesis platform.",
};

export default function TermsOfServicePage() {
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
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20">
            <Scale className="w-3.5 h-3.5" />
            <span>Legal Framework</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Terms of Service</h1>
          <p className="text-sm text-muted-foreground">
            Effective Date: May 12, 2026. Prior updates archived for workspace controllers.
          </p>
        </div>

        {/* Content Body */}
        <article className="prose prose-neutral dark:prose-invert max-w-none mt-10 space-y-8 text-sm md:text-base leading-relaxed text-muted-foreground/90">
          
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground tracking-tight flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              1. Welcome to Ideator Continuous Synthesis
            </h2>
            <p>
              By signing up for, accessing, or using the services provided by Ideator Inc. (&quot;we,&quot; &quot;our,&quot; or &quot;Platform&quot;), you agree to enter into a legally binding B2B multi-tenant master services agreement governed by these Terms of Service. If you are accepting on behalf of an incorporated entity, corporate venture studio, or academic laboratory, you represent and warrant that you maintain full corporate authority to bind said entity to these provisions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground tracking-tight flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              2. Multi-Tenant Enterprise Namespace &amp; Data Rights
            </h2>
            <p>
              Your enterprise user account acts as the sovereign operational identity for your multi-agent ideation workflows. As a root tenant workspace controller, you retain exclusive, untempered intellectual property rights to all text input datasets, programmatic criteria vectors, and generative business concepts curated inside your isolated sandbox database namespace.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li>You agree not to automate web scraping against core Platform endpoints without authenticated API access tokens.</li>
              <li>You agree to implement standard MFA challenges for workspace operators accessing elevated asset deletion models.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground tracking-tight">
              3. Service Level Agility &amp; Uptime Framework
            </h2>
            <p>
              We provision hardware-accelerated LLM pipeline connections backed by continuous telemetry tracking. While we aim for 99.9% scheduled infrastructure readiness, beta test suites, unannounced compute network congestion, and API deprecation windows may require temporary deployment queues. We hold no contingent liability for delayed conceptual token metrics.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground tracking-tight">
              4. Termination &amp; Offboarding Protocols
            </h2>
            <p>
              Either party reserves the operational option to dissolve this service alignment upon written telemetry dispatch. Upon workspace termination, we automatically execute a cryptographic purge protocol across all unpinned temporary vectors within 30 days, compliant with international B2B software engineering retention baselines.
            </p>
          </section>

        </article>

        {/* Action Re-Engagement Strip */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 bg-card/30 p-6 rounded-xl border border-border/40">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Ready to start building?</h3>
            <p className="text-xs text-muted-foreground">Return to the secure command bar to finalize authentication verification.</p>
          </div>
          <Link 
            href="/signup" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-medium px-4 py-2 rounded-lg transition-all active:scale-95 shadow-sm inline-flex items-center gap-1.5"
          >
            <span>Proceed to Registration</span>
            <ShieldCheck className="w-3.5 h-3.5" />
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
