'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Search, Zap, Users, BarChart3, Target, DollarSign, FileText, ArrowRight, Activity, Database, Sparkles, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import PricingTable from './PricingTable';

/**
 * IDEASPARK SHOWCASE SECTION
 * 
 * A high-fidelity, light-themed landing page architecture extracted from the provided design.
 * Implements a clean, "Linear-style" aesthetic with focused CTAs and structural clarity.
 */
export default function IdeaSparkSection() {
  return (
    <section className="bg-background text-foreground py-32 overflow-hidden border-t border-border">
      <div className="max-w-[1400px] mx-auto px-6 space-y-32">
        
        {/* --- HERO SECTION --- */}
        {/* <div className="flex flex-col items-center text-center space-y-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20"
          >
            <Sparkles className="w-3 h-3" />
            <span>AI-Powered Ideation Engine</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-foreground max-w-4xl leading-[1.1]"
          >
            Discover profitable startup ideas <br />
            from <span className="text-blue-600">real market gaps.</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-xl max-w-2xl font-medium leading-relaxed"
          >
            We scan millions of conversations, reviews and market signals 
            to find ideas people actually need (and will pay for).
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="w-full max-w-3xl relative"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-blue-600/5 blur-2xl group-hover:bg-blue-600/10 transition-colors" />
              <div className="relative flex items-center p-2 bg-background border border-border rounded-2xl shadow-xl shadow-foreground/5">
                <Search className="w-6 h-6 text-slate-400 ml-4 shrink-0" />
                <input 
                  type="text" 
                  placeholder="Describe a problem, niche or industry you're interested in..."
                  className="flex-1 bg-transparent px-4 py-4 outline-none text-slate-900 placeholder:text-slate-400 font-medium"
                />
                <button className="bg-foreground text-background px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-all active:scale-95 shrink-0">
                  Generate Ideas
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center items-center gap-3 mt-8">
              <span className="text-slate-400 text-sm font-bold mr-2 uppercase tracking-widest">Try examples:</span>
              <ExampleTag label="AI in Healthcare" />
              <ExampleTag label="SaaS for SMBs" />
              <ExampleTag label="Remote Work Tools" />
              <ExampleTag label="Personal Finance" />
              <ExampleTag label="Creator Economy" />
            </div>
          </motion.div>
        </div> */}

        {/* --- STATS GRID --- */}
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatCard 
            icon={<Activity className="w-6 h-6 text-indigo-600" />} 
            val="10M+" 
            label="Data points scanned every day"
            bgColor="bg-indigo-50"
          />
          <StatCard 
            icon={<Database className="w-6 h-6 text-emerald-600" />} 
            val="50K+" 
            label="Real market gaps identified"
            bgColor="bg-emerald-50"
          />
          <StatCard 
            icon={<Users className="w-6 h-6 text-blue-600" />} 
            val="5K+" 
            label="Entrepreneurs building smarter"
            bgColor="bg-blue-50"
          />
          <StatCard 
            icon={<DollarSign className="w-6 h-6 text-orange-600" />} 
            val="$3M+" 
            label="Ideas validated by our users"
            bgColor="bg-orange-50"
          />
        </div> */}

        {/* --- FEATURES GRID --- */}
        {/* <div className="space-y-16">
          <div className="text-center">
            <h3 className="text-foreground font-bold text-2xl">Everything you need to find the right idea</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-12">
            <FeatureIcon icon={<BarChart3 className="w-5 h-5" />} label="Market Gap Analysis" sub="Find real problems people are complaining about." />
            <FeatureIcon icon={<Target className="w-5 h-5" />} label="Target Audience Insights" sub="Understand your ideal customers clearly." />
            <FeatureIcon icon={<DollarSign className="w-5 h-5" />} label="Monetization Ideas" sub="Explore multiple ways to make money." />
            <FeatureIcon icon={<Zap className="w-5 h-5" />} label="Competitor Insights" sub="See what's missing in existing solutions." />
            <FeatureIcon icon={<FileText className="w-5 h-5" />} label="Deep Idea Report" sub="Get a detailed report for the best ideas in seconds." />
          </div>
        </div> */}

        {/* --- HOW IT WORKS --- */}
        {/* <div className="space-y-20 py-10">
          <div className="text-center">
            <h3 className="text-foreground font-bold text-2xl uppercase tracking-widest text-[11px]">How it works</h3>
          </div>
          <div className="relative flex flex-col md:flex-row justify-between items-start gap-12">
            
            <div className="absolute top-6 left-0 w-full h-px bg-slate-100 hidden md:block z-0" />
            
            <Step number="1" title="Enter your niche" desc="Tell us a problem, niche or industry you're interested in." />
            <Step number="2" title="AI scans the market" desc="Our AI scans millions of data points, reviews, forums & more." />
            <Step number="3" title="Get profitable ideas" desc="Receive idea cards with market gaps, audience insights & monetization." />
            <Step number="4" title="Unlock deep report" desc="Get an in-depth report for the best ideas with one click." />
          </div>
        </div> */}

        {/* --- EXAMPLE IDEAS --- */}
        {/* <div className="space-y-16 pt-20">
          <div className="flex justify-between items-end">
            <h3 className="text-3xl font-bold text-foreground">Example ideas generated by IdeaSpark</h3>
            <button className="text-blue-600 text-sm font-bold flex items-center gap-2 hover:underline">
              View more examples <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <IdeaCard 
              icon={<Activity className="w-5 h-5 text-indigo-600" />}
              title="AI-Powered Therapy Assistant"
              tags={["Health Tech", "SaaS"]}
              desc="Affordable AI therapy copilot for emotional support and guidance."
              color="indigo"
            />
            <IdeaCard 
              icon={<Zap className="w-5 h-5 text-blue-600" />}
              title="Micro SaaS for Solopreneurs"
              tags={["SaaS", "No-Code"]}
              desc="All-in-one tools for solopreneurs to manage, track and grow."
              color="blue"
            />
            <IdeaCard 
              icon={<Database className="w-5 h-5 text-orange-600" />}
              title="Pet Care Marketplace"
              tags={["Pet Tech", "Marketplace"]}
              desc="Local pet sitting, walking and grooming services marketplace."
              color="orange"
            />
            <IdeaCard 
              icon={<Users className="w-5 h-5 text-purple-600" />}
              title="AI Study Companion"
              tags={["EdTech", "AI"]}
              desc="Personalized AI tutor for students to learn 10x faster."
              color="purple"
            />
            <IdeaCard 
              icon={<Zap className="w-5 h-5 text-emerald-600" />}
              title="Sustainable Fashion Rental"
              tags={["E-Commerce", "Rental"]}
              desc="Rent premium clothing and reduce fast fashion waste."
              color="emerald"
            />
          </div>
        </div> */}

        {/* --- TESTIMONIAL --- */}
        {/* <div className="bg-accent/50 border border-border rounded-[2.5rem] p-16 flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 space-y-10">
            <div className="w-12 h-12 bg-blue-600/10 rounded-full flex items-center justify-center">
              <span className="text-blue-600 text-2xl font-serif">“</span>
            </div>
            <p className="text-2xl font-medium text-foreground/80 leading-relaxed italic">
              IdeaSpark helped me find a real problem worth solving. 
              I validated my idea in just one weekend and quit my job 
              to build it full-time.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-200 rounded-full" />
              <div>
                <div className="font-bold text-slate-900">Arjun Sharma</div>
                <div className="text-sm text-slate-500">Founder, Famaly</div>
                <div className="flex text-orange-400 mt-1">
                  {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-8">
            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest text-center lg:text-right">Trusted by 5,000+ builders</div>
            <div className="flex flex-wrap justify-center lg:justify-end gap-10 grayscale opacity-40">
              <div className="font-black text-2xl">HubSpot</div>
              <div className="font-black text-2xl">airbnb</div>
              <div className="font-black text-2xl">Notion</div>
              <div className="font-black text-2xl">Canva</div>
              <div className="font-black text-2xl">Vercel</div>
            </div>
          </div>
        </div> */}

        {/* --- PRICING --- */}
        <PricingTable />

        {/* --- CTA BANNER --- */}
        {/* <div className="bg-blue-600 rounded-[3rem] p-16 md:p-24 text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-10 opacity-20">
             <Sparkles className="w-40 h-40 text-white" />
          </div>
          <div className="relative z-10 space-y-10">
            <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">
              Ready to find your next <br /> million-dollar idea?
            </h3>
            <p className="text-blue-100 text-lg md:text-xl font-medium">Join thousands of entrepreneurs building the future.</p>
            <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl text-lg font-bold hover:shadow-2xl transition-all active:scale-95 flex items-center gap-3 mx-auto">
              Get Started Free <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div> */}

        {/* --- FOOTER --- */}
        {/* <footer className="pt-32 pb-10 border-t border-slate-100 space-y-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                  <Zap className="w-5 h-5 fill-white" />
                </div>
                <span className="text-xl font-bold text-foreground">IdeaSpark</span>
              </div>
              <p className="text-muted-foreground font-medium max-w-sm leading-relaxed">
                AI-powered ideation engine that finds real market gaps and helps you build ideas people actually need.
              </p>
              <div className="flex gap-4">
                <SocialIcon icon={<Activity className="w-4 h-4" />} />
                <SocialIcon icon={<Users className="w-4 h-4" />} />
                <SocialIcon icon={<Target className="w-4 h-4" />} />
              </div>
            </div>
            <FooterColumn title="Product" links={["Features", "How it works", "Examples", "Pricing"]} />
            <FooterColumn title="Company" links={["About us", "Blog", "Careers", "Contact"]} />
            <FooterColumn title="Resources" links={["Help Center", "Guides", "Community", "Affiliates"]} />
            <div className="lg:col-span-2 space-y-6 lg:pl-10">
              <div className="text-sm font-bold text-foreground uppercase tracking-widest">Newsletter</div>
              <p className="text-sm text-slate-500 font-medium">Get tips on finding & validating profitable ideas.</p>
              <div className="flex p-1.5 bg-accent border border-border rounded-2xl">
                <input type="text" placeholder="Enter your email" className="flex-1 bg-transparent px-4 py-2 outline-none text-sm text-slate-900" />
                <button className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-xs text-muted-foreground font-medium">© 2024 IdeaSpark. All rights reserved.</div>
            <div className="flex gap-10">
              <button className="text-xs text-slate-400 font-medium hover:text-blue-600 transition-colors">Privacy Policy</button>
              <button className="text-xs text-slate-400 font-medium hover:text-blue-600 transition-colors">Terms of service</button>
            </div>
          </div>
        </footer> */}

      </div>
    </section>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="w-9 h-9 rounded-full bg-accent border border-border flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all cursor-pointer">
      {icon}
    </div>
  );
}

