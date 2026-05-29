import AuthForm from "@/components/AuthForm";
import IntelligencePanel from "@/components/IntelligencePanel";
import AuthHeader from "@/components/AuthHeader";
import { Sparkle } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Sign Up | Ideator",
  description: "Create a new account",
};

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-7xl min-h-[calc(100vh-2rem)] md:min-h-[800px] bg-card/20 border border-border/40 rounded-2xl overflow-hidden grid md:grid-cols-2 relative shadow-2xl">
        
        {/* Navigation Strip & Theme Switcher */}
        <AuthHeader />

        {/* Left Side App/Intelligence Panel */}
        <IntelligencePanel />

        {/* Right Side Form Panel */}
        <div className="flex flex-col justify-start items-center p-6 pt-28 md:p-12 md:pt-32 relative bg-background/30 overflow-y-auto">
          <div className="w-full max-w-[360px] animate-in fade-in duration-700 my-auto pb-12">
            {/* Mobile Logo Visibility */}
            <div className="flex md:hidden justify-center mb-8">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="w-8 h-8 bg-primary rounded-[5px] flex items-center justify-center shadow-sm">
                   <Sparkle className="w-4 h-4 text-primary-foreground" fill="currentColor" />
                </div>
                <span className="text-xl font-semibold tracking-tight text-foreground">Ideator</span>
              </Link>
            </div>

            <AuthForm type="signup" />
          </div>
        </div>

      </div>
    </div>
  );
}
