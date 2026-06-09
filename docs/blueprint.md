# **App Name**: GitFolio Pro

## Core Features:

- Dynamic GitHub Ingestion: Automatically resolves GitHub usernames or URLs to fetch comprehensive profile data including repos, contributions, and social metadata.
- AI Brand Narrator: Uses AI as a tool to synthesize repository topics and commit history into professional summaries, dynamic headlines, and skills-based 'About' sections.
- Contribution Visualizer: Interactive data visualization dashboard showing language distribution, commit heatmaps, and repository growth trends using high-performance charting libraries.
- Intelligent Repo Showcase: A searchable gallery of projects with live filters for stars, forks, and technology stacks, directly pulling from GitHub's GraphQL API.
- Real-time Activity Stream: Displays a live chronological feed of the developer's recent GitHub events like issues, PRs, and stars, served via Next.js SSR with Redis caching.
- Portfolio Persistence Layer: Full-stack integration using PostgreSQL and Prisma to cache processed profile data for fast delivery and high SEO visibility.
- Multi-Theme Engine: Support for varied layout styles from Minimalist to Neo-Brutalist with real-time theme switching and customization controls.

## Style Guidelines:

- The design adopts a 'Midnight Command' dark scheme. Primary: Electric Cobalt (#3B82F6) for brand presence. Background: Deep Onyx (#0D1117), desaturated to match the GitHub developer ecosystem. Accent: Neon Amethyst (#A855F7) for interactive elements and AI-driven insights.
- Font pairing for a tech-centric look: 'Space Grotesk' for expressive headlines and navigation; 'Inter' for clean, readable body copy. 'Source Code Pro' is used specifically for technical metadata and commit hashes.
- A mix of standard Octicons for platform familiarity and thin-stroke Lucide icons for high-end creative agency aesthetics.
- An ultra-modern 'Dashboard meets Landing Page' grid system using Bento-box inspired modules for stats and masonry grids for projects.
- Sophisticated viewport entry animations powered by Framer Motion, with subtle staggered layout shifts when the data loads from the API.