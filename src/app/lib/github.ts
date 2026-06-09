export interface GitHubProfile {
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  location: string | null;
  company: string | null;
  blog: string | null;
  email: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  homepage: string | null;
  license: { name: string } | null;
}

export interface GitHubEvent {
  id: string;
  type: string;
  actor: { login: string; avatar_url: string };
  repo: { name: string; url: string };
  created_at: string;
  payload: any;
}

const GITHUB_API_URL = 'https://api.github.com';

export async function fetchGitHubProfile(username: string): Promise<GitHubProfile | null> {
  const response = await fetch(`${GITHUB_API_URL}/users/${username}`, {
    next: { revalidate: 3600 }, // Cache for 1 hour
  });
  if (!response.ok) return null;
  return response.json();
}

export async function fetchGitHubRepos(username: string): Promise<GitHubRepository[]> {
  const response = await fetch(`${GITHUB_API_URL}/users/${username}/repos?sort=updated&per_page=100`, {
    next: { revalidate: 3600 },
  });
  if (!response.ok) return [];
  return response.json();
}

export async function fetchGitHubEvents(username: string): Promise<GitHubEvent[]> {
  const response = await fetch(`${GITHUB_API_URL}/users/${username}/events/public?per_page=10`, {
    next: { revalidate: 300 }, // Cache events for 5 minutes
  });
  if (!response.ok) return [];
  return response.json();
}

export function extractLanguages(repos: GitHubRepository[]) {
  const counts: Record<string, number> = {};
  repos.forEach((repo) => {
    if (repo.language) {
      counts[repo.language] = (counts[repo.language] || 0) + 1;
    }
  });
  
  const total = Object.values(counts).reduce((acc, curr) => acc + curr, 0);
  return Object.entries(counts)
    .map(([name, count]) => ({
      name,
      value: (count / total) * 100,
      count,
    }))
    .sort((a, b) => b.count - a.count);
}

export function getTopTopics(repos: GitHubRepository[]) {
  const topics: Record<string, number> = {};
  repos.forEach((repo) => {
    repo.topics?.forEach((topic) => {
      topics[topic] = (topics[topic] || 0) + 1;
    });
  });
  return Object.entries(topics)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([name]) => name);
}
