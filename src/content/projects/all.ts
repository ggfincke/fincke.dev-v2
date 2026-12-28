// src/content/projects/all.ts
// project portfolio data

import type { Project } from '~/shared/types'
import { deepFreeze } from '~/shared/utils/deepFreeze'

export const projects = deepFreeze([
  {
    id: 'dealshare',
    title: 'DealShare',
    summary: 'Restaurant deals and group meetups on AWS',
    tagline:
      'Team project for sharing restaurant deals and organizing group meetups, deployed on AWS.',
    period: {
      start: {
        year: 2026,
        month: 11,
      },
      end: {
        year: 2026,
        month: 12,
      },
    },
    status: 'complete',
    madeFor: 'Pitt',
    contentStatus: {
      links: {
        availability: 'private',
        note: 'The team repository is private.',
      },
      media: {
        availability: 'pending',
        note: 'No screenshot has been captured yet.',
      },
    },
    bulletPoints: [
      {
        icon: 'database',
        heading: 'Group membership',
        text: 'I used DynamoDB transactions to update group membership and available seats together, so concurrent signups can’t overbook a meetup.',
      },
      {
        icon: 'git',
        heading: 'Releases',
        text: 'Terraform provisions Lambda. GitHub Actions publishes commit-tagged images to Amazon ECR, updates the function and checks its health endpoint.',
      },
      {
        icon: 'lock',
        heading: 'Chat access',
        text: 'An API Gateway authorizer checks Cognito JWTs, so Lambda receives verified identity claims before granting access to a conversation.',
      },
      {
        icon: 'screen',
        heading: 'Restaurant search',
        text: 'Amazon Location lets hosts pick a restaurant and address when they post a deal. Diners can limit results to nearby meetups.',
      },
      {
        icon: 'activity',
        heading: 'Monitoring',
        text: 'I throttled public place searches and defined CloudWatch alarms in Terraform to flag service errors.',
      },
    ],
    technologies: [
      'typescript',
      'next-js',
      'aws',
      'aws-lambda',
      'api-gateway',
      'dynamodb',
      'cognito',
      'terraform',
      'cloudwatch',
      'docker',
      'github-actions',
    ],
    collaborators: [{ name: 'Nisarg Patel' }, { name: 'Jason Ye' }],
  },
  {
    id: 'r-tcp-and-shared-rate-limits',
    title: 'R-TCP and Shared Rate Limits',
    summary: 'How R-TCP flows share a rate-limited link',
    tagline:
      'Two-person graduate study of how R-TCP changes retransmissions and bandwidth sharing.',
    period: {
      start: {
        year: 2026,
        month: 11,
      },
      end: {
        year: 2026,
        month: 12,
      },
    },
    status: 'complete',
    madeFor: 'Pitt',
    contentStatus: {
      links: {
        availability: 'private',
        note: 'The course repository is private.',
      },
      media: {
        availability: 'not-applicable',
        note: 'The study is represented by its measured results.',
      },
    },
    bulletPoints: [
      {
        icon: 'server',
        heading: 'Test network',
        text: 'I built four isolated network paths in a Linux VM with namespaces, virtual Ethernet pairs and netem to compare BBRv1 and Cubic with the paper authors’ R-TCP kernel modules.',
      },
      {
        icon: 'activity',
        heading: 'Shared limit',
        text: 'With four flows sharing 2.07 Mbit/s, R-BBRv1 averaged 0.50% retransmissions and BBRv1 averaged 29.34% in the last 30 seconds of 120-second runs. R-BBRv1 split the bandwidth less evenly.',
      },
      {
        icon: 'graph',
        heading: 'Rate estimates',
        text: 'I matched TCP_INFO samples for each connection with kernel logs to trace how flows estimated the limit as up to eight connections competed for one token bucket.',
      },
      {
        icon: 'terminal',
        heading: 'Automation',
        text: 'The study covers 5,770 automated runs and 8,930 TCP flows. pandas and Matplotlib turn the raw data into comparison tables and figures.',
      },
    ],
    technologies: [
      'python',
      'linux',
      'qemu',
      'networking',
      'pandas',
      'matplotlib',
    ],
    collaborators: [{ name: 'John Morris' }],
  },
  {
    id: 'earmuff',
    title: 'Earmuff',
    summary: 'A volume mixer for Mac apps and browser tabs',
    tagline:
      'macOS menu bar mixer for adjusting app and browser tab volume and sending apps to different speakers.',
    period: {
      start: {
        year: 2026,
        month: 10,
      },
      isCurrent: true,
    },
    status: 'in-development',
    madeFor: 'Personal',
    contentStatus: {
      links: {
        availability: 'private',
        note: 'Repository is private while the app is in development.',
      },
      media: {
        availability: 'pending',
        note: 'Screenshots have not been captured yet.',
      },
    },
    bulletPoints: [
      {
        icon: 'activity',
        heading: 'Audio routing',
        text: 'Core Audio process taps route individual apps to different outputs, so a call can play through headphones while music stays on speakers.',
      },
      {
        icon: 'screen',
        heading: 'Browser tabs',
        text: 'Browser extensions talk to the Swift mixer through native messaging, so you can mute one tab or change its volume without touching the rest of the browser.',
      },
      {
        icon: 'layers',
        heading: 'App groups',
        text: 'Helper processes are grouped under their parent app. Saved output preferences restore your routing when a device reconnects.',
      },
      {
        icon: 'terminal',
        heading: 'Media keys',
        text: 'Optional media key routing follows your player priority list and passes a command back to macOS when the chosen player can’t handle it.',
      },
      {
        icon: 'shield',
        heading: 'Updates',
        text: 'Earmuff checks the signature and signing identity of a downloaded update before replacing the installed app and rolls back if installation fails.',
      },
    ],
    technologies: ['swift', 'appkit', 'core-audio', 'web-extensions'],
  },
  {
    id: 'minecart-v2',
    title: 'Minecart v2',
    summary: 'On-demand Minecraft servers on AWS with verified backups',
    tagline:
      'On-demand Minecraft hosting deployed in a private AWS pilot, with a dashboard and automatic S3 backups.',
    version: 'v0.1.0',
    period: {
      start: {
        year: 2026,
        month: 10,
      },
      isCurrent: true,
    },
    status: 'in-development',
    madeFor: 'Personal',
    feature: {
      tier: 'default',
      order: 2,
      shortTagline: 'On-demand Minecraft hosting on AWS.',
      compactTagline: 'Minecraft hosting on AWS.',
      thumbnailPath: '/assets/projects/thumbs/minecartv2.webp',
      thumbnailFocus: '0% 0%',
      thumbnailZoom: 1.2,
    },
    contentStatus: {
      links: {
        availability: 'private',
        note: 'Repository is private while Minecart runs as a private pilot.',
      },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'history',
        heading: 'Job recovery',
        text: 'I chose DBOS after testing it against Procrastinate for atomic command storage and enqueueing, crash recovery, execution-time checks and mid-run upgrades.',
      },
      {
        icon: 'code',
        heading: 'Control plane',
        text: 'FastAPI and PostgreSQL manage server state. The TypeScript client comes from the OpenAPI spec. Users sign in through Discord OAuth with S256 PKCE. Sessions are revocable, with CSRF and origin checks.',
      },
      {
        icon: 'layers',
        heading: 'AWS hosting',
        text: 'Durable DBOS workflows provision each game server’s EC2 instance, storage and DNS record. Terraform defines the shared AWS infrastructure.',
      },
      {
        icon: 'server',
        heading: 'Host agent',
        text: 'Only the host agent can access Docker. It logs commands in SQLite and checks their generation and sequence so stale requests can’t restart a stopped server after an outage. It stops idle servers and backs up worlds locally even when the API is offline.',
      },
      {
        icon: 'shield',
        heading: 'World backups',
        text: 'Minecart verifies live restic backups by restoring them to scratch space. It keeps hourly and daily snapshots, with automatic S3 backups. I restored a world from S3 onto a replacement EC2 instance in about 3 minutes without the original disk.',
      },
      {
        icon: 'screen',
        heading: 'Dashboard',
        text: 'I tested the React 19 and TanStack Query dashboard against a local Paper server, including a full backup and restore and a simulated API outage.',
      },
    ],
    technologies: [
      'python',
      'fastapi',
      'sqlalchemy',
      'postgresql',
      'dbos',
      'sqlite',
      'docker',
      'restic',
      'aws',
      'ec2',
      's3',
      'terraform',
      'react',
      'typescript',
      'vite',
      'tanstack-query',
      'openapi',
      'playwright',
      'pytest',
    ],
    imagePath: '/assets/projects/images/minecartv2.webp',
    imageWidth: 1600,
    imageHeight: 875,
    imageAlt:
      'Minecart dashboard with sample data. A server named Creekside is ready to join on AWS with 3 players online, its address, restart and stop buttons, and host, CPU, memory and backup details.',
  },
  {
    id: 'cloud-computing-projects',
    title: 'Cloud Computing Projects',
    summary: 'Serverless APIs, containers and Terraform on AWS',
    tagline:
      'Graduate projects in serverless APIs, containerized model serving and cloud infrastructure.',
    period: {
      start: {
        year: 2026,
        month: 9,
      },
      end: {
        year: 2026,
        month: 11,
      },
    },
    status: 'complete',
    madeFor: 'Pitt',
    contentStatus: {
      links: {
        availability: 'private',
        note: 'Course repositories are private.',
      },
      media: {
        availability: 'not-applicable',
        note: 'Infrastructure coursework has no meaningful visual media asset.',
      },
    },
    bulletPoints: [
      {
        icon: 'code',
        heading: 'Library API',
        text: 'I wrote Python handlers for a read-only library API backed by DynamoDB and used Terraform to configure API Gateway, Lambda and IAM permissions for each table.',
      },
      {
        icon: 'layers',
        heading: 'Model serving',
        text: 'I containerized a supplied FastAPI proxy and llama.cpp server as non-root services. Docker Compose exposes only the proxy and waits for the model to be healthy before starting it.',
      },
      {
        icon: 'git',
        heading: 'Image publishing',
        text: 'GitHub Actions publishes commit-tagged images to Amazon ECR. I also defined a GitHub OIDC role limited to one branch for deploying the library API.',
      },
      {
        icon: 'server',
        heading: 'EC2',
        text: 'Terraform provisions an Ubuntu EC2 instance and web security group with an existing S3 state backend and a supplied cloud-init script.',
      },
    ],
    technologies: [
      'python',
      'terraform',
      'aws',
      'aws-lambda',
      'api-gateway',
      'dynamodb',
      'ec2',
      'docker-compose',
      'github-actions',
    ],
  },
  {
    id: 'reliable-udp-and-real-time-transport',
    title: 'Reliable UDP and Real-Time Transport',
    summary: 'File transfer and streaming over lossy networks',
    tagline:
      'Two team projects on reliable file transfer and deadline-based streaming over lossy networks.',
    period: {
      start: {
        year: 2026,
        month: 9,
      },
      end: {
        year: 2026,
        month: 10,
      },
    },
    status: 'complete',
    madeFor: 'Pitt',
    contentStatus: {
      links: {
        availability: 'private',
        note: 'Course code is not published.',
      },
      media: {
        availability: 'not-applicable',
        note: 'Network protocol coursework has no meaningful visual media asset.',
      },
    },
    bulletPoints: [
      {
        icon: 'server',
        heading: 'Reliable transfer',
        text: 'I wrote the receiving side of a sliding-window UDP protocol. It buffers out-of-order packets and uses cumulative acknowledgments and paced requests to recover missing data.',
      },
      {
        icon: 'history',
        heading: 'Streaming deadlines',
        text: 'Packets play back at their original send time plus a configurable delay. The receiver skips expired gaps and requests a retry only if the packet could arrive in time.',
      },
      {
        icon: 'activity',
        heading: 'Results',
        text: 'With 10% simulated loss, raising the delivery window from 10 to 180 ms cut application loss from 10.40% to 1.09% across 75,000 requested messages per setting in first-pass runs.',
      },
      {
        icon: 'code',
        heading: 'TCP benchmark',
        text: 'A TCP receiver for comparison reads length-prefixed file metadata across partial reads and confirms completion only after closing the file.',
      },
    ],
    technologies: ['c', 'linux', 'networking', 'docker', 'python'],
    collaborators: [{ name: 'John Morris' }],
  },
  {
    id: 'codeviz',
    title: 'CodeViz',
    summary: 'Repository maps and code review for SteelHacks 2026',
    tagline:
      'SteelHacks 2026 codebase explorer that maps repositories into AI-organized architecture blocks, traces dependencies, and reviews Git/PR changes against source.',
    period: {
      start: {
        year: 2026,
        month: 9,
      },
    },
    status: 'complete',
    madeFor: 'SteelHacks 2026',
    contentStatus: {
      links: {
        availability: 'private',
        note: 'The hackathon repository is private.',
      },
      media: {
        availability: 'not-applicable',
        note: 'The hackathon demo is represented by its technical project details.',
      },
    },
    bulletPoints: [
      {
        icon: 'graph',
        heading: 'Source analysis',
        text: 'I led engineering on a team of four. Our TypeScript and Express app extracts imports, functions, JSX, routes and Prisma calls across up to 5,000 files, then checks Nemotron’s groupings against that evidence.',
      },
      {
        icon: 'screen',
        heading: 'Interactive map',
        text: 'I built the React Flow map with drill-down views, breadcrumbs and a source inspector. ELK lays out the groups and routes curved connections between them.',
      },
      {
        icon: 'git',
        heading: 'Change review',
        text: 'Compare Git revisions or pull requests against the source, including renames, unified diffs and planned versus actual changes. An MCP bridge exposes the same reviews to agents.',
      },
      {
        icon: 'server',
        heading: 'Inference',
        text: 'I deployed Nemotron on a Brev GPU behind a private vLLM endpoint with authentication and a local Ollama fallback.',
      },
    ],
    technologies: [
      'typescript',
      'react',
      'vite',
      'node-js',
      'express',
      'react-flow',
      'mcp',
      'ollama',
      'zod',
    ],
    collaborators: [
      {
        name: 'Jason Ye',
      },
      {
        name: 'Azhar Syed',
      },
      {
        name: 'Andrew Chen',
      },
    ],
  },
  {
    id: 'cartographer',
    title: 'Cartographer',
    summary: 'Visual maps of code dependencies and change impact',
    tagline:
      'Local-first visual codebase explorer for architecture, dependencies, blast radius, and agent-driven coding.',
    period: {
      start: {
        year: 2026,
        month: 7,
      },
    },
    status: 'paused',
    madeFor: 'Personal',
    contentStatus: {
      links: {
        availability: 'private',
        note: 'Repository is private while the standalone explorer is paused.',
      },
      media: {
        availability: 'pending',
        note: 'An atlas screenshot will be added if the interface work resumes.',
      },
    },
    bulletPoints: [
      {
        icon: 'graph',
        heading: 'Dependency analysis',
        text: 'The TypeScript and JavaScript import graph combines symbols, file descriptions, co-change history and public API diffs to trace the impact of a change.',
      },
      {
        icon: 'terminal',
        heading: 'Developer tools',
        text: 'A CLI, MCP tools, Markdown reports and a GitHub Action expose the analysis. Watch mode, SQLite snapshots and a project registry track changes over time.',
      },
      {
        icon: 'screen',
        heading: 'Interactive atlas',
        text: 'I built a React atlas for exploring architecture, tracing dependencies, inspecting boundaries and reviewing risk. URLs preserve the view and the inspector shows supporting evidence.',
      },
      {
        icon: 'shield',
        heading: 'Architecture rules',
        text: 'I prototyped dependency rules that cite source evidence and can block a pull request, plus runtime and user journey models. The prototypes also cover proposed graph changes with staleness checks, move detection and diff overlays.',
      },
      {
        icon: 'activity',
        heading: 'Large repositories',
        text: 'Indexed overviews, virtualized exploration, worker-based graph layout, size limits and LRU caches keep large graphs manageable.',
      },
    ],
    technologies: [
      'typescript',
      'react',
      'vite',
      'node-js',
      'dependency-cruiser',
      'zustand',
      'cli',
      'mcp',
      'sqlite',
      'vitest',
      'github-actions',
    ],
  },
  {
    id: '456code',
    title: '456code',
    summary: 'Coding agents across desktop, mobile and web',
    tagline:
      'Personal fork of T3 Code for managing coding agents and projects across desktop, mobile, and the web.',
    period: {
      start: {
        year: 2026,
        month: 7,
      },
      isCurrent: true,
    },
    status: 'in-development',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'git',
        heading: 'Upstream changes',
        text: 'I maintain a personal fork of T3 Code, adapting the server and clients while bringing in upstream improvements.',
      },
      {
        icon: 'terminal',
        heading: 'Coral integration',
        text: 'Coral connects through ACP with Ollama model discovery, approvals, cancellation, queued follow-ups and session resume.',
      },
      {
        icon: 'graph',
        heading: 'Code exploration',
        text: 'Cartographer analyzes a task’s worktree and changes, visualizes dependencies and gives agents scoped, read-only MCP tools.',
      },
      {
        icon: 'shield',
        heading: 'Independent operation',
        text: 'I removed the upstream product analytics and hosted-service dependencies so I can run the workspace independently.',
      },
      {
        icon: 'layers',
        heading: 'Several models at once',
        text: 'Consult, debate and fan-out modes ask several models for a second opinion or split a job between them. The server saves their progress.',
      },
      {
        icon: 'sync',
        heading: 'Desktop updates',
        text: 'I added a local staging step so I control when a new desktop build becomes available.',
      },
    ],
    technologies: [
      'typescript',
      'react',
      'vite',
      'node-js',
      'sqlite',
      'zustand',
      'mcp',
      'ollama',
      'codex',
      'claude-code',
      'tailwind-css',
      'playwright',
      'github-actions',
    ],
    imagePath: '/assets/projects/images/456code.webp',
    imageWidth: 768,
    imageHeight: 768,
    imageAlt: '456code ocean app icon',
    repoUrl: 'https://github.com/ggfincke/456code',
  },
  {
    id: 'multi-agent-worker-broker',
    title: 'Multi-Agent Worker Broker',
    summary: 'MCP server for running agents in isolated Git worktrees',
    tagline:
      'MCP server for delegating bounded coding work across multiple agents in isolated Git worktrees.',
    period: {
      start: {
        year: 2026,
        month: 7,
      },
      end: {
        year: 2026,
        month: 12,
      },
    },
    status: 'complete',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: {
        availability: 'not-applicable',
        note: "The broker is represented by its public source in the skills repository's history.",
      },
    },
    bulletPoints: [
      {
        icon: 'git',
        heading: 'Task isolation',
        text: 'My TypeScript MCP server exposes 11 tools for Codex, Claude, Cursor and local Ollama models through Coral. Each task gets its own worktree. The broker checks scope, computes diffs and runs verification.',
      },
      {
        icon: 'server',
        heading: 'Crash recovery',
        text: 'A single writer serves a Unix socket, checks build and protocol compatibility and drains work for upgrades. After a crash, it saves interrupted work as patches.',
      },
      {
        icon: 'shield',
        heading: 'Run limits',
        text: 'Assignments expire and failed runs count against the budget. Local models require AC power and loopback endpoints, with no automatic downloads.',
      },
      {
        icon: 'check',
        heading: 'Verification',
        text: 'I covered roughly 10,500 lines of TypeScript with 99 node:test cases.',
      },
    ],
    technologies: [
      'typescript',
      'node-js',
      'mcp',
      'zod',
      'ollama',
      'codex',
      'claude-code',
    ],
    repoUrl:
      'https://github.com/ggfincke/ggfincke-skills/tree/a09cac4d452063ba59a47700524617ccf4324b08/tools/worker-broker',
  },
  {
    id: 'agentic-scratch',
    title: 'Agentic Scratch',
    summary: 'Tools for agents to build and debug Scratch projects',
    tagline:
      'IR-first workbench for AI coding agents to create, test, inspect, debug, and improve Scratch projects.',
    period: {
      start: {
        year: 2026,
        month: 6,
      },
      isCurrent: true,
    },
    status: 'experimental',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: {
        availability: 'not-applicable',
        note: 'The agent and test workbench is represented by its technical project details.',
      },
    },
    bulletPoints: [
      {
        icon: 'code',
        heading: 'Scratch representation',
        text: 'I built a typed intermediate representation, resource manager and project builder for .sb3 files. A 48-sprite game with 5,437 blocks survived import and export byte for byte.',
      },
      {
        icon: 'shield',
        heading: 'Static checks',
        text: 'The analyzer flags suspicious graphs, dead code, empty branches, ownership and argument errors, resource limits and unsafe archive paths.',
      },
      {
        icon: 'screen',
        heading: 'Visual tests',
        text: 'Deterministic scenarios check VM state and exact frames in Playwright. Runs capture screenshots, failure video and provenance with external networking disabled.',
      },
      {
        icon: 'activity',
        heading: 'Model-based testing',
        text: 'I implemented lockstep checks using Whisker-compatible models and mutation tests for operators, constants, deleted statements and boolean negation.',
      },
      {
        icon: 'history',
        heading: 'Editing and repair',
        text: 'Agents can inspect and edit revisions over MCP, replay changes and evaluate repairs against a baseline. Failed candidates roll back. Benchmarks measure fault localization.',
      },
      {
        icon: 'layers',
        heading: 'Build pipeline',
        text: 'Typed manifests feed immutable build plans, media preparation and evaluation under resource limits. Failed checks or changed project identity block export.',
      },
      {
        icon: 'terminal',
        heading: 'Playtesting',
        text: 'A harness advances TurboWarp and the official Scratch runtime by exact ticks, marks reproductions and replays them headlessly.',
      },
      {
        icon: 'code',
        heading: 'Python SDK',
        text: 'A typed Python 3.14 SDK can author projects, make semantic edits with checkpoints and rollback, and replay recorded inputs.',
      },
      {
        icon: 'check',
        heading: 'Games built from source',
        text: 'I used the pipeline for a four-stage platformer with 22 sprites and 13,343 blocks and an arena fighter with 38 sprites and 9,744 blocks.',
      },
    ],
    technologies: [
      'typescript',
      'python',
      'scratch',
      'node-js',
      'playwright',
      'esbuild',
      'mcp',
    ],
    repoUrl: 'https://github.com/ggfincke/agentic-scratch',
  },
  {
    id: 'personal-ai-coding-skills',
    title: 'Personal AI Coding Skills',
    summary: 'Reusable skills and workflows for coding agents',
    tagline:
      'Portable skill library and workflow toolkit for repeatable AI-assisted software engineering across coding agents.',
    period: {
      start: {
        year: 2026,
        month: 5,
      },
      isCurrent: true,
    },
    status: 'live',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: {
        availability: 'not-applicable',
        note: 'The public skill packages are best represented by their source and documentation.',
      },
    },
    bulletPoints: [
      {
        icon: 'layers',
        heading: 'Skill library',
        text: 'I wrote 23 global and eight project-specific skills covering architecture, simplification, security, tests, Git history, frontend work, documentation and accessibility.',
      },
      {
        icon: 'sync',
        heading: 'Synchronization',
        text: 'Updates support rollback and record hashes for generated files. Registry merges preserve local MCP settings. A diagnostic tool, pre-commit checks and CI verify the generated instructions.',
      },
      {
        icon: 'code',
        heading: 'Comment checks',
        text: 'I packaged custom ESLint rules and a Python checker so other projects can use the same comment conventions.',
      },
      {
        icon: 'terminal',
        heading: 'Claude Code plugin',
        text: 'The global skills install as a single Claude Code plugin.',
      },
      {
        icon: 'git',
        heading: 'Worker broker',
        text: 'This repository also housed the Multi-Agent Worker Broker for delegating scoped coding tasks until December 2026.',
      },
    ],
    technologies: [
      'python',
      'typescript',
      'node-js',
      'markdown',
      'agent-skills',
      'mcp',
      'codex',
      'claude-code',
      'github-actions',
      'eslint',
    ],
    repoUrl: 'https://github.com/ggfincke/ggfincke-skills',
  },
  {
    id: 'coral',
    title: 'Coral',
    summary: 'Local coding agent powered by Ollama',
    tagline:
      'Local-first CLI/TUI coding agent powered by Ollama with research subagents, MCP/ACP integration, durable background tasks, and a rich terminal interface.',
    version: 'v0.19.0',
    period: {
      start: {
        year: 2026,
        month: 4,
      },
      isCurrent: true,
    },
    status: 'in-development',
    madeFor: 'Personal',
    feature: {
      tier: 'default',
      order: 1,
      shortTagline: 'Local coding agent with Ollama and MCP support.',
      compactTagline: 'Local coding agent with Ollama.',
      thumbnailPath: '/assets/projects/thumbs/coral.webp',
      thumbnailFocus: '0% 71%',
      thumbnailZoom: 1.7,
    },
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'terminal',
        heading: 'Agent loop',
        text: 'Coral runs tools in parallel, delegates research to read-only agents and feeds structured results into the next turn. It includes 19 built-in tools.',
      },
      {
        icon: 'shield',
        heading: 'Local model reliability',
        text: 'I added recovery for tool calls emitted as text, name correction, schema validation and coercion, bounded error messages, verification retries and loop detection.',
      },
      {
        icon: 'database',
        heading: 'Session memory',
        text: 'Persistent sessions support conversation compaction, per-model context sizing and semantic code search with Ollama embeddings and SQLite. Telemetry tracks reliability over time.',
      },
      {
        icon: 'activity',
        heading: 'Models and context',
        text: 'Anthropic, OpenAI and Google Gemini models are optional alongside Ollama. The coral calibrate command measures the largest context window a local model fits on the machine.',
      },
      {
        icon: 'lock',
        heading: 'Permissions',
        text: 'Layered .coral.json files set each tool to always allow, require approval or always deny.',
      },
      {
        icon: 'screen',
        heading: 'Terminal interface',
        text: 'I built a React Ink interface with streaming Markdown, scrollback, command and file completion, a command palette, undo, model selection, themes and keybindings.',
      },
      {
        icon: 'code',
        heading: 'Code intelligence',
        text: 'A bundled language server provides read-only TypeScript and JavaScript definitions, references, hover information and diagnostics, with node:test coverage.',
      },
      {
        icon: 'server',
        heading: 'MCP client',
        text: 'The stdio client checks tool allowlists, namespaced registrations and launch fingerprints. It supports ask and yolo modes and deterministic coral exec profiles with text, JSON and JSONL output.',
      },
      {
        icon: 'sync',
        heading: 'Editor integration',
        text: 'An ACP server connects Coral to editors. Agent Skills supports discovery, on-demand loading and slash commands.',
      },
      {
        icon: 'history',
        heading: 'Background jobs',
        text: 'Approved tasks run in isolated Git worktrees with checkpoints, crash recovery and repair cycles. The queue checks the approved digest and stops for review before any commit or push.',
      },
      {
        icon: 'activity',
        heading: 'Performance',
        text: 'Repeated rendering of a 300-line code block fell from about 286 ms to 21 ms. Retained resize memory fell from 18.6 MB to 0.6 MB and embedding batches from 369 to 84, with 518 acceptance tests retained.',
      },
    ],
    technologies: [
      'typescript',
      'ollama',
      'react-ink',
      'cli',
      'sqlite',
      'commander',
      'node-js',
      'mcp',
      'agent-skills',
      'eslint',
      'prettier',
    ],
    imagePath: '/assets/projects/images/coral.webp',
    imageWidth: 1600,
    imageHeight: 1304,
    imageAlt:
      'Coral in a terminal, running a local model on a small demo project. It proposes a one-line fix to src/count.ts and waits for approval, with options to approve once, always allow or reject.',
    repoUrl: 'https://github.com/ggfincke/coral',
  },
  {
    id: 'tierlistbuilder',
    title: 'Tier List Builder',
    summary: 'Tier lists with cloud sync and templates',
    tagline:
      'Browser tier-list platform with local-first editing, cloud sync, a template marketplace, share/embed routes, and 8-format export.',
    version: 'v1.0.0-alpha.6',
    period: {
      start: {
        year: 2026,
        month: 3,
      },
      isCurrent: true,
    },
    status: 'live',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'layers',
        heading: 'Ranking controls',
        text: 'I built drag and drop on @dnd-kit with snapshots, multi-item moves, FLIP animation and a three-state keyboard controller.',
      },
      {
        icon: 'database',
        heading: 'Local storage',
        text: 'Boards autosave with labeled undo and redo. IndexedDB stores images by content, large grids use virtualization and the workspace handles quota failures.',
      },
      {
        icon: 'sync',
        heading: 'Export and sharing',
        text: 'An offscreen renderer exports PNG, JPEG, WebP, SVG, PDF, JSON, ZIP or clipboard copies. Share links encode boards in the URL fragment and embeds are read-only.',
      },
      {
        icon: 'graph',
        heading: 'Community templates',
        text: 'The marketplace supports publishing, remixing, comparisons and consensus across criteria. Seed data preserves snapshots of the exact template releases.',
      },
      {
        icon: 'history',
        heading: 'Template Studio',
        text: 'Authors can recover drafts, reorder entries and edit covers and criteria. Each ranking, board or remix stays tied to the version its creator used.',
      },
      {
        icon: 'screen',
        heading: 'Workspace',
        text: 'I added palette controls, a focused Rank Mode using shared commands, item pool placement, a combined share and publish sheet and rate limits on password recovery.',
      },
      {
        icon: 'lock',
        heading: 'Accounts',
        text: 'Public profiles and a showcase editor let people share rankings. Email and password sign-in gates cloud actions.',
      },
      {
        icon: 'code',
        heading: 'Board customization',
        text: 'Boards support inline annotations, custom aspect ratios, cropping, trimming, image rotation and 12 themes with 12 text styles.',
      },
      {
        icon: 'server',
        heading: 'Application architecture',
        text: 'Feature modules share typed contracts. Zustand manages client state, Convex handles authentication and sync, and Cloudflare Workers serves the app.',
      },
      {
        icon: 'check',
        heading: 'Coverage',
        text: '206 Vitest files, 18 Python seed test files and 19 Playwright specs cover critical paths including drag and drop, templates, exports, sync and embeds.',
      },
    ],
    technologies: [
      'react',
      'typescript',
      'vite',
      'tailwind-css',
      'zustand',
      'dnd-kit',
      'react-router',
      'html-to-image',
      'jspdf',
      'react-easy-crop',
      'convex',
      'cloudflare-workers',
      'playwright',
      'vitest',
      'python',
    ],
    imagePath: '/assets/projects/images/tierlistbuilder.webp',
    imageWidth: 1600,
    imageHeight: 924,
    imageAlt: 'Tier List Builder app screenshot',
    liveUrl: 'https://tierlistbuilder.app',
  },
  {
    id: 'mdx-preview-for-vs-code',
    title: 'MDX Preview for VS Code',
    summary: 'Two rendering modes for MDX in VS Code',
    tagline:
      'Published VS Code and Open VSX extension with 17.9K+ combined installs, dual-mode rendering, and framework-aware component shims.',
    version: 'v1.7.9',
    period: {
      start: {
        year: 2026,
        month: 1,
      },
      isCurrent: true,
    },
    status: 'live',
    madeFor: 'Personal',
    feature: {
      tier: 'default',
      order: 3,
      shortTagline: 'Live MDX previews with 17.9K+ installs.',
      compactTagline: 'Live MDX previews in VS Code.',
      thumbnailMat: '#fff',
      thumbnailZoom: 1.15,
    },
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'layers',
        heading: 'Extension architecture',
        text: 'I rebuilt Xiaoyi Chen’s original extension as a host plus five workspace packages. esbuild bundles the Node.js host, Vite 8 builds the React 19 webview and mdx-forge supplies reusable compiler and runtime packages.',
      },
      {
        icon: 'shield',
        heading: 'Workspace trust',
        text: 'Safe mode renders static HTML with DOMPurify and a strict content security policy. Trusted workspaces can opt into full React evaluation with project settings.',
      },
      {
        icon: 'code',
        heading: 'Module resolution',
        text: 'The resolver tries framework shims, TypeScript paths, enhanced-resolve and file probes. The two MDX pipelines support Shiki, KaTeX, Mermaid, PlantUML and Graphviz.',
      },
      {
        icon: 'graph',
        heading: 'Framework support',
        text: 'The component registry includes 29 React shims for Docusaurus, Starlight, Nextra, Next.js and generic MDX, with generated code, 16 preview themes, 24 code themes and 17 example workspaces.',
      },
      {
        icon: 'screen',
        heading: 'Editor controls',
        text: '20 commands and 32 settings cover preview behavior, trust, themes, debugging, zoom, caches, synchronized scrolling, source navigation, HTML export and package-specific Tailwind handling.',
      },
      {
        icon: 'activity',
        heading: 'Startup and size',
        text: 'I fixed startup, cache and worker lifecycle races, added a TypeScript 7 CLI bridge and reduced the packaged extension from about 20.7 MB to 8.3 MB.',
      },
    ],
    technologies: [
      'typescript',
      'react',
      'mdx',
      'vite',
      'vs-code-extension-api',
      'esbuild',
      'vitest',
      'comlink',
      'tailwind-css',
      'dompurify',
      'shiki',
      'katex',
      'mermaid',
      'plantuml',
      'graphviz',
    ],
    imagePath: '/assets/projects/images/vsc-mdx.webp',
    imageWidth: 250,
    imageHeight: 251,
    imageAlt: 'MDX Preview for VS Code extension logo',
    repoUrl: 'https://github.com/ggfincke/vsc-mdx-preview',
    liveUrl:
      'https://marketplace.visualstudio.com/items?itemName=ggfincke.vsc-mdx-preview',
    additionalLinks: [
      {
        url: 'https://open-vsx.org/extension/ggfincke/vsc-mdx-preview',
        label: 'Open VSX',
      },
      {
        url: 'https://github.com/ggfincke/mdx-forge',
        label: 'mdx-forge',
      },
      {
        url: 'https://www.npmjs.com/package/mdx-forge',
        label: 'mdx-forge on npm',
      },
    ],
  },
  {
    id: 'mdx-forge',
    title: 'mdx-forge',
    summary: 'MDX compilation, diagnostics and browser evaluation',
    tagline:
      'Standalone MDX runtime toolkit for structured Safe Documents, HTML/React compilation, diagnostics, browser evaluation, and framework shims.',
    version: 'v0.11.0',
    period: {
      start: {
        year: 2026,
        month: 2,
      },
      isCurrent: true,
    },
    status: 'live',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: {
        availability: 'not-applicable',
        note: 'The runtime toolkit is represented by its public package and source documentation.',
      },
    },
    bulletPoints: [
      {
        icon: 'layers',
        heading: 'Package layout',
        text: 'Compiler, diagnostics, browser and component packages expose 19 public entry points. The ESM distribution includes framework styles and shared internal utilities.',
      },
      {
        icon: 'shield',
        heading: 'Safe documents',
        text: 'compileSafeDocument produces versioned JSON with closed schemas, typed literals, source ranges, URL checks and bounded traversal. It rejects unsafe raw or unknown elements and supports Markdown or MDX without React, browser or plugin dependencies.',
      },
      {
        icon: 'code',
        heading: 'Diagnostics',
        text: 'A host-independent API checks framework components, returns stable MDXF codes with original source ranges and parses frontmatter without evaluating it.',
      },
      {
        icon: 'server',
        heading: 'Browser runtime',
        text: 'A semaphore limits concurrent loads. The runtime tracks module dependencies, manages LRU caches and removes injected styles when dependents are unloaded.',
      },
      {
        icon: 'graph',
        heading: 'Component registry',
        text: 'I published shims for Docusaurus, Starlight, Nextra, Next.js and generic MDX consumers with cross-package Vitest coverage.',
      },
      {
        icon: 'terminal',
        heading: 'Claude Code plugin',
        text: 'The MCP plugin exposes render_mdx and list_components with Chromium screenshots and structured diagnostics.',
      },
    ],
    technologies: [
      'typescript',
      'react',
      'mdx',
      'unified',
      'shiki',
      'katex',
      'mermaid',
      'plantuml',
      'graphviz',
      'vitest',
      'mcp',
      'claude-code',
    ],
    repoUrl: 'https://github.com/ggfincke/mdx-forge',
    additionalLinks: [
      {
        url: 'https://www.npmjs.com/package/mdx-forge',
        label: 'npm',
      },
    ],
  },
  {
    id: 'repo-explainer',
    title: 'Repo Explainer',
    summary: 'Ask questions about a repo and get cited answers',
    tagline:
      'Cloudflare-native demo that turns public GitHub repositories into grounded, citation-backed chat sessions.',
    period: {
      start: {
        year: 2026,
        month: 3,
      },
    },
    status: 'complete',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: {
        availability: 'not-applicable',
        note: 'The completed demo is represented by its source and technical project details.',
      },
    },
    bulletPoints: [
      {
        icon: 'layers',
        heading: 'Repository ingestion',
        text: 'A React app and Worker API start a Cloudflare Workflow that checks repository URLs, resolves commits, filters files, downloads archives, chunks source and generates an overview.',
      },
      {
        icon: 'database',
        heading: 'Citations',
        text: 'D1 stores sessions, files, chunks and messages. Full-text search boosts paths and exact file matches so answers can cite files and line ranges.',
      },
      {
        icon: 'sync',
        heading: 'Session coordination',
        text: 'A Durable Object serializes updates for each chat, tracks referenced files, maintains rolling summaries and supports retrying or resetting a failed index.',
      },
      {
        icon: 'screen',
        heading: 'Chat interface',
        text: 'Recent sessions, progress, repository metrics, overviews and cited answers share Zod schemas and typed contracts with the API.',
      },
    ],
    technologies: [
      'typescript',
      'react',
      'vite',
      'cloudflare-workers',
      'cloudflare-workflows',
      'durable-objects',
      'd1',
      'workers-ai',
      'zod',
      'vitest',
    ],
    repoUrl: 'https://github.com/ggfincke/cloudflare_repo_explainer',
  },
  {
    id: 'opencode-to-ccusage',
    title: 'OpenCode to ccusage',
    summary: 'OpenCode session exports and combined usage reports',
    tagline:
      "CLI that exports OpenCode sessions to ccusage-compatible JSONL and unified reports; largely obsolete since Anthropic's January 2026 change.",
    period: {
      start: {
        year: 2025,
        month: 12,
      },
      end: {
        year: 2026,
        month: 1,
      },
    },
    status: 'complete',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: {
        availability: 'not-applicable',
        note: 'CLI utility currently represented with text-only project details.',
      },
    },
    bulletPoints: [
      {
        icon: 'database',
        heading: 'Session conversion',
        text: 'I converted OpenCode sessions to ccusage JSONL, grouped by project or directory.',
      },
      {
        icon: 'graph',
        heading: 'Combined reports',
        text: 'The reporting workflow merges OpenCode and Claude Code usage.',
      },
      {
        icon: 'history',
        heading: 'Export options',
        text: 'Users can filter by date, preview an export, choose an output directory, overwrite files and enable verbose logs.',
      },
      {
        icon: 'terminal',
        heading: 'Command line',
        text: 'Report, export and advanced commands pass flags through to ccusage.',
      },
    ],
    technologies: ['typescript', 'node-js', 'cli'],
    repoUrl: 'https://github.com/ggfincke/opencode-to-ccusage',
  },
  {
    id: 'reactive-workbench',
    title: 'Reactive Workbench',
    summary: 'VS Code automation based on workspace state',
    tagline:
      'Context-aware VS Code automation that adapts themes, panels, layouts, profiles, and editor features based on workspace state.',
    version: 'v1.0.2',
    period: {
      start: {
        year: 2025,
        month: 11,
      },
      end: {
        year: 2025,
        month: 12,
      },
    },
    status: 'paused',
    madeFor: 'Personal',
    contentStatus: {
      links: {
        availability: 'pending',
        note: 'Paused extension work is not published to a public repository or marketplace yet.',
      },
      media: {
        availability: 'pending',
        note: 'Screenshots will be captured when the extension work resumes.',
      },
    },
    bulletPoints: [
      {
        icon: 'layers',
        heading: 'Extension design',
        text: 'I extended reactive-themes into a general automation engine with a registry of rules, conditions and actions.',
      },
      {
        icon: 'code',
        heading: 'Rule evaluation',
        text: 'Rules run in priority order with first-match behavior, overlap detection and reusable mode bundles.',
      },
      {
        icon: 'sync',
        heading: 'Editor actions',
        text: '14 actions change themes, panels, layouts, notifications, tasks and commands. More than 17 conditions cover files, languages, debugging, tests, Git branches, time and diagnostics.',
      },
      {
        icon: 'activity',
        heading: 'Troubleshooting',
        text: 'The extension lints and tests rules, explains the active match and surfaces overlaps with usage history.',
      },
      {
        icon: 'shield',
        heading: 'Reversible changes',
        text: 'All actions go through VS Code APIs and support an optional safe mode.',
      },
      {
        icon: 'check',
        heading: 'Verification',
        text: 'Over 900 tests across 52 files cover the full pipeline, multiple actions, overlaps and composite conditions.',
      },
    ],
    technologies: ['typescript', 'node-js', 'vs-code-extension-api'],
  },
  {
    id: 'reactive-themes',
    title: 'Reactive Themes',
    summary: 'Automatic VS Code themes based on editor context',
    tagline:
      'Pre-release precursor to Reactive Workbench for automatic theme switching from declarative editor-context rules.',
    period: {
      start: {
        year: 2025,
        month: 11,
      },
    },
    status: 'complete',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: {
        availability: 'not-applicable',
        note: 'The extension precursor is represented by its public source and rule-engine details.',
      },
    },
    bulletPoints: [
      {
        icon: 'code',
        heading: 'Theme rules',
        text: 'The first matching rule selects a theme based on language, file glob, workspace, debug or test state, timers and diff or merge views.',
      },
      {
        icon: 'terminal',
        heading: 'Commands',
        text: 'Ten commands manage switching, reloading, rules, duplicate cleanup, testing, explanations and diagnostics.',
      },
      {
        icon: 'history',
        heading: 'Switching behavior',
        text: 'I debounced changes, restored the original theme and added overlap and unreachable-rule diagnostics with rule, trigger and lifecycle tests.',
      },
    ],
    technologies: [
      'typescript',
      'node-js',
      'vs-code-extension-api',
      'eslint',
      'prettier',
    ],
    repoUrl: 'https://github.com/ggfincke/reactive-themes',
  },
  {
    id: 'swimmate-v2',
    title: 'SwimMate v2',
    summary: 'Swim training on iPhone and Apple Watch',
    tagline:
      'Plan a swim on your iPhone, follow the sets on your Apple Watch and review your pace after you finish.',
    period: {
      start: {
        year: 2025,
        month: 10,
      },
      isCurrent: true,
    },
    status: 'in-development',
    madeFor: 'Personal',
    feature: {
      tier: 'extra',
      order: 4,
      shortTagline: 'AI swim workouts for iPhone and Apple Watch.',
      compactTagline: 'Swim plans for iPhone and Watch.',
      thumbnailPath: '/assets/projects/thumbs/swimmatev2.webp',
      thumbnailFocus: '50% 45%',
    },
    contentStatus: {
      links: {
        availability: 'private',
        note: 'Mobile and backend repositories remain private while the platform is in development.',
      },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'watch',
        heading: 'In the pool',
        text: 'The SwiftUI watch app shows live metrics while HealthKit records the swim. On iPhone, Swift Charts visualizes progress and SwiftData stores workouts.',
      },
      {
        icon: 'activity',
        heading: 'Training load',
        text: 'Pace profiles account for stroke, pool type and intensity when estimating workout duration. A Django command calculates weekly load and updates fitness estimates from recorded swims.',
      },
      {
        icon: 'sync',
        heading: 'Offline sync',
        text: 'The watch queues plans and completed workouts, retries delivery and waits for an exact acknowledgment. Pending changes sync in dependency order when the phone reconnects.',
      },
      {
        icon: 'history',
        heading: 'Workout generation',
        text: 'Workers validate AI workouts against a schema and checkpoint the repair step. Each user’s jobs can be queued and replayed idempotently, with worker leases, bounded retries, cancellation and protection against stale writes.',
      },
      {
        icon: 'screen',
        heading: 'Workout revisions',
        text: 'AI can also revise an existing workout. The iPhone app shows the proposed changes against the draft before you apply them.',
      },
      {
        icon: 'code',
        heading: 'Backend',
        text: 'The Django 5.2 and DRF 3.18 API uses rotating JWTs, OpenAPI docs, request IDs and a separate generation throttle. Docker Compose runs the service with PostgreSQL 16.',
      },
      {
        icon: 'layers',
        heading: 'Workout lifecycle',
        text: 'One workout moves from planning and scheduling to watch execution and review. Workouts, schedules and weekly goals use mutation IDs, revision checks and deletion records to resolve conflicts.',
      },
      {
        icon: 'lock',
        heading: 'Health data',
        text: 'An actor manages token refresh and Keychain storage. Reviewed HealthKit imports use workout IDs to prevent duplicate swims.',
      },
      {
        icon: 'database',
        heading: 'Earlier retrieval system',
        text: 'I built and later retired a hybrid search pipeline that combined pgvector and text-embedding-3-large with Postgres full-text search using reciprocal rank fusion. It included a 48-case offline evaluation suite.',
      },
    ],
    technologies: [
      'swift',
      'swiftui',
      'watchos',
      'healthkit',
      'watchconnectivity',
      'swift-charts',
      'swiftdata',
      'django',
      'django-rest-framework',
      'postgresql',
      'pgvector',
      'openai',
      'llm-evaluation',
      'jwt',
      'python',
      'openapi',
      'docker-compose',
      'pytest',
      'ios',
    ],
    imagePath: '/assets/projects/images/swimmatev2.webp',
    imageWidth: 1600,
    imageHeight: 1780,
    imageAlt:
      'SwimMate on an iPhone and an Apple Watch with sample data. The phone shows the Threshold 100s workout, 2,400 yards, with a lane line colored by effort. The watch shows swim metrics: 46:24 elapsed, 2,400 yards, 96 laps, 148 bpm, 412 calories and a 1:56 pace per 100 yards.',
  },
  {
    id: 'portfolio-website-v2',
    title: 'Portfolio Website v2',
    summary: 'The portfolio you’re browsing, built with React and Vite',
    tagline:
      "The site you're on: a minimalist, section-based, content-driven portfolio with tag-to-production Cloudflare Pages delivery.",
    // only the dev server shows this one; builds use package.json's
    version: 'v2.14.0',
    period: {
      start: {
        year: 2025,
        month: 10,
      },
      isCurrent: true,
    },
    status: 'live',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'code',
        heading: 'Frontend',
        text: 'I built this site with Vite 8, React 19, strict TypeScript 6, Tailwind CSS 4 and React Router 7.',
      },
      {
        icon: 'layers',
        heading: 'Page structure',
        text: 'Each section owns its components and utilities. Separate content files supply the data so I can edit a project without touching its layout.',
      },
      {
        icon: 'screen',
        heading: 'Visual design',
        text: 'The Material Theme Ocean HC palette distinguishes over 170 technologies in six categories. Staggered entrances respect reduced motion preferences.',
      },
      {
        icon: 'terminal',
        heading: 'Tooling',
        text: 'The workspace uses ESLint 10, Prettier 3, TypeScript project references, verbatim module syntax and shared import aliases.',
      },
      {
        icon: 'check',
        heading: 'Delivery',
        text: 'Bun runs Vitest, axe, Lighthouse, Playwright screenshots and content and link checks. Release tags trigger deployment to Cloudflare Pages.',
      },
    ],
    technologies: [
      'react',
      'typescript',
      'vite',
      'bun',
      'tailwind-css',
      'react-router',
      'vitest',
      'playwright',
      'eslint',
      'prettier',
    ],
    imagePath: '/assets/projects/images/portfoliov2.webp',
    imageWidth: 1600,
    imageHeight: 1033,
    imageAlt: 'Portfolio website v2 screenshot',
    repoUrl: 'https://github.com/ggfincke/fincke.dev-v2',
    liveUrl: 'https://fincke.dev',
  },
  {
    id: 'minecart',
    title: 'Minecart v1',
    summary: 'First-generation Minecraft server manager for Discord',
    tagline:
      'Archived first iteration of a web/API-first Minecraft server manager for local Docker and prerequisite-gated AWS EC2, with multi-tenant controls and a Discord companion (v0.14.0); succeeded by Minecart v2.',
    period: {
      start: {
        year: 2025,
        month: 9,
      },
      end: {
        year: 2026,
        month: 8,
      },
    },
    status: 'complete',
    madeFor: 'Personal',
    contentStatus: {
      links: {
        availability: 'private',
        note: 'Discord bot deployment and server-management code are not published publicly.',
      },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'code',
        heading: 'Management API',
        text: 'I built 56 endpoint contracts across 11 Hono modules with Zod validation, OpenAPI and Scalar docs, dependency injection, rate limits, API keys and webhooks.',
      },
      {
        icon: 'screen',
        heading: 'Dashboard',
        text: 'The React, Vite and Tailwind dashboard supports Discord OAuth sessions with HttpOnly cookies and CSRF checks, server lists, a provider catalog and provisioning.',
      },
      {
        icon: 'sync',
        heading: 'Provisioning',
        text: 'The API reports, lists and cancels provisioning jobs, with one active job per server. Other routes create, start, stop and restart servers.',
      },
      {
        icon: 'server',
        heading: 'Hosting providers',
        text: 'A shared interface runs commands through local Docker or AWS Systems Manager on existing EC2 instances. Creating new hosted servers stayed disabled. RCON and mcstatus.io supply live status.',
      },
      {
        icon: 'history',
        heading: 'Server automation',
        text: 'I automated idle shutdown, scheduled starts and stops, crash recovery and backup retention.',
      },
      {
        icon: 'layers',
        heading: 'Content management',
        text: 'Modrinth supports mod search and installation. I added resource pack hash checks, Paper version switching, blue/green deployment and disposable staging worlds.',
      },
      {
        icon: 'shield',
        heading: 'Tenant controls',
        text: 'Server registration, four permission levels, channel bindings, usage quotas and audit logs keep tenants separate.',
      },
      {
        icon: 'terminal',
        heading: 'Discord controls',
        text: 'As management moved to the web API, Discord retained interactive controls for status, lifecycle operations, logs, backups, worlds, performance, players and configuration.',
      },
    ],
    technologies: [
      'typescript',
      'node-js',
      'hono',
      'zod',
      'prisma',
      'postgresql',
      'react',
      'vite',
      'tailwind-css',
      'docker',
      'docker-compose',
      'rcon',
      'aws',
      'ec2',
      'ssm',
      'cloudwatch',
      's3',
      'discord-js',
    ],
    imagePath: '/assets/projects/images/minecart.webp',
    imageWidth: 986,
    imageHeight: 792,
    imageAlt: 'Minecart Discord bot screenshot',
  },
  {
    id: 'hopper',
    title: 'Hopper',
    summary: 'Inventory and order management with Spring Boot',
    tagline:
      'Hybrid inventory-management system with Java/Spring Boot orchestration and an OpenAPI-backed Go marketplace contract stub.',
    period: {
      start: {
        year: 2025,
        month: 9,
      },
      end: {
        year: 2025,
        month: 11,
      },
    },
    status: 'paused',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: {
        availability: 'not-applicable',
        note: 'Backend and marketplace-integration project has no stable public UI capture.',
      },
    },
    bulletPoints: [
      {
        icon: 'graph',
        heading: 'Service boundaries',
        text: 'Spring Boot coordinates inventory operations. An OpenAPI contract separates the Java service from a Go stub for future marketplace integrations.',
      },
      {
        icon: 'lock',
        heading: 'Authentication',
        text: 'Spring Security enforces admin, user and API client roles with JWT access and refresh tokens.',
      },
      {
        icon: 'shield',
        heading: 'Credential storage',
        text: 'Credentials use AES-256-GCM with PBKDF2 key derivation and versioned metadata for key rotation.',
      },
      {
        icon: 'database',
        heading: 'Database design',
        text: '13 Flyway migrations define a normalized PostgreSQL schema with foreign keys, composite uniqueness constraints and performance indexes.',
      },
      {
        icon: 'layers',
        heading: 'Order lifecycle',
        text: 'A state machine applies business rules and stock updates as orders move from pending through confirmation, payment, processing, shipping and delivery.',
      },
      {
        icon: 'sync',
        heading: 'External orders',
        text: 'A Spring Batch reader, processor and writer import orders through a MarketplaceClient interface.',
      },
      {
        icon: 'code',
        heading: 'Go contract stub',
        text: 'The OpenAPI 3.1 stub covers listings and orders with idempotency handling, defined errors and sample fixtures.',
      },
      {
        icon: 'screen',
        heading: 'Dashboard',
        text: 'The React 19 and TypeScript dashboard integrates authentication and sessions with route guards and saved themes. Products, metrics, charts and orders still use mock data.',
      },
      {
        icon: 'check',
        heading: 'Verification',
        text: 'The project includes 15 executable Java test classes, a Go contract test and a Bruno HTTP collection.',
      },
    ],
    technologies: [
      'java',
      'spring-boot',
      'spring-data-jpa',
      'postgresql',
      'flyway',
      'h2',
      'spring-security',
      'jwt',
      'spring-batch',
      'actuator',
      'gradle',
      'docker',
      'docker-compose',
      'go',
      'openapi',
      'react',
      'typescript',
      'vite',
      'tailwind-css',
      'react-router',
    ],
    repoUrl: 'https://github.com/ggfincke/hopper',
  },
  {
    id: 'ff7-decomp',
    title: 'FF7 Decompilation',
    summary: 'Rebuilding Final Fantasy VII in byte-matching C',
    tagline:
      'Matching decompilation of Final Fantasy VII (PS1) to byte-identical C; MIPS function promotion w/ binary-exact CI.',
    period: {
      start: {
        year: 2026,
        month: 2,
      },
      isCurrent: true,
    },
    status: 'experimental',
    madeFor: 'Personal',
    contentStatus: {
      links: {
        availability: 'private',
        note: 'Personal fork of the ff7-decomp project; the working tree is kept private.',
      },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'git',
        heading: 'Personal fork',
        text: 'I reduced functions using INCLUDE_ASM from 2,376 to 126 in my fork of Xeeynamo’s ff7-decomp. Each replacement must match the original binary.',
      },
      {
        icon: 'activity',
        heading: 'Overall progress',
        text: 'Including upstream work, 2,933 of 3,059 functions (95.9%) compile without INCLUDE_ASM across the main executable and 16 overlays. Of those, 204 still use inline assembly or .word wrappers.',
      },
      {
        icon: 'code',
        heading: 'Plain C replacements',
        text: 'I replaced 559 legacy wrappers with plain C, adapting some from upstream. Each change required a reviewed ledger entry and a byte-identical build.',
      },
      {
        icon: 'graph',
        heading: 'Compiler investigation',
        text: 'Reading GCC 2.7.2’s sched.c and emit-rtl.c ruled out a translation-unit optimization theory. I traced mismatches to aspsx versions, stabs sizing, dead-code frame inflation and cross-overlay effects.',
      },
      {
        icon: 'terminal',
        heading: 'Assembler fixes',
        text: 'I fixed write-after-write NOP handling in the vendored maspsx and added per-function assembler and compiler recipes.',
      },
      {
        icon: 'layers',
        heading: 'Promotion tooling',
        text: 'My Python pipeline checks Docker-generated SHA-1 attestations and receipts. I added register allocation diffs, batch scanning and Go build commands, backed by 297 tooling tests.',
      },
      {
        icon: 'check',
        heading: 'Binary matching',
        text: 'GitHub Actions verifies 17 SHA-1 checksums against the original binaries. A Docker image reproduces the build locally.',
      },
      {
        icon: 'database',
        heading: 'Symbols and types',
        text: 'I named 1,162 functions previously known only by address and classified and fixed thousands of type errors and raw pointer casts.',
      },
    ],
    technologies: [
      'c',
      'mips-assembly',
      'go',
      'python',
      'docker',
      'ninja',
      'github-actions',
      'reverse-engineering',
    ],
    imagePath: '/assets/projects/images/ff7-decomp.webp',
    imageWidth: 1400,
    imageHeight: 1256,
    imageAlt:
      'Side-by-side asm-differ output for a Final Fantasy VII world map function, with the original MIPS assembly on the left, a not-yet-matching C version on the right, and the differences in color.',
  },
  {
    id: 'humaneval-extensions-pass-k-study',
    title: 'HumanEval Extensions & pass@k Study',
    summary: 'Local model evaluation across 164 HumanEval tasks',
    tagline:
      'Local-LLM coding-evaluation research fork with concurrent Ollama generation, unbiased pass@k, coverage@k, and structured experiment artifacts.',
    period: {
      start: {
        year: 2025,
        month: 9,
      },
    },
    status: 'complete',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'terminal',
        heading: 'Generation',
        text: 'I extended OpenAI HumanEval with concurrent Ollama generation, deterministic sampling, bounded retries with backoff, structured results and evaluation on task subsets.',
      },
      {
        icon: 'activity',
        heading: 'Experiments',
        text: 'I scored 32,800 completions from GPT-OSS 20B across all 164 tasks. Raising the temperature from 0.2 to 0.8 increased the share of tasks with 25 or more distinct passing answers from 47% to 71%, while pass@5 stayed near 99%.',
      },
      {
        icon: 'screen',
        heading: 'Analysis',
        text: 'I implemented unbiased pass@k, distinct coverage@k and optional 10,000-iteration bootstrap intervals, built dataset exports and comparison plots and published an analysis of the trade-offs.',
      },
    ],
    technologies: [
      'python',
      'ollama',
      'llm-evaluation',
      'numpy',
      'pandas',
      'matplotlib',
    ],
    imagePath: '/assets/projects/images/humaneval-pass-at-k.webp',
    imageWidth: 1280,
    imageHeight: 800,
    imageAlt:
      'Line chart of GPT-OSS 20B on HumanEval. At temperature 0.8, 71% of tasks have at least 25 distinct passing answers, compared with 47% at temperature 0.2.',
    repoUrl: 'https://github.com/ggfincke/pass-k-deeper-dive',
    additionalLinks: [
      {
        url: 'https://medium.com/@ggfincke/how-pass-k-is-used-to-evaluate-llm-coding-performance-296e5c4565bc',
        label: 'Technical article',
      },
    ],
  },
  {
    id: 'loom',
    title: 'Loom',
    summary: 'AI resume tailoring with interactive diff review',
    tagline:
      'AI-powered resume tailoring CLI with structured edits and diff review.',
    period: {
      start: {
        year: 2025,
        month: 8,
      },
      end: {
        year: 2025,
        month: 12,
      },
    },
    status: 'complete',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'terminal',
        heading: 'Command line',
        text: 'Four Typer commands split, tailor, generate and apply resume edits with configurable defaults and 29 color themes.',
      },
      {
        icon: 'git',
        heading: 'Editing workflow',
        text: 'Structured JSON operations support replacements, insertions, deletions and prompts with interactive diff resolution and error policies. Edits preserve DOCX, LaTeX and Typst formatting.',
      },
      {
        icon: 'server',
        heading: 'Model providers',
        text: 'A registry selects OpenAI, Anthropic or Ollama, with response caching by age and recent use.',
      },
      {
        icon: 'check',
        heading: 'Job matching',
        text: 'I added ATS checks, batch processing, fit scores, keyword coverage matrices and automatic reruns in watch mode.',
      },
    ],
    technologies: [
      'python',
      'typer',
      'rich',
      'openai',
      'anthropic',
      'ollama',
      'docx',
      'latex',
      'typst',
      'json',
      'cli',
    ],
    imagePath: '/assets/projects/images/loom.webp',
    imageWidth: 954,
    imageHeight: 774,
    imageAlt: 'Loom CLI terminal screenshot',
    repoUrl: 'https://github.com/ggfincke/loom',
  },
  {
    id: 'conduit',
    title: 'Conduit',
    summary: 'Spotify and Apple Music account linking and track matching',
    tagline:
      'Cross-platform music hub for connecting Spotify and Apple Music accounts and building an ISRC-based foundation for unified libraries and playlist transfer.',
    period: {
      start: {
        year: 2025,
        month: 5,
      },
      end: {
        year: 2026,
        month: 1,
      },
    },
    status: 'paused',
    madeFor: 'Personal',
    contentStatus: {
      links: {
        availability: 'private',
        note: 'Repository is private while the account-connection and playlist-transfer workflows are paused.',
      },
      media: {
        availability: 'pending',
        note: 'UI screenshots will be captured when development resumes.',
      },
    },
    bulletPoints: [
      {
        icon: 'screen',
        heading: 'Navigation',
        text: 'The Next.js 16 app separates public and authenticated pages and shares layout and navigation across account flows.',
      },
      {
        icon: 'lock',
        heading: 'Account linking',
        text: 'Spotify uses OAuth with PKCE. Apple Music uses MusicKit and developer JWTs. The app handles callbacks, token refresh, saved connections and provider-specific validation.',
      },
      {
        icon: 'graph',
        heading: 'Track matching',
        text: 'An ISRC-based schema links recordings across catalogs as a foundation for unified libraries and playlist transfer.',
      },
      {
        icon: 'database',
        heading: 'Data model',
        text: 'Typed platform, account, playlist and track models use Supabase persistence and generated database types. UI modules are grouped by feature.',
      },
    ],
    technologies: [
      'next-js',
      'react',
      'typescript',
      'supabase',
      'tailwind-css',
      'jwt',
    ],
  },
  {
    id: 'trackbasket',
    title: 'TrackBasket',
    summary: 'Price tracking across 30,000+ products and multiple stores',
    tagline:
      'AI-assisted price tracking across a 30k+ product catalog from multiple retailers.',
    period: {
      start: {
        year: 2025,
        month: 5,
      },
      end: {
        year: 2025,
        month: 7,
      },
    },
    status: 'complete',
    madeFor: 'Bolt Hackathon',
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'terminal',
        heading: 'Shopping by chat',
        text: 'An OpenAI and Supabase workflow turns a natural language request into a structured basket.',
      },
      {
        icon: 'sync',
        heading: 'Catalog updates',
        text: 'I built automated collection, normalization and real-time updates for retailer listings, with EasyOCR and OpenCV for image recognition.',
      },
      {
        icon: 'server',
        heading: 'Backend',
        text: 'Three Supabase Edge Functions handle basket creation, alternatives and notifications. The backend uses pg_trgm search, UPC matching and event-driven email.',
      },
      {
        icon: 'graph',
        heading: 'Product matching',
        text: 'UPC matching correlates prices across retailers. AI recommendations suggest alternative products.',
      },
      {
        icon: 'activity',
        heading: 'Alerts',
        text: 'Shared baskets support alerts for price drops, stock changes and product updates.',
      },
      {
        icon: 'screen',
        heading: 'Price history',
        text: 'The responsive interface shows price trends alongside recommendations.',
      },
    ],
    technologies: [
      'typescript',
      'python',
      'supabase',
      'next-js',
      'react',
      'openai',
      'postgresql',
      'opencv',
      'easyocr',
    ],
    imagePath: '/assets/projects/images/trackbasket.webp',
    imageWidth: 1600,
    imageHeight: 921,
    imageAlt: 'TrackBasket app screenshot',
    repoUrl: 'https://github.com/ggfincke/BoltHackathon',
  },
  {
    id: 'portfolio-website-v1',
    title: 'Portfolio Website v1',
    summary: 'The retired Next.js version of my portfolio',
    tagline:
      'Previous Next.js portfolio site, now retired and superseded by v2.',
    period: {
      start: {
        year: 2025,
        month: 3,
      },
      end: {
        year: 2025,
        month: 9,
      },
    },
    status: 'complete',
    madeFor: 'Personal',
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'screen',
        heading: 'Frontend',
        text: 'I built a responsive Next.js, TypeScript and Tailwind site with custom components, subtle motion and a focus on accessibility and performance.',
      },
      {
        icon: 'layers',
        heading: 'Themes',
        text: 'A build script generated CSS variables for six themes from TypeScript configuration. Visitors switched themes with next-themes.',
      },
      {
        icon: 'sync',
        heading: 'Delivery',
        text: 'Vercel deployments ran alongside Lighthouse CI checks, automated prereleases and version tags.',
      },
      {
        icon: 'history',
        heading: 'Retirement',
        text: 'I replaced this version with the simpler client-side architecture in v2.',
      },
    ],
    technologies: [
      'next-js',
      'react',
      'typescript',
      'tailwind-css',
      'github-actions',
      'ci-cd',
      'figma',
    ],
    imagePath: '/assets/projects/images/portfolio.webp',
    imageWidth: 1600,
    imageHeight: 923,
    imageAlt: 'Portfolio website v1 screenshot',
    repoUrl: 'https://github.com/ggfincke/fincke.dev',
  },
  {
    id: 'beacon',
    title: 'Beacon',
    summary: 'Django product tracking across multiple retailers',
    tagline:
      'Early multi-retailer product tracking platform centered on Django APIs, baskets, listings, and background scraping.',
    period: {
      start: {
        year: 2025,
        month: 4,
      },
      end: {
        year: 2025,
        month: 5,
      },
    },
    status: 'complete',
    madeFor: 'Personal',
    contentStatus: {
      links: {
        availability: 'private',
        note: 'The archived precursor repository is private.',
      },
      media: {
        availability: 'archived',
        note: 'No stable screenshot was retained for this early product-tracking platform.',
      },
    },
    bulletPoints: [
      {
        icon: 'database',
        heading: 'Data model',
        text: 'I modeled users, products, retailers, listings, baskets and scraping services with serializers, views, Django admin tools and an entity relationship diagram.',
      },
      {
        icon: 'server',
        heading: 'Background work',
        text: 'A Docker stack runs PostgreSQL, Redis and Celery with separate settings for local work and tests. Workers collect price and availability data.',
      },
      {
        icon: 'code',
        heading: 'API and collection',
        text: 'Retailer, listing, basket and product endpoints connect to crawlers and database services. End-to-end collection checks carried into TrackBasket.',
      },
    ],
    technologies: [
      'python',
      'django',
      'redis',
      'celery',
      'docker-compose',
      'web-scraping',
      'postgresql',
    ],
  },
  {
    id: 'instock',
    title: 'InStock',
    summary: 'Price and restock alerts through Discord',
    tagline:
      'Multi-retailer stock & price tracker w/ Discord alerts; precursor to TrackBasket.',
    period: {
      start: {
        year: 2024,
        month: 12,
      },
      end: {
        year: 2025,
        month: 4,
      },
    },
    status: 'complete',
    madeFor: 'Personal',
    contentStatus: {
      links: {
        availability: 'archived',
        note: 'Precursor project is retained as portfolio history without a public repository or live deployment.',
      },
      media: {
        availability: 'archived',
        note: 'No stable screenshot was retained for the archived precursor project.',
      },
    },
    bulletPoints: [
      {
        icon: 'activity',
        heading: 'Product alerts',
        text: 'InStock detected restocks and price drops across Amazon, Walmart, Target and Best Buy.',
      },
      {
        icon: 'server',
        heading: 'Collection',
        text: 'Django and PostgreSQL stored listings. Redis and Celery scheduled work, with Selenium for collection and EasyOCR and OpenCV for image recognition.',
      },
      {
        icon: 'sync',
        heading: 'Discord integration',
        text: 'A Discord.py bot used a JWT-authenticated Django REST API with roughly 16 endpoints and received notifications through Redis pub/sub.',
      },
    ],
    technologies: [
      'python',
      'django',
      'django-rest-framework',
      'postgresql',
      'selenium',
      'redis',
      'celery',
      'docker',
      'discord-py',
      'opencv',
      'easyocr',
    ],
  },
  {
    id: 'deep-learning-architecture-comparison-and-analysis-for-cifar-10',
    title: 'Deep Learning Architecture Comparison & Analysis for CIFAR-10',
    summary: 'Comparing four image classifiers on CIFAR-10',
    tagline: 'DenseNet121 vs CNN/ResNet50/RFM on CIFAR-10.',
    period: {
      start: {
        year: 2024,
        month: 11,
      },
      end: {
        year: 2024,
        month: 12,
      },
    },
    status: 'complete',
    madeFor: 'Penn State',
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'activity',
        heading: 'Test accuracy',
        text: 'We trained three networks from scratch for 10 epochs. DenseNet121 reached 74%, ahead of a baseline CNN at 69% and ResNet50 at 47%.',
      },
      {
        icon: 'layers',
        heading: 'Random features',
        text: 'In a separate experiment, logistic regression on 16,000 random Fourier features reached 51.6%, compared with 69.9% for a CNN.',
      },
      {
        icon: 'graph',
        heading: 'Evaluation',
        text: 'We documented optimization problems, training curves and future work, including accuracy, precision, recall and F1 for the CNN and RFM.',
      },
    ],
    technologies: [
      'python',
      'tensorflow',
      'keras',
      'numpy',
      'pandas',
      'matplotlib',
      'seaborn',
      'scikit-learn',
      'deep-learning',
      'cnn',
      'resnet',
      'densenet',
      'latex',
      'random-fourier-features',
    ],
    imagePath: '/assets/projects/images/452final.webp',
    imageWidth: 1270,
    imageHeight: 1138,
    imageAlt: 'MATH 452 Final Report screenshot',
    repoUrl: 'https://github.com/ggfincke/MATH452_projects',
    liveUrl: '/assets/projects/documents/MATH_452_-_Final_Report.pdf',
    collaborators: [
      {
        name: 'Jacob Goulet',
      },
      {
        name: 'Tyler Rossi',
      },
      {
        name: 'Diego Bueno',
      },
      {
        name: 'Javier Pozo Miranda',
      },
      {
        name: 'Duong Bao',
      },
    ],
  },
  {
    id: 'computer-architecture-projects',
    title: 'Computer Architecture Projects',
    summary: 'Cache and branch prediction experiments in SimpleScalar',
    tagline:
      'Cache/memory exploration and branch-prediction analysis on SimpleScalar.',
    period: {
      start: {
        year: 2024,
        month: 9,
      },
      end: {
        year: 2024,
        month: 12,
      },
    },
    status: 'complete',
    madeFor: 'Penn State',
    contentStatus: {
      links: {
        availability: 'not-applicable',
        note: 'Course project collection is summarized without publishing separate artifacts.',
      },
      media: {
        availability: 'not-applicable',
        note: 'Architecture experiments are represented by text rather than a UI screenshot.',
      },
    },
    bulletPoints: [
      {
        icon: 'layers',
        heading: 'Memory hierarchy',
        text: 'I built a framework to vary cache and memory configurations, validate them automatically and evaluate them across benchmarks.',
      },
      {
        icon: 'code',
        heading: 'Branch prediction',
        text: 'I compared static, one-bit, two-bit, bimodal, gshare and hybrid predictors using accuracy and misprediction rates.',
      },
      {
        icon: 'activity',
        heading: 'Results',
        text: 'I documented the measured trade-offs and recommendations in detailed reports.',
      },
    ],
    technologies: [
      'c-cpp',
      'simplescalar',
      'python',
      'cache-hierarchies',
      'branch-prediction',
      'performance-analysis',
    ],
  },
  {
    id: 'tcghub',
    title: 'TCGhub',
    summary: 'Trading card marketplace with hand-written SQL',
    tagline: 'TCGplayer-style marketplace clone with hand-rolled SQL.',
    period: {
      start: {
        year: 2024,
        month: 9,
      },
      end: {
        year: 2024,
        month: 12,
      },
    },
    status: 'complete',
    madeFor: 'Penn State',
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'database',
        heading: 'Schema',
        text: 'We built a React and Express marketplace on a SQLite schema with 13 tables, foreign keys, composite keys and indexes.',
      },
      {
        icon: 'code',
        heading: 'API',
        text: '27 Express routes handle bcrypt authentication, the cart, a simulated checkout and price histories for Chart.js.',
      },
      {
        icon: 'screen',
        heading: 'Card search',
        text: 'Hand-written SQL powers search and filters for rarity and expansion in the responsive Tailwind UI. The project scored above 100%.',
      },
    ],
    technologies: [
      'react',
      'node-js',
      'sql',
      'sqlite',
      'tailwind-css',
      'express',
    ],
    imagePath: '/assets/projects/images/tcghub2.webp',
    imageWidth: 1600,
    imageHeight: 856,
    imageAlt: 'TCGhub app screenshot',
    repoUrl: 'https://github.com/ggfincke/TCGhub',
    collaborators: [
      {
        name: 'Yash Tumuluri',
      },
    ],
  },
  {
    id: 'traditional-machine-learning-methods-exploration-for-mnist',
    title: 'Traditional Machine Learning Methods Exploration for MNIST',
    summary: 'Digit classification with KNN, logistic regression and SVM',
    tagline: 'Classical ML baselines for MNIST with KNN/LR/SVM.',
    period: {
      start: {
        year: 2024,
        month: 9,
      },
      end: {
        year: 2024,
        month: 10,
      },
    },
    status: 'complete',
    madeFor: 'Penn State',
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'activity',
        heading: 'Classification',
        text: 'On 10,000 images, the RBF SVM reached 95.3% accuracy, KNN 94.4% and logistic regression 91.1%. I compared confusion matrices, precision, recall and F1.',
      },
      {
        icon: 'layers',
        heading: 'Preprocessing',
        text: 'I normalized pixels to [0, 1], flattened images to 784 features and stratified the train/test split. I also explored K-Means and PCA. The project earned 100%.',
      },
    ],
    technologies: [
      'python',
      'scikit-learn',
      'numpy',
      'pandas',
      'matplotlib',
      'seaborn',
      'machine-learning',
      'latex',
    ],
    imagePath: '/assets/projects/images/452midterm.webp',
    imageWidth: 1248,
    imageHeight: 666,
    imageAlt: 'MATH 452 Midterm Report screenshot',
    repoUrl: 'https://github.com/ggfincke/MATH452_projects',
    liveUrl: '/assets/projects/documents/MATH_452_Midterm_Report.pdf',
  },
  {
    id: 'optimus',
    title: 'OPTIMUS',
    summary: 'A Discord bot fine-tuned to write like a friend',
    tagline:
      'Discord bot that replies in a friend’s writing style, using a fine-tuned GODEL model.',
    period: {
      start: {
        year: 2024,
        month: 2,
      },
      end: {
        year: 2024,
        month: 9,
      },
    },
    status: 'complete',
    madeFor: 'Personal',
    contentStatus: {
      links: {
        availability: 'archived',
        note: 'Experimental bot code and deployment are no longer published publicly.',
      },
      media: {
        availability: 'archived',
        note: 'No stable screenshot was retained for the archived Discord bot.',
      },
    },
    bulletPoints: [
      {
        icon: 'activity',
        heading: 'Fine-tuning',
        text: 'I fine-tuned Microsoft’s 223M-parameter GODEL model on an RTX 3090 with a heavily modified version of its training script.',
      },
      {
        icon: 'database',
        heading: 'Dataset',
        text: 'I built the dataset from 34,623 replies, pairing each with as much prior conversation as fit in 512 tokens.',
      },
      {
        icon: 'terminal',
        heading: 'Discord controls',
        text: 'The bot runs the model locally and keeps conversation history and reply timing separate for each channel. Slash commands control automatic replies and settings.',
      },
    ],
    technologies: [
      'python',
      'transformers',
      'pytorch',
      'pandas',
      'discord-py',
      'huggingface',
      'apscheduler',
    ],
  },
  {
    id: 'covid-19-case-surveillance-analysis',
    title: 'COVID-19 Case Surveillance Analysis',
    summary: 'Exploring public health surveillance data in Python',
    tagline: 'Large-scale public health data exploration in Python.',
    period: {
      start: {
        year: 2024,
        month: 5,
      },
      end: {
        year: 2024,
        month: 8,
      },
    },
    status: 'complete',
    madeFor: 'Penn State',
    contentStatus: {
      links: {
        availability: 'not-applicable',
        note: 'Course data-analysis submission is summarized without public artifacts.',
      },
      media: {
        availability: 'not-applicable',
        note: 'Analysis work is represented by project details rather than retained screenshots.',
      },
    },
    bulletPoints: [
      {
        icon: 'database',
        heading: 'Analysis pipeline',
        text: 'I used pandas, NumPy and scikit-learn to explore surveillance data and compare linear and logistic regression, SVM, KNN and tree models.',
      },
      {
        icon: 'screen',
        heading: 'Final report',
        text: 'The final project covered preprocessing, visualization and analysis of surveillance records and earned 100%.',
      },
    ],
    technologies: [
      'python',
      'machine-learning',
      'pandas',
      'numpy',
      'scikit-learn',
      'matplotlib',
      'seaborn',
      'jupyter',
    ],
    collaborators: [
      {
        name: 'Edwin Clatus',
      },
      {
        name: 'Sahit Botta',
      },
    ],
  },
  {
    id: 'betterbettor',
    title: 'BetterBettor',
    summary: 'Sports betting prototype on Ethereum',
    tagline: 'Sports betting dApp prototype on Ethereum.',
    period: {
      start: {
        year: 2024,
        month: 3,
      },
      end: {
        year: 2024,
        month: 5,
      },
    },
    status: 'complete',
    madeFor: 'Penn State',
    contentStatus: {
      links: {
        availability: 'not-applicable',
        note: 'Course dApp submission is summarized without a maintained public deployment.',
      },
      media: {
        availability: 'archived',
        note: 'No reliable screenshot was retained for the completed course project.',
      },
    },
    bulletPoints: [
      {
        icon: 'code',
        heading: 'Smart contract',
        text: 'A Solidity contract records wagers and caps potential payouts. The owner enters the results. Bettors connect through MetaMask.',
      },
      {
        icon: 'screen',
        heading: 'Betting page',
        text: 'I built the Next.js and React interface, which lists the day’s NBA matchups with sample odds.',
      },
    ],
    technologies: [
      'solidity',
      'next-js',
      'ethereum',
      'web3-js',
      'metamask',
      'react',
    ],
  },
  {
    id: 'swimmate',
    title: 'SwimMate',
    summary: 'The original swim tracker for iPhone and Apple Watch',
    tagline: 'Native iOS/watchOS swimming workout tracker.',
    period: {
      start: {
        year: 2024,
        month: 2,
      },
      end: {
        year: 2024,
        month: 6,
      },
    },
    status: 'complete',
    madeFor: 'Penn State',
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      {
        icon: 'layers',
        heading: 'Workout history',
        text: 'Swimmers can plan, record and save workouts, then review their history and progress.',
      },
      {
        icon: 'activity',
        heading: 'Swim metrics',
        text: 'HealthKit and SwiftUI support workout entry and lap timing. Swift Charts shows pace, SWOLF, distance and calories after each swim.',
      },
      {
        icon: 'watch',
        heading: 'Apple Watch',
        text: 'The companion app receives sets through WatchConnectivity and shows distance, laps, calories and elapsed time with Water Lock.',
      },
      {
        icon: 'graph',
        heading: 'Training goals',
        text: 'Swimmers get live feedback on distance, time and calorie goals in the pool and GPS-tracked open water.',
      },
      {
        icon: 'check',
        heading: 'Course project',
        text: 'The original CMPSC 475 submission earned 100%.',
      },
    ],
    technologies: [
      'swift',
      'swiftui',
      'healthkit',
      'watchkit',
      'watchos',
      'swift-charts',
      'watchconnectivity',
      'ios',
    ],
    imagePath: '/assets/projects/images/swimmate.webp',
    imageWidth: 1600,
    imageHeight: 1700,
    imageAlt: 'SwimMate app screenshot',
    repoUrl: 'https://github.com/ggfincke/SwimMate-v1',
  },
  {
    id: 'ios-application-development-projects',
    title: 'iOS Application Development Projects',
    summary: 'Five iOS apps covering games, maps and data',
    tagline:
      'Five Swift/SwiftUI projects spanning maps, puzzles, and data-driven apps.',
    period: {
      start: {
        year: 2024,
        month: 1,
      },
      end: {
        year: 2024,
        month: 3,
      },
    },
    status: 'complete',
    madeFor: 'Penn State',
    contentStatus: {
      links: {
        availability: 'not-applicable',
        note: 'Course project collection is summarized without publishing individual app repositories.',
      },
      media: {
        availability: 'not-applicable',
        note: 'Multiple app exercises are represented by text instead of one canonical screenshot.',
      },
    },
    bulletPoints: [
      {
        icon: 'layers',
        heading: 'Games and maps',
        text: 'I built LionSpell, a Pentominoes puzzle with dragging and 3D rotation, and campus maps in SwiftUI Map and UIKit MKMapView.',
      },
      {
        icon: 'database',
        heading: 'Persistent data',
        text: 'The Pokédex app saves data and supports type filters. I averaged 98% across the projects.',
      },
    ],
    technologies: [
      'swift',
      'swiftui',
      'uikit',
      'mapkit',
      'core-data',
      'json',
      'custom-shapes',
      'gesture-handling',
      'mvc-mvvm',
      'xcode',
      'ios',
    ],
    collaborators: [
      {
        name: 'Ashley Amendola',
      },
    ],
  },
  {
    id: 'memory-management-and-threading-in-c',
    title: 'Operating Systems Projects',
    summary: 'Memory allocation, virtual memory and channels in C',
    tagline:
      'Systems projects spanning a custom allocator, x86-64 virtual memory, and concurrent channels in C.',
    period: {
      start: {
        year: 2023,
        month: 9,
      },
      end: {
        year: 2023,
        month: 12,
      },
    },
    status: 'complete',
    madeFor: 'Penn State',
    contentStatus: {
      links: { availability: 'available' },
      media: {
        availability: 'not-applicable',
        note: 'Systems programming coursework has no meaningful visual media asset.',
      },
    },
    bulletPoints: [
      {
        icon: 'layers',
        heading: 'Memory allocator',
        text: 'We implemented malloc, free and realloc with 61 segregated free lists, boundary-tag coalescing, first-fit search across size classes and 16-byte alignment.',
      },
      {
        icon: 'server',
        heading: 'Virtual memory',
        text: 'Four levels of x86-64 page tables handle kernel identity mapping, user programs and stacks, permissions and system call entry.',
      },
      {
        icon: 'sync',
        heading: 'Concurrent channels',
        text: 'I implemented blocking and nonblocking sends and receives for bounded channels. Counting semaphores track free and occupied slots, and another protects the shared buffer. My teammate wrote select, with some help from me.',
      },
      {
        icon: 'check',
        heading: 'Verification',
        text: 'Trace-based checks and stress tests covered the assignments, which averaged 100%.',
      },
    ],
    technologies: [
      'c',
      'systems-programming',
      'operating-systems',
      'x86-64',
      'dynamic-memory-allocation',
      'virtual-memory',
      'memory-management',
      'threading',
      'semaphores',
    ],
    repoUrl: 'https://github.com/ggfincke/CMPSC473_projects',
    collaborators: [
      {
        name: 'Avanish Grampurohit',
      },
    ],
  },
  {
    id: 'usbap',
    title: 'USBAP',
    summary: 'A prototype for reading MLB betting lines',
    tagline: 'Prototype scraper for DraftKings & FanDuel MLB game lines.',
    period: {
      start: {
        year: 2023,
        month: 5,
      },
      end: {
        year: 2023,
        month: 7,
      },
    },
    status: 'experimental',
    madeFor: 'Personal',
    contentStatus: {
      links: {
        availability: 'archived',
        note: 'Experimental scraper code is not currently published.',
      },
      media: {
        availability: 'not-applicable',
        note: 'Data scraper project has no stable UI or media artifact.',
      },
    },
    bulletPoints: [
      {
        icon: 'terminal',
        heading: 'Line collection',
        text: 'The prototype uses requests and BeautifulSoup to print moneylines, run lines and totals from DraftKings and FanDuel.',
      },
      {
        icon: 'history',
        heading: 'Scope',
        text: 'I stopped after three commits. SQL storage and comparisons across bookmakers remained on the drawing board.',
      },
    ],
    technologies: ['python', 'web-scraping', 'beautifulsoup'],
    collaborators: [
      {
        name: 'Yugal Kithany',
      },
      {
        name: 'Kyle Lynch',
      },
    ],
  },
  {
    id: 'mips-processor',
    title: 'MIPS Processor',
    summary: 'A single-cycle 32-bit processor in Verilog',
    tagline: 'Single-cycle 32-bit MIPS in Verilog with modular design.',
    period: {
      start: {
        year: 2023,
        month: 3,
      },
      end: {
        year: 2023,
        month: 5,
      },
    },
    status: 'complete',
    madeFor: 'Penn State',
    contentStatus: {
      links: { availability: 'available' },
      media: {
        availability: 'not-applicable',
        note: 'Hardware design coursework has no canonical runtime screenshot.',
      },
    },
    bulletPoints: [
      {
        icon: 'code',
        heading: 'Instruction set',
        text: 'The design supports 20 arithmetic, logic, memory, branch and jump instructions with separate instruction and data memory.',
      },
      {
        icon: 'check',
        heading: 'Simulation',
        text: 'I built the ALU, control logic, register file and memory as separate modules and simulated them in Vivado. The project earned 100%.',
      },
    ],
    technologies: ['verilog', 'fpga', 'digital-design', 'xilinx-vivado'],
    repoUrl: 'https://github.com/ggfincke/CMPEN331_final_project',
    collaborators: [
      {
        name: 'Avanish Grampurohit',
      },
    ],
  },
  {
    id: 'jbod-storage-system-with-caching-and-network-communication',
    title: 'JBOD Storage System with Caching & Network Communication',
    summary: 'Block storage with LFU caching over TCP',
    tagline: 'Block-level JBOD with LFU cache and TCP client.',
    period: {
      start: {
        year: 2022,
        month: 9,
      },
      end: {
        year: 2022,
        month: 12,
      },
    },
    status: 'complete',
    madeFor: 'Penn State',
    contentStatus: {
      links: { availability: 'available' },
      media: {
        availability: 'not-applicable',
        note: 'Storage-system coursework has no meaningful visual media asset.',
      },
    },
    bulletPoints: [
      {
        icon: 'database',
        heading: 'Storage',
        text: 'The JBOD layer spans multiple disks and evicts the least frequently used blocks from its cache.',
      },
      {
        icon: 'server',
        heading: 'Network protocol',
        text: 'I wrote the TCP client that sends block reads and writes to a remote JBOD server.',
      },
      {
        icon: 'check',
        heading: 'Integration',
        text: 'The implementation and integration checks earned full marks.',
      },
    ],
    technologies: [
      'c',
      'systems-programming',
      'storage-systems',
      'networking',
      'caching',
    ],
    repoUrl: 'https://github.com/ggfincke/CMPSC311_projects',
  },
] satisfies Project[])
