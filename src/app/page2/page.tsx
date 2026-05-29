'use client';

import { useState, useEffect } from 'react';
import Navbar2 from '@/components/navigation/Navbar2';
import { authClient } from '@/lib/auth/client';
import { AuthModal } from '@/components/AuthModal';
import Footer from '@/components/Footer';
import IdeaForm2 from '@/components/IdeaForm2';
import IdeaCard2 from '@/components/IdeaCard2';
import { Idea } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, DollarSign, BarChart3, FileText, MousePointer2 } from 'lucide-react';

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
  }
};

export default function Home2() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    async function initSession() {
      try {
        const res = await authClient.getSession();
        if (res?.data?.user) {
          setIsAuthenticated(true);
        }
      } catch (e) {
        console.error("Session verification failed", e);
      }
    }
    initSession();
  }, []);

  const handleGenerate = async (prompt: string) => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    setIsLoading(true);
    setIdeas([]);
    try {
      const response = await fetch('/api/generate-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed');
      setIdeas(data.ideas);
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 overflow-x-hidden font-sans">
      <Navbar2 />

      <main className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="max-w-[1200px] mx-auto px-6 flex flex-col items-center gap-8 text-center pt-10">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f8faff] border border-blue-50 text-blue-600 text-[13px] font-bold"
          >
            <span className="text-blue-400">✦</span>
            <span>AI-Powered Ideation Engine</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-8"
          >
            <h1 className="text-5xl md:text-[64px] font-extrabold tracking-tight text-[#0f172a] leading-[1.1]">
              Discover profitable startup ideas <br />
              from <span className="text-blue-600">real market gaps.</span>
            </h1>
            
            <p className="text-[19px] text-gray-500 max-w-3xl mx-auto leading-relaxed font-medium">
              We scan millions of conversations, reviews and market signals <br className="hidden md:block" />
              to find ideas people actually need (and will pay for).
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full mt-4"
          >
            <IdeaForm2 onGenerate={handleGenerate} isLoading={isLoading} />
          </motion.div>
        </section>

        {/* Stats Section */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
          className="max-w-[1200px] mx-auto px-6 py-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 items-center">
            <StatCard 
              icon={<BarChart3 className="w-6 h-6 text-blue-600" />}
              iconBg="bg-blue-50"
              value="10M+"
              label="Data points scanned every day"
            />
            <div className="hidden md:block h-12 w-px bg-gray-100 mx-auto" />
            <StatCard 
              icon={<Search className="w-6 h-6 text-green-600" />}
              iconBg="bg-green-50"
              value="50K+"
              label="Real market gaps identified"
            />
            <div className="hidden md:block h-12 w-px bg-gray-100 mx-auto" />
            <StatCard 
              icon={<User className="w-6 h-6 text-indigo-600" />}
              iconBg="bg-indigo-50"
              value="5K+"
              label="Entrepreneurs building smarter"
            />
            <div className="hidden md:block h-12 w-px bg-gray-100 mx-auto" />
            <StatCard 
              icon={<DollarSign className="w-6 h-6 text-orange-600" />}
              iconBg="bg-orange-50"
              value="$3M+"
              label="Ideas validated by our users"
            />
          </div>
        </motion.section>

        {/* Features Grid */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
          className="max-w-[1200px] mx-auto px-6 py-16"
        >
          <h2 className="text-[22px] font-bold text-center text-gray-900 mb-20 tracking-tight">
            Everything you need to find the right idea
          </h2>
          
          <div className="grid md:grid-cols-5 gap-12">
            <FeatureItem 
              icon={<Search className="w-7 h-7 text-gray-800" />}
              title="Market Gap Analysis"
              desc="Find real problems people are complaining about."
            />
            <FeatureItem 
              icon={<User className="w-7 h-7 text-gray-800" />}
              title="Target Audience Insights"
              desc="Understand your ideal customers clearly."
            />
            <FeatureItem 
              icon={<DollarSign className="w-7 h-7 text-gray-800" />}
              title="Monetization Ideas"
              desc="Explore multiple ways to make money."
            />
            <FeatureItem 
              icon={<BarChart3 className="w-7 h-7 text-gray-800" />}
              title="Competitor Insights"
              desc="See what's missing in existing solutions."
            />
            <FeatureItem 
              icon={<FileText className="w-7 h-7 text-gray-800" />}
              title="Deep Idea Report"
              desc="Get a detailed report for the best ideas in seconds."
            />
          </div>
        </motion.section>

        {/* How it works */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
          className="max-w-[1200px] mx-auto px-6 py-24"
        >
          <h2 className="text-[22px] font-bold text-center text-gray-900 mb-20 tracking-tight">
            How it works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            <StepItem 
              num="1"
              title="Enter your niche"
              desc="Tell us a problem, niche or industry you're interested in."
              hasArrow
            />
            <StepItem 
              num="2"
              title="AI scans the market"
              desc="Our AI scans millions of data points, reviews, forums & more."
              hasArrow
            />
            <StepItem 
              num="3"
              title="Get profitable ideas"
              desc="Receive idea cards with market gaps, audience insights & monetization."
              hasArrow
            />
            <StepItem 
              num="4"
              title="Unlock deep report"
              desc="Get an in-depth report for the best ideas with one click."
            />
          </div>
        </motion.section>

        {/* Results Grid */}
        <AnimatePresence>
          {ideas.length > 0 && (
            <motion.section 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-[1200px] mx-auto px-6 pt-20 border-t border-gray-100"
              id="results"
            >
               <div className="text-center mb-16 space-y-4">
                 <h2 className="text-3xl font-bold text-gray-900">Generated Ideas</h2>
                 <p className="text-gray-500">Based on your input, here are the top market opportunities.</p>
               </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {ideas.map((idea, index) => (
                  <IdeaCard2 key={index} idea={idea} />
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <Footer />

      {/* Intercept Authentication Overlay */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}

function StatCard({ icon, iconBg, value, label }: { icon: React.ReactNode, iconBg: string, value: string, label: string }) {
  return (
    <div className="flex items-start gap-5">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${iconBg}`}>
        {icon}
      </div>
      <div className="space-y-1">
        <h4 className="text-[26px] font-extrabold text-gray-900 leading-none">{value}</h4>
        <p className="text-[13px] text-gray-500 font-medium leading-tight">{label}</p>
      </div>
    </div>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="space-y-5">
      <div className="w-12 h-12 flex items-center justify-start text-gray-400">
        {icon}
      </div>
      <div className="space-y-2">
        <h3 className="font-bold text-[16px] text-[#0f172a] tracking-tight">{title}</h3>
        <p className="text-[14px] text-gray-500 leading-relaxed font-medium">{desc}</p>
      </div>
    </div>
  );
}

function StepItem({ num, title, desc, hasArrow }: { num: string, title: string, desc: string, hasArrow?: boolean }) {
  return (
    <div className="relative group">
      <div className="flex flex-col gap-6">
        <div className="w-10 h-10 rounded-full bg-[#f0f4ff] text-blue-600 flex items-center justify-center text-[15px] font-extrabold shrink-0 group-hover:scale-110 transition-transform">
          {num}
        </div>
        <div className="space-y-3">
          <h3 className="font-bold text-[16px] text-[#0f172a]">{title}</h3>
          <p className="text-[14px] text-gray-500 leading-relaxed font-medium">{desc}</p>
        </div>
      </div>
      {hasArrow && (
        <div className="hidden md:flex absolute top-5 right-0 translate-x-1/2 text-gray-200">
          <ArrowRight className="w-6 h-6" />
        </div>
      )}
    </div>
  );
}

function ArrowRight(props: any) {
  return (
    <svg 
      {...props}
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
