"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Github, ArrowRight, Zap, Globe, Shield, Code, Sparkles } from "lucide-react";

export default function Home() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) return;
    
    // Simple parsing if user paste full URL
    const cleanUsername = username.replace('https://github.com/', '').split('/')[0].trim();
    if (cleanUsername) {
      router.push(`/portfolio/${cleanUsername}`);
    }
  };

  return (
    <div className="min-h-screen selection:bg-primary/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[160px] translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[140px] -translate-x-1/2 translate-y-1/2" />
      </div>

      <header className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="font-headline font-bold text-2xl tracking-tighter flex items-center gap-2">
          <Github className="h-6 w-6 text-primary" />
          GitFolio <span className="text-accent">Pro</span>
        </div>
        <div className="hidden md:flex gap-8 items-center font-medium text-sm">
          <a href="#" className="hover:text-primary transition-colors">Showcase</a>
          <a href="#" className="hover:text-primary transition-colors">Templates</a>
          <a href="#" className="hover:text-primary transition-colors">Enterprise</a>
          <Button variant="outline" className="rounded-full border-white/10 bg-white/5">Sign In</Button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pt-24 pb-32 text-center space-y-12">
        <div className="space-y-6 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card/50 border border-white/5 text-xs font-medium text-primary shadow-2xl backdrop-blur-md">
            <Sparkles className="h-3 w-3" />
            <span>Powered by Gemini 1.5 Pro AI</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-headline font-bold tracking-tight leading-[0.9] bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            Your GitHub code, <br />transformed.
          </h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto font-body">
            Instantly generate a high-end portfolio website from your public repositories, contributions, and stats using AI.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-2 bg-white/5 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Github className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter GitHub username or URL..." 
                className="h-14 pl-12 bg-transparent border-none focus-visible:ring-0 text-lg font-medium"
              />
            </div>
            <Button type="submit" size="lg" className="h-14 px-8 rounded-xl font-bold group shadow-xl shadow-primary/20">
              Generate
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </form>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="p-4 rounded-2xl bg-card border border-white/5 hover:border-primary/20 transition-colors">
            <Zap className="h-6 w-6 text-primary mb-3 mx-auto" />
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Lightning Fast</p>
            <p className="text-sm mt-1">Ready in seconds</p>
          </div>
          <div className="p-4 rounded-2xl bg-card border border-white/5 hover:border-primary/20 transition-colors">
            <Globe className="h-6 w-6 text-accent mb-3 mx-auto" />
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">SEO Optimized</p>
            <p className="text-sm mt-1">Search friendly</p>
          </div>
          <div className="p-4 rounded-2xl bg-card border border-white/5 hover:border-primary/20 transition-colors">
            <Shield className="h-6 w-6 text-green-500 mb-3 mx-auto" />
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Verified</p>
            <p className="text-sm mt-1">Live data sync</p>
          </div>
          <div className="p-4 rounded-2xl bg-card border border-white/5 hover:border-primary/20 transition-colors">
            <Code className="h-6 w-6 text-orange-500 mb-3 mx-auto" />
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Pro Layouts</p>
            <p className="text-sm mt-1">Bento & Masonry</p>
          </div>
        </div>

        <div className="pt-20 opacity-40 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <p className="text-xs font-code uppercase tracking-[0.3em] mb-8">Trusted by contributors at</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 grayscale">
            <div className="flex items-center gap-2 font-bold text-xl"><Github size={24}/> GitHub</div>
            <div className="font-bold text-xl">Microsoft</div>
            <div className="font-bold text-xl">Vercel</div>
            <div className="font-bold text-xl">Supabase</div>
            <div className="font-bold text-xl">Meta</div>
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-60">
        <p className="text-sm font-body">© 2024 GitFolio Pro Engine. All rights reserved.</p>
        <div className="flex gap-8 text-xs font-code uppercase tracking-widest">
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Twitter</a>
          <a href="#" className="hover:text-primary transition-colors">Open Source</a>
        </div>
      </footer>
    </div>
  );
}