function FooterColumn({ title, links }: { title: string, links: string[] }) {
  return (
    <div className="space-y-6">
      <div className="text-sm font-bold text-foreground uppercase tracking-widest">{title}</div>
      <div className="flex flex-col gap-4">
        {links.map(l => (
          <button key={l} className="text-sm text-muted-foreground font-medium hover:text-primary transition-colors text-left">
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}

function IdeaCard({ icon, title, tags, desc, color }: { icon: React.ReactNode, title: string, tags: string[], desc: string, color: string }) {
  const colorMap: any = {
    indigo: "bg-indigo-50 text-indigo-600",
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    purple: "bg-purple-50 text-purple-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };
  
  return (
    <div className="bg-card border border-border rounded-3xl p-8 space-y-6 hover:shadow-xl transition-all group">
      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", colorMap[color])}>
        {icon}
      </div>
      <div className="space-y-4">
        <h4 className="text-lg font-bold text-foreground leading-tight">{title}</h4>
        <div className="flex gap-2">
          {tags.map(t => <span key={t} className="px-2 py-1 bg-slate-50 text-slate-400 text-[10px] font-bold rounded uppercase">{t}</span>)}
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
      </div>
      <div className="pt-4 border-t border-slate-50 flex items-center gap-2 text-emerald-600 text-[10px] font-bold uppercase tracking-wider">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        High Opportunity
      </div>
    </div>
  );
}


function ExampleTag({ label }: { label: string }) {
  return (
    <button className="px-4 py-1.5 rounded-full bg-slate-50 border border-slate-100 text-slate-600 text-xs font-bold hover:bg-slate-100 transition-colors">
      {label}
    </button>
  );
}

function StatCard({ icon, val, label, bgColor }: { icon: React.ReactNode, val: string, label: string, bgColor: string }) {
  return (
    <div className="flex items-center gap-6 p-8 bg-white border border-slate-50 rounded-3xl shadow-sm hover:shadow-md transition-all group">
      <div className={cn("w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", bgColor)}>
        {icon}
      </div>
      <div className="space-y-1">
        <div className="text-2xl font-bold text-slate-900 tracking-tight">{val}</div>
        <div className="text-xs font-medium text-slate-400 leading-tight">{label}</div>
      </div>
    </div>
  );
}

function FeatureIcon({ icon, label, sub }: { icon: React.ReactNode, label: string, sub: string }) {
  return (
    <div className="flex flex-col items-start gap-4 group">
      <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
        {icon}
      </div>
      <div className="space-y-2">
        <h4 className="text-sm font-bold text-slate-900 tracking-tight">{label}</h4>
        <p className="text-[11px] text-slate-400 font-medium leading-relaxed">{sub}</p>
      </div>
    </div>
  );
}

function Step({ number, title, desc }: { number: string, title: string, desc: string }) {
  return (
    <div className="flex flex-col items-start gap-6 relative z-10 max-w-[240px]">
      <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm shadow-sm">
        {number}
      </div>
      <div className="space-y-2">
        <h4 className="text-sm font-bold text-slate-900 tracking-tight">{title}</h4>
        <p className="text-[11px] text-slate-400 font-medium leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
