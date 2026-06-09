"use client";

import { useState } from "react";
import { GitHubRepository } from "@/app/lib/github";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, GitFork, ExternalLink, Github, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

export function RepoShowcase({ repos }: { repos: GitHubRepository[] }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string | null>(null);

  const languages = Array.from(new Set(repos.map((r) => r.language).filter(Boolean))) as string[];

  const filteredRepos = repos.filter((repo) => {
    const matchesSearch = repo.name.toLowerCase().includes(search.toLowerCase()) || 
                         repo.description?.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter ? repo.language === filter : true;
    return matchesSearch && matchesFilter;
  });

  return (
    <section className="space-y-8" id="projects">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <h3 className="text-3xl font-headline font-bold">Featured Projects</h3>
        <div className="flex w-full md:w-auto gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search repositories..." 
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button 
          variant={filter === null ? "default" : "outline"} 
          size="sm" 
          onClick={() => setFilter(null)}
          className="rounded-full"
        >
          All
        </Button>
        {languages.map((lang) => (
          <Button 
            key={lang} 
            variant={filter === lang ? "default" : "outline"} 
            size="sm" 
            onClick={() => setFilter(lang)}
            className="rounded-full"
          >
            {lang}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRepos.slice(0, 12).map((repo) => (
          <Card key={repo.id} className="group glass-card flex flex-col hover:border-primary/50 transition-all hover:translate-y-[-4px]">
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <Github className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                <div className="flex gap-3 text-xs text-muted-foreground font-medium">
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                    {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="h-3 w-3" />
                    {repo.forks_count}
                  </span>
                </div>
              </div>
              <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-1">{repo.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px]">
                {repo.description || "No description provided."}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {repo.topics.slice(0, 4).map((topic) => (
                  <Badge key={topic} variant="secondary" className="bg-primary/5 text-primary border-primary/20 text-[10px] uppercase tracking-wider font-bold">
                    {topic}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="pt-0 flex gap-2">
              <Button asChild variant="ghost" size="sm" className="w-full justify-center">
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                  Source Code
                </a>
              </Button>
              {repo.homepage && (
                <Button asChild variant="outline" size="sm" className="w-full justify-center border-accent/20 hover:bg-accent/10">
                  <a href={repo.homepage} target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
