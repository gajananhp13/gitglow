import { GitHubEvent } from "@/app/lib/github";
import { GitCommit, GitPullRequest, Star, CircleDot, MessageSquare, Plus } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export function ActivityFeed({ events }: { events: GitHubEvent[] }) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'PushEvent': return <GitCommit className="h-4 w-4" />;
      case 'PullRequestEvent': return <GitPullRequest className="h-4 w-4" />;
      case 'WatchEvent': return <Star className="h-4 w-4" />;
      case 'IssuesEvent': return <CircleDot className="h-4 w-4" />;
      case 'IssueCommentEvent': return <MessageSquare className="h-4 w-4" />;
      case 'CreateEvent': return <Plus className="h-4 w-4" />;
      default: return <CircleDot className="h-4 w-4" />;
    }
  };

  const getActionText = (event: GitHubEvent) => {
    switch (event.type) {
      case 'PushEvent': return `pushed to ${event.repo.name}`;
      case 'PullRequestEvent': return `${event.payload.action} a pull request in ${event.repo.name}`;
      case 'WatchEvent': return `starred ${event.repo.name}`;
      case 'IssuesEvent': return `${event.payload.action} an issue in ${event.repo.name}`;
      case 'IssueCommentEvent': return `commented on ${event.repo.name}`;
      case 'CreateEvent': return `created ${event.payload.ref_type || 'repo'} ${event.repo.name}`;
      default: return `interacted with ${event.repo.name}`;
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-headline font-semibold flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
        Live Activity Stream
      </h3>
      <div className="relative space-y-4">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
        {events.map((event) => (
          <div key={event.id} className="relative pl-10 animate-fade-in-up">
            <div className="absolute left-2 top-1 h-4 w-4 rounded-full bg-card border border-border flex items-center justify-center text-primary-foreground z-10">
              <div className="bg-primary rounded-full p-1 shadow-[0_0_8px_hsl(var(--primary)/0.5)]">
                {getIcon(event.type)}
              </div>
            </div>
            <div className="bg-card/30 p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
              <p className="text-sm font-medium">
                {getActionText(event)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {formatDistanceToNow(new Date(event.created_at), { addSuffix: true })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
