import { fetchGitHubProfile, fetchGitHubRepos, fetchGitHubEvents, extractLanguages, getTopTopics } from "@/app/lib/github";
import { generateHeroSection } from "@/ai/flows/generate-hero-section";
import { generateAboutMeSection } from "@/ai/flows/generate-about-me-section";
import { inferTechnicalSkills } from "@/ai/flows/infer-technical-skills";
import { RepoShowcase } from "@/components/portfolio/RepoShowcase";
import { LanguageChart } from "@/components/portfolio/LanguageChart";
import { ActivityFeed } from "@/components/portfolio/ActivityFeed";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, MapPin, Building, Link as LinkIcon, Mail, Users, Star, Trophy, ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PortfolioPage({ params }: { params: { username: string } }) {
  const { username } = await params;
  
  const profile = await fetchGitHubProfile(username);
  if (!profile) notFound();

  const repos = await fetchGitHubRepos(username);
  const events = await fetchGitHubEvents(username);
  const languages = extractLanguages(repos);
  const topTopics = getTopTopics(repos);

  // AI Brand Narration
  const heroData = await generateHeroSection({
    name: profile.name || profile.login,
    bio: profile.bio,
    company: profile.company,
    location: profile.location,
    website: profile.blog,
    email: profile.email,
    repositories: repos.slice(0, 10).map(r => ({
      name: r.name,
      description: r.description,
      topics: r.topics,
      languages: {} // Byte counts not fully available from list API, but name/desc helps AI
    }))
  });

  const aboutText = await generateAboutMeSection({
    githubBio: profile.bio || "",
    programmingLanguages: languages.slice(0, 5).map(l => l.name),
    contributionHistory: `Has ${profile.public_repos} public repos and ${profile.followers} followers. Most active in ${languages[0]?.name || 'unknown'}.`
  });

  const skillSet = await inferTechnicalSkills({
    languages: Object.fromEntries(languages.map(l => [l.name, l.value])),
    repositoryTopics: topTopics
  });

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-headline font-bold text-xl tracking-tighter flex items-center gap-2">
            <Github className="h-6 w-6 text-primary" />
            GitFolio <span className="text-accent">Pro</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</a>
            <a href="#projects" className="text-sm font-medium hover:text-primary transition-colors">Projects</a>
            <a href="#stats" className="text-sm font-medium hover:text-primary transition-colors">Stats</a>
            <Button size="sm" className="rounded-full shadow-lg shadow-primary/20">
              <Download className="h-4 w-4 mr-2" /> Resume
            </Button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20 space-y-32">
        {/* Hero Section */}
        <section className="relative">
          <div className="absolute -top-40 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -z-10" />
          
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-8 space-y-6 animate-fade-in-up">
              <Badge variant="outline" className="px-4 py-1 text-primary border-primary/20 bg-primary/5 font-code tracking-widest text-[10px] rounded-full">
                AI GENERATED BRANDING
              </Badge>
              <h1 className="text-5xl md:text-7xl font-headline font-bold leading-[1.1]">
                {heroData.headline}
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed font-body">
                {heroData.summary}
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button size="lg" className="rounded-full font-semibold group px-8">
                  Get in touch
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full font-semibold border-white/10" asChild>
                  <a href={profile.html_url} target="_blank">
                    <Github className="mr-2 h-5 w-5" /> GitHub Profile
                  </a>
                </Button>
              </div>
            </div>
            
            <div className="md:col-span-4 flex justify-center md:justify-end animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="relative p-2 rounded-[2.5rem] border border-white/5 bg-white/5 backdrop-blur-3xl shadow-2xl">
                <Image 
                  src={profile.avatar_url} 
                  alt={profile.name || profile.login} 
                  width={350} 
                  height={350} 
                  className="rounded-[2rem] object-cover neon-glow"
                  priority
                />
                <div className="absolute -bottom-6 -left-6 bg-card border border-border p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce">
                  <div className="p-2 bg-primary/10 rounded-xl">
                    <Trophy className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Public Repos</p>
                    <p className="text-xl font-bold font-headline">{profile.public_repos}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Bento Grid */}
        <section id="stats" className="space-y-8">
          <h3 className="text-3xl font-headline font-bold">Contribution Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="md:col-span-1 glass-card hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <Users className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground text-sm font-medium">Followers</p>
                <h4 className="text-4xl font-headline font-bold">{profile.followers}</h4>
              </CardContent>
            </Card>
            <Card className="md:col-span-1 glass-card hover:border-accent/50 transition-colors">
              <CardContent className="pt-6">
                <Star className="h-8 w-8 text-accent mb-4" />
                <p className="text-muted-foreground text-sm font-medium">Total Stars</p>
                <h4 className="text-4xl font-headline font-bold">
                  {repos.reduce((acc, repo) => acc + repo.stargazers_count, 0)}
                </h4>
              </CardContent>
            </Card>
            <div className="md:col-span-2 row-span-2">
              <LanguageChart languages={languages} />
            </div>
            <Card className="md:col-span-2 glass-card">
              <CardContent className="pt-6 grid grid-cols-2 gap-4">
                <div>
                  <Building className="h-5 w-5 text-muted-foreground mb-2" />
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Company</p>
                  <p className="font-medium text-sm truncate">{profile.company || "Open Source"}</p>
                </div>
                <div>
                  <MapPin className="h-5 w-5 text-muted-foreground mb-2" />
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Location</p>
                  <p className="font-medium text-sm truncate">{profile.location || "Earth"}</p>
                </div>
                <div>
                  <LinkIcon className="h-5 w-5 text-muted-foreground mb-2" />
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Website</p>
                  <p className="font-medium text-sm truncate">{profile.blog || "Private"}</p>
                </div>
                <div>
                  <Mail className="h-5 w-5 text-muted-foreground mb-2" />
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Public Email</p>
                  <p className="font-medium text-sm truncate">{profile.email || "Private"}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* About & Skills */}
        <section id="about" className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            <h3 className="text-3xl font-headline font-bold">Personal Narrative</h3>
            <div className="prose prose-invert prose-lg max-w-none text-muted-foreground leading-relaxed font-body">
              {aboutText}
            </div>
            <div className="flex gap-4 pt-4 font-code text-sm">
              <div className="flex items-center gap-2">
                <span className="text-primary font-bold">Joined:</span>
                <span>{new Date(profile.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-accent font-bold">Status:</span>
                <span>Open to Work</span>
              </div>
            </div>
          </div>
          <div className="space-y-8 bg-card/30 p-8 rounded-3xl border border-border/50">
            <h4 className="text-2xl font-headline font-semibold">Technical Expertise</h4>
            <div className="flex flex-wrap gap-3">
              {skillSet.skills.map((skill) => (
                <Badge 
                  key={skill} 
                  className="bg-card text-foreground border-border hover:border-primary/50 transition-colors px-4 py-2 text-sm rounded-xl font-medium"
                >
                  {skill}
                </Badge>
              ))}
            </div>
            <div className="pt-8 space-y-4">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">Inferred from codebase</p>
              <div className="grid grid-cols-2 gap-4">
                {topTopics.slice(0, 6).map(topic => (
                  <div key={topic} className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 p-3 rounded-lg">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {topic}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Repositories */}
        <RepoShowcase repos={repos} />

        {/* Activity & Final CTA */}
        <section className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7">
            <ActivityFeed events={events} />
          </div>
          <div className="lg:col-span-5">
            <Card className="bg-primary/5 border-primary/20 p-8 rounded-[2rem] overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Github size={120} />
              </div>
              <h3 className="text-3xl font-headline font-bold mb-4 relative z-10">Like what you see?</h3>
              <p className="text-muted-foreground mb-8 relative z-10 leading-relaxed">
                Connect with me on GitHub or reach out for collaboration opportunities. I'm always looking to contribute to innovative projects.
              </p>
              <div className="flex flex-col gap-3 relative z-10">
                <Button size="lg" className="rounded-2xl w-full">
                  Follow on GitHub
                </Button>
                <Button variant="outline" size="lg" className="rounded-2xl w-full bg-background/50 border-white/5">
                  View Source Profile
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground font-body">
            Generated with <span className="text-primary font-bold">GitFolio Pro</span> AI Engine.
          </p>
          <div className="flex gap-8 text-xs font-code uppercase tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Open Source</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
