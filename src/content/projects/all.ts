// src/content/projects/all.ts
// project portfolio data

import type { Project } from '~/shared/types'
import { deepFreeze } from '~/shared/utils/deepFreeze'

export const projects = deepFreeze([
  {
    id: 'minecart-v2',
    title: 'Minecart v2',
    tagline:
      'Ground-up rewrite of Minecart as a local-first Minecraft server manager with a durable control plane, journaled host agent, and verified world backups.',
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
    contentStatus: {
      links: {
        availability: 'private',
        note: 'Repository is private while the first local milestone is extended toward hosted deployment.',
      },
      media: {
        availability: 'pending',
        note: 'Dashboard screenshots will be added once the interface stabilizes.',
      },
    },
    bulletPoints: [
      'Chose the durable-execution engine empirically, running DBOS and Procrastinate through four failure invariants (atomic intent+enqueue, SIGKILL mid-effect recovery, execution-time re-checks, in-flight code upgrade) in an isolated harness before selecting DBOS',
      'Built a FastAPI/PostgreSQL control plane whose OpenAPI contract generates the TypeScript client, with Discord OAuth (S256 PKCE) mapped to internal identities, revocable sessions, and CSRF + Origin checks',
      'Implemented a SQLite-journaled host agent, the only process with Docker access, whose generation- and sequence-fenced commands survive control-plane outages and never restart a stopped server from stale intent',
      'Built world protection with live capture into restic, restore-to-scratch verification, mandatory pre-restore recovery points, and hourly/daily retention',
      'Built a React 19 dashboard with TanStack Query and verified the stack end to end locally against a real Paper server, including backup/restore and a management-API outage drill',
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
      'react',
      'typescript',
      'vite',
      'tanstack-query',
      'openapi',
      'playwright',
      'pytest',
    ],
  },
  {
    id: 'codeviz',
    title: 'CodeViz',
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
      'Served as primary engineer on a four-person team, building a TypeScript/React/Express app that statically extracts imports, functions, JSX references, Express routes, and Prisma access across up to 5,000 files, then layers Nemotron-generated responsibility groups validated against extracted source facts',
      'Authored the React Flow map UI (drill-down hierarchy, breadcrumbs, context menus, source inspector) plus ELK-based packed and compact layouts with grouped, curved connection routing',
      'Implemented source-backed change reviews comparing Git revisions and GitHub PRs with Before/After and Planned/Actual views, rename detection, and unified diffs, exposed to coding agents through an MCP bridge',
      'Deployed Nemotron on a Brev GPU behind a private authenticated vLLM endpoint with a local Ollama fallback',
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
      'Built TypeScript/JavaScript import-graph analysis with semantic Systems and Blocks, symbol extraction, file descriptions, co-change history, structural and public-API diffs, and symbol-aware blast-radius analysis',
      'Delivered CLI, MCP, Markdown report, watch, SQLite snapshot-history, GitHub Action, and project-registry surfaces for architecture discovery and pull-request drift analysis',
      'Engineered a React atlas with Architecture, Explore, Trace, Impact, Boundary, Changes, and Risk workspaces, URL-backed navigation, boundary contracts, inspector evidence, and scoped Insights',
      'Prototyped citation-backed dependency rules, runtime/process and user-journey models, dedicated Rules and Journey workspaces, violation-aware pull-request gating, and bounded hypothetical graph-patch proposals with staleness tracking, move detection, and diff overlays',
      'Scaled large-repository analysis with coarse indexed atlases, virtualized exploration, module-worker model and layout builds, bounded graph budgets, and LRU caches',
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
      'Maintain a personal fork of the open-source T3 Code workspace, adapting its server and clients while integrating upstream improvements',
      'Integrated Coral as an agent provider using ACP, with Ollama model discovery, approvals, cancellation, queued follow-ups, and session resume',
      "Embedded Cartographer to analyze a task's worktree and changes, visualize dependencies, and provide agents with scoped, read-only MCP tools",
      'Removed upstream product analytics and hosted-service dependencies as part of adapting the workspace for independent use',
      "Added a locally staged update flow for desktop builds, keeping updates under the fork's control",
      'Added consult, debate, and fan-out modes that ask several models for a second opinion or split a job between them, with progress saved on the server',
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
      'Built a TypeScript MCP server exposing 11 tools that delegate bounded tasks to Codex, Claude, Cursor, and local Ollama models via Coral, each in an isolated Git worktree with scope validation and broker-computed diffs and verification',
      'Designed a single-writer Unix-socket daemon with build and protocol compatibility checks, drain-on-upgrade, and crash reconciliation that snapshots interrupted worktrees into salvage patches',
      'Added bounded runs with assignment budgets, expiry, and spend-on-failure accounting, plus local-model guards for AC power, loopback-only endpoints, and no implicit model downloads',
      'Backstopped roughly 10,500 lines of TypeScript with 99 node:test cases',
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
      'Built typed Scratch IR with deterministic .sb3 import/export, lossless round-trip (byte-exact on a 48-sprite, 5,437-block game), project builder, resource handling, and referential-integrity validation',
      'Added advisory static analysis for graph smells, dead code, empty branches, ownership errors, procedure-call arguments, resource limits, and archive path-traversal guards',
      'Engineered a deterministic scenario driver with VM state assertions, frame-exact Playwright visual assertions, screenshots, failure video, offline network policy, and provenance reports',
      'Implemented native lockstep model-based testing with Whisker-compatible model JSON and IR-level mutation testing for operator swaps, constant changes, statement deletion, and boolean negation',
      'Added revisioned semantic editing with replay/export, baseline-relative transactional repair with candidate evaluation and rollback, failure-localization benchmarks, bounded multimodal observation, and a local stdio MCP surface for inspection, editing, and repair',
      'Built a source-to-.sb3 authoring pipeline with typed workspace manifests, immutable build plans, media/audio preparation, resource-budgeted evaluation, and locked exports that refuse promotion on failed evaluation or identity drift',
      'Added a drive-and-observe playtesting harness for TurboWarp and official Scratch runtime profiles with exact-tick advance, marked reproduction, and exact headless replay',
      'Added a typed Python 3.14 SDK for authoring projects, making semantic edits with checkpoints and rollback, and replaying recorded inputs',
      'Validated the pipeline by authoring complete Scratch games from typed sources, including a four-stage platformer (22 sprites, 13,343 blocks) and a two-fighter arena brawler (38 sprites, 9,744 blocks)',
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
      'Authored 23 global and 8 project-specific skills spanning architecture, consolidation, simplification, security remediation, testing, Git history, frontend engineering, documentation freshness, and UI/accessibility review',
      'Added transactional synchronization and rollback, hash-bound generation receipts, canonical MCP registry management with surgical config merging, doctor tooling, generated always-on instruction blocks, and pre-commit/CI validation',
      'Shipped custom ESLint rules and a Python checker enforcing a house comment-style convention, packaged as copyable assets for other projects',
      'Made the global skills installable as a single Claude Code plugin',
      'Hosted the Multi-Agent Worker Broker, an MCP server for delegating bounded coding work across agents, until December 2026',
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
    tagline:
      'Local-first CLI/TUI coding agent powered by Ollama with research subagents, MCP/ACP integration, durable background tasks, and a rich terminal interface.',
    version: 'v0.18.0',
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
      order: 2,
      shortTagline: 'Local-first coding agent',
      thumbnailPath: '/assets/projects/thumbs/coral.webp',
    },
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      'Built a multi-turn agent loop with parallel tool use across 19 built-in tools and read-only research subagents, cycling structured results back into conversation context until task completion',
      'Hardened local-model reliability with text-emitted tool-call recovery, hallucinated-name canonicalization, schema validation/coercion, bounded errors, self-correcting verification, and doom-loop detection',
      'Implemented session persistence, conversation compaction, per-model context sizing, local semantic code search backed by Ollama embeddings and SQLite, and longitudinal reliability telemetry',
      'Designed permission-based tool access control (always_allow, require_approval, always_deny) through a layered .coral.json configuration hierarchy',
      'Engineered a React Ink TUI with Markdown rendering, real-time token streaming, scrollable output, command completion, @-file mentions, command palette, undo/redo, interactive model selection, theming, and keybindings',
      'Added read-only TypeScript/JavaScript code intelligence through a bundled language server, with definitions, references, hover/type data, and diagnostics; backstopped behavior with node:test',
      'Shipped a stdio MCP client with exact tool allowlisting, namespaced registrations, launch-fingerprint trust, and ask/yolo execution modes, plus deterministic coral exec profiles with text, JSON, and JSONL output',
      'Added optional Anthropic and OpenAI models alongside Ollama, plus coral calibrate, which measures the largest context window a local model fits on the machine',
      'Added an ACP server (coral acp) for editor clients and Agent Skills discovery with on-demand loading and slash invocation',
      'Built durable coral jobs coding tasks that run digest-approved work in isolated Git worktrees through a background queue with checkpoints, crash recovery, and check-and-repair cycles, stopping at review without committing or pushing',
      'Improved repeated 300-line fence rendering from roughly 286 ms to 21 ms, reduced retained resize memory from about 18.6 MB to 0.6 MB, and cut embedding batches from 369 to 84 while preserving a 518-test acceptance suite',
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
    imageWidth: 1017,
    imageHeight: 560,
    imageAlt: 'Coral TUI screenshot',
    repoUrl: 'https://github.com/ggfincke/coral',
  },
  {
    id: 'tierlistbuilder',
    title: 'Tier List Builder',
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
    feature: {
      tier: 'tall',
      order: 3,
      shortTagline: 'Tier list maker with sync',
      thumbnailPath: '/assets/projects/thumbs/tierlistbuilder.webp',
      thumbnailFocus: 'top',
    },
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      'Built snapshot-based drag-and-drop on @dnd-kit w/ bulk multi-drag, fan-out FLIP animation, and a 3-state keyboard controller (idle, browse, dragging) for full keyboard interaction',
      'Shipped multi-board workspace w/ autosave, labeled undo/redo, content-addressed IndexedDB image blobs, grid virtualization for large boards, and storage-quota-aware resilience',
      'Implemented 8-format export pipeline (PNG/JPEG/WebP/SVG/PDF/JSON/ZIP/clipboard) via off-screen render host, w/ a hash-fragment share codec plus a read-only embed route',
      'Launched a community marketplace with template gallery, ranking detail and compare pages, multi-criterion consensus views, publish/remix flows, and a versioned full-corpus seed pipeline with immutable exact-release template snapshots',
      'Built Template Studio for authored templates with recoverable drafts, roster ordering, cover/criteria editing, and immutable revisioned releases so rankings, consensus views, remixes, and new boards bind to the exact published release',
      'Added a palette-driven colorful appearance system, a focused Rank Mode on a shared workspace command bus, configurable item-pool placement, a combined share/publish sheet, and password recovery with rolling rate limits',
      'Added public profiles (/u/:handle), a tier-list showcase editor, account settings, and email+password auth gating cloud-only actions',
      'Built inline annotation editor, per-board aspect-ratio picker w/ auto-crop & shadow trim, image editor (crop/rotate/zoom), and token-driven theming (12 themes + 12 text styles)',
      'Organized as feature modules with a @tierlistbuilder/contracts package, Zustand stores, a Convex cloud backend for auth, marketplace, sync, and signed media, and Cloudflare Workers delivery',
      'Backstopped critical paths with 206 Vitest test files, 18 Python seed-pipeline test files, and 19 Playwright E2E specs for drag behavior, persistence, cloud sync, marketplace templates, sharing, media, overlays, and embed guardrails',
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
    tagline:
      'Published VS Code and Open VSX extension with 17,000+ combined installs, dual-mode rendering, and framework-aware component shims.',
    version: 'v1.7.8',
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
      tier: 'wide',
      order: 4,
      shortTagline: 'VS Code extension, 17k+ installs',
    },
    contentStatus: {
      links: { availability: 'available' },
      media: { availability: 'available' },
    },
    bulletPoints: [
      "Rebuilt Xiaoyi Chen's original MDX Preview as a root extension plus 5 workspace packages with esbuild for the Node.js extension host, Vite 8 for the React 19 webview, and reusable mdx-forge compiler and runtime packages",
      'Implemented workspace-trust-gated Safe and Trusted modes: DOMPurify-sanitized static HTML with strict CSP or full React 19 component evaluation with project-level configuration',
      'Built a 4-strategy module resolver (framework shim -> TypeScript paths -> enhanced-resolve -> file probe), dual MDX pipelines, and Shiki, KaTeX, Mermaid, PlantUML, and Graphviz integrations',
      'Designed a component registry for Docusaurus, Starlight, Nextra, Next.js, and generic MDX with 29 React shims, build-time codegen, 16 preview themes, 24 code themes, and 17 example workspaces',
      'Shipped 20 commands and 32 settings spanning preview control, security, theming, debugging, framework selection, zoom, cache management, bidirectional source-scroll synchronization, click-to-source navigation, HTML export, and package-scoped Tailwind handling',
      'Hardened extension startup, cache, and worker lifecycle against crashes and races, added a TypeScript 7 CLI bridge, and reduced the packaged extension from roughly 20.7 MB to 8.3 MB',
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
      'Designed a four-domain package architecture (compiler, diagnostics, browser, components) with 19 public export subpaths, ESM-only distribution, framework CSS subpaths, and reusable internal compiler and runtime utilities',
      'Shipped compileSafeDocument, a versioned JSON-only structured compiler with bounded traversal, closed schemas, typed literals, source ranges, diagnostics, URL policy, fail-closed raw and unknown-element handling, and explicit Markdown-versus-MDX selection without React, browser, or plugin dependencies',
      'Shipped a host-agnostic diagnostics API with framework-aware component analysis, stable MDXF codes, original-document source ranges, and no-eval frontmatter parsing',
      'Implemented a browser runtime with semaphore-limited loading, module registry and cache abstractions, dependency tracking, LRU caching, style injection, and cascade cleanup',
      'Published framework shims and registry data for Docusaurus, Starlight, Nextra, Next.js, and generic MDX consumers with cross-package Vitest coverage',
      'Shipped a Claude Code MCP render plugin (render_mdx, list_components) with Chromium screenshots and structured diagnostics',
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
      'Built a React UI, Worker API, and Workflow ingestion pipeline that validates repository URLs, resolves branches and commits, filters trees, downloads zipballs, chunks source, and generates overviews',
      'Modeled sessions, files, chunks, messages, and full-text retrieval in D1 with lexical search, explicit file matching, path boosting, and file plus line-range citations',
      'Implemented a per-session Durable Object coordinator that serializes chat updates, tracks focus and referenced files, maintains rolling memory summaries, and supports failed-index retry and reset flows',
      'Added recent sessions, workflow progress, repository metrics, overview panels, and cited chat responses with shared Zod schemas and typed contracts across API and web packages',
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
      'Converted OpenCode session data into ccusage JSONL with per-project or per-directory grouping',
      'Built report workflow that merges OpenCode and Claude Code usage data for unified metrics',
      'Added export controls (since date, dry run, custom output dir, overwrite) and verbose progress logging',
      'Exposed clear CLI commands (report, export, advanced) with pass-through flags to ccusage',
    ],
    technologies: ['typescript', 'node-js', 'cli'],
    repoUrl: 'https://github.com/ggfincke/opencode-to-ccusage',
  },
  {
    id: 'reactive-workbench',
    title: 'Reactive Workbench',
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
      'Evolved from reactive-themes (a public, theme-only predecessor) into a generalized automation engine w/ a registry-pattern architecture',
      'Built rule engine with first-match-wins evaluation, overlap detection, and mode bundles for predictable, reusable automation',
      'Implemented 14 action types (themes, panels, layout, notifications, tasks/commands, profiles) and 17+ condition types (file patterns, language, debug/test state, Git branch, time of day, diagnostics)',
      'Added diagnostics tooling to lint and test rules, explain the active rule, and surface overlap warnings with analytics/history',
      'Ensured safe, reversible changes by applying all actions through VS Code APIs with optional safe mode',
      'Covered the rule pipeline w/ 52 unit & integration test files (900+ tests) (full-pipeline, multi-action, overlap, composite conditions)',
    ],
    technologies: ['typescript', 'node-js', 'vs-code-extension-api'],
  },
  {
    id: 'reactive-themes',
    title: 'Reactive Themes',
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
      'Built first-match-wins theme automation around language IDs, glob patterns, workspace names, debug and test state, timers, and diff and merge views',
      'Shipped 10 commands for toggle and reload, rule creation and management, duplicate cleanup, lint and test flows, and explain and copy-current-theme diagnostics',
      'Implemented debounced switching with original-theme restore, overlap and unreachable-rule diagnostics, and targeted rule, trigger, lint, and extension-lifecycle tests',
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
    tagline:
      'Swim-training platform with native iOS/watchOS apps and an AI workout generator.',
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
      tier: 'default',
      order: 1,
      shortTagline: 'Swim training for iOS',
      thumbnailPath: '/assets/projects/thumbs/swimmatev2.webp',
      thumbnailFocus: '30% 34%',
    },
    contentStatus: {
      links: {
        availability: 'private',
        note: 'Mobile and backend repositories remain private while the platform is in development.',
      },
      media: { availability: 'available' },
    },
    bulletPoints: [
      'Built a Django 5.2/DRF 3.18 API with rotating JWT auth, OpenAPI docs, request-ID tracing, a dedicated generation throttle, and Docker Compose deployment on PostgreSQL 16',
      'Built and later retired a hybrid RAG pipeline, dense (pgvector, text-embedding-3-large) + Postgres full-text fused w/ reciprocal-rank fusion, w/ a 48-case offline eval suite',
      'Built durable, owner-scoped asynchronous AI jobs with idempotent enqueue and replay, leased workers, bounded retries, cancellation, provider checkpoints, stale-write protection, and terminal result commits',
      'Re-architected around one complete-workout flow (author -> schedule -> Watch execute -> review) with revisioned workout, schedule, and weekly-goal resources using client mutation IDs, expected-revision conflict detection, and tombstones, plus schema-validated complete-workout generation with a checkpointed repair step',
      'Added AI revisions of an existing workout, with the proposed changes reviewed against the draft on iPhone before applying',
      'Added a Django command that computes weekly training load & an adaptive fitness state from recorded swims',
      'Built pace profiles per pool type, stroke, and intensity, plus pace-based workout duration estimates',
      'Developed SwiftUI iOS/watchOS apps w/ HealthKit capture, Apple Watch live metrics, Swift Charts analytics, & SwiftData persistence',
      'Added actor-based networking with automatic token refresh, Keychain JWT storage, and reviewed HealthKit imports deduplicated by workout UUID',
      'Added a durable Apple Watch plan inbox and completion outbox with retries, exact acknowledgements, and dependency-aware offline mutation synchronization across intermittent phone/watch connectivity',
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
    tagline:
      "The site you're on: a minimalist, section-based, content-driven portfolio with tag-to-production Cloudflare Pages delivery.",
    // only switches the tagline version on; builds always show package.json's
    version: 'v2.13.4',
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
      'Built a client-side portfolio with Vite 8, React 19, TypeScript 6 strict mode, Tailwind CSS 4, and React Router 7',
      'Section-based organization: each feature isolated with its own components and utilities for maximum modularity',
      'Content-driven development: strict separation of data from presentation; content lives in dedicated files, components focus on rendering',
      'Material Theme Ocean HC color system with semantic technology categorization (170+ techs across 6 categories)',
      'Staggered slide-in animations with full prefers-reduced-motion accessibility support',
      'Configured ESLint 10, Prettier 3, TypeScript project references, verbatim module syntax, and shared path aliases across Vite and TypeScript',
      'Built a Bun-based verification pipeline with Vitest, axe accessibility audits, Lighthouse, Playwright screenshot smoke tests, content-health and link checks, and tag-to-production Cloudflare Pages deployment',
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
      'Built a Hono REST API with 11 route modules (56 endpoint contracts), Zod-validated contracts, OpenAPI/Scalar docs, DI middleware, rate limiting, API keys, and webhooks as the source-of-truth management surface',
      'Added a React/Vite/Tailwind web dashboard w/ Discord OAuth session auth (HttpOnly cookies, CSRF), server lists, a provider catalog, and provisioning flows',
      'Added provisioning job status, listing & cancellation endpoints w/ one active job per server, plus routes to create, start, stop & restart servers',
      'Implemented a provider abstraction for local Docker and AWS EC2 w/ runtime switching, health checks, and live status via RCON and mcstatus.io',
      'Automated idle shutdown, scheduled start/stop windows, crash recovery, and backups with retention',
      'Added Modrinth-backed content management (mod search/install, resource-pack SHA verification, Paper version switching) & blue/green + staging disposable test worlds',
      'Shipped multi-tenant controls: multi-server registration, role-based permissions (view/operate/admin/owner), channel bindings, usage metering/quotas, and audit logs',
      'Began transitioning broad Discord workflows toward the web/API-first control plane while retaining interactive Discord controls for status, lifecycle operations, logs, backups, worlds, performance, players, and configuration',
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
      'Architected a hybrid microservices system with a Java/Spring Boot orchestration layer and an OpenAPI-defined Go contract boundary for future marketplace integrations',
      'Built JWT authentication with access/refresh renewal, role-based authorization (ADMIN, USER, API_CLIENT), and Spring Security guards',
      'AES-GCM-256 credential encryption with PBKDF2 key derivation and versioned encryption metadata for rotation',
      'Normalized PostgreSQL schema (13 Flyway migrations), foreign keys, composite uniques, and performance indexes',
      'Order state machine (pending → confirmed → paid → processing → shipped → delivered) with business rules and stock management',
      'Spring Batch order-import job (reader/processor/writer) pulling external orders via MarketplaceClient abstraction',
      'Developed an OpenAPI 3.1-backed Go marketplace contract stub with listing and order endpoints, idempotency support, an error taxonomy, and sample fixtures',
      'Built a React 19 / TypeScript dashboard with authentication pages, routing guards, theme persistence, and committed authentication/session integration; products, metrics, charts, and orders remain mock-backed',
      'Backstopped the committed system with 15 executable Java test classes, a Go contract test, and a Bruno HTTP collection',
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
      "Cut the functions still using INCLUDE_ASM from 2,376 to 126 in a personal fork of Xeeynamo's ff7-decomp; every promotion is checked against the original binaries",
      'The fork as a whole, upstream work included, now compiles 2,933 of 3,059 functions (95.9%) across the main executable and 16 overlays without INCLUDE_ASM; 249 of them still contain inline-assembly or .word wrappers',
      'Retired 520 of 941 grandfathered inline-assembly and .word-blob wrappers by rewriting them as plain C, some of it adapted from upstream, each gated by a reviewed ledger entry and a clean byte-identical build',
      'Read GCC 2.7.2 internals (sched.c, emit-rtl.c) to disprove a translation-unit optimization hypothesis and isolate real blockers (aspsx version mismatch, stabs sizing, dead-code frame inflation, cross-overlay cascades)',
      'Fixed a load-delay bug in the vendored maspsx (write-after-write NOPs) and added per-function assembler and compiler recipes',
      "Built a fail-closed Python promotion pipeline with a Docker-isolated SHA-1 attestor and hash-bound receipts, register-allocation diff and batch scanner tooling, and extensions to the project's Go build commands, backed by 297 tooling tests",
      'Enforced binary-identical correctness via 17 SHA-1 checksums (the exact binary match is the test) wired through GitHub Actions CI, w/ a Docker image for reproducible local builds',
      'Named 1,162 functions previously known only by address; classified and fixed thousands of type bugs and raw pointer casts',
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
      'Extended OpenAI HumanEval with concurrent Ollama generation, deterministic sampling, bounded retries and backoff, structured artifacts, and subset-safe functional evaluation',
      'Generated and evaluated 49,200 completions across all 164 HumanEval tasks in three model and temperature experiments; implemented unbiased pass@k, distinct coverage@k, and optional 10,000-iteration bootstrap confidence intervals',
      'Built dataset export, aggregation, and comparison visualizations, then published an accompanying technical analysis of pass@k and evaluation trade-offs',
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
    imageWidth: 640,
    imageHeight: 480,
    imageAlt:
      'Line chart comparing unbiased HumanEval pass at k for gpt-oss:20b and gemma3:latest',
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
      'Built Typer command suite (sectionize, tailor, generate, apply) w/ configurable defaults & a themed help UI (29 selectable color themes)',
      'Implemented a deterministic structured-JSON edit pipeline (replace/insert/delete/modify/prompt ops) w/ interactive diff resolution, risk/on-error policies, & format-preserving DOCX/LaTeX/Typst handling',
      'Built a provider-neutral AI layer routing 3 backends (OpenAI, Anthropic, Ollama) via factory/registry w/ TTL+LRU response caching',
      'Shipped ATS compatibility checks, bulk job processing w/ fit-scoring & keyword-coverage matrices, and --watch auto-rerun',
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
      'Built a Next.js 16 app with public and authenticated route groups, shared layout and navigation primitives, and account-oriented connection flows',
      'Implemented Spotify OAuth 2.0 + PKCE and Apple Music MusicKit/developer-JWT flows, plus callback and token-refresh endpoints, connection persistence, and platform-specific connection validation',
      'Designed a cross-platform track-matching schema using ISRC identifiers to correlate the same song across streaming catalogs',
      'Structured the committed app around typed platform, account, playlist, and track models; Supabase-backed persistence and generated database types; and feature-sliced shared UI modules',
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
      'Chat-to-basket turns natural language into structured baskets using Supabase and OpenAI',
      'Advanced crawling w/ CV-based CAPTCHA solving (EasyOCR/OpenCV) & stealth automation (undetected-chromedriver, playwright-stealth), normalization, and real-time updates',
      'Backend: 3 Supabase Edge Functions (chat-to-basket, ai-alternatives, notifications), pg_trgm trigram search, UPC matching, and event-driven email alerts',
      'AI-powered matching with intelligent alternatives and cross-retailer price correlation via UPC',
      'Granular alerts for price drops, availability changes, and product updates; collaborative basket management',
      'Responsive UI with price history charts and recommendations',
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
      'Next.js + TypeScript + Tailwind; responsive UI with subtle motion',
      'Custom component system, accessibility and performance-first design',
      'Build-time theme system: 6 color themes via a CSS-var generator (themes/config.ts -> themes.css) w/ next-themes selector',
      'CI/CD with Vercel deploys, Lighthouse CI checks, and automated prereleases/tags',
      "Retired in favor of v2's simpler, client-side architecture",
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
      'Modeled users, products, retailers, listings, baskets, and scraping services with app-level APIs, serializers and views, Django admin integration, and an ER-documented schema',
      'Built a Dockerized backend stack with PostgreSQL, Redis, Celery, environment-based settings, and dedicated test and local configurations for asynchronous price and availability work',
      'Added retailer, listing, basket, and product endpoints plus crawler infrastructure, database-management services, and end-to-end scraping checks that carried into TrackBasket',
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
      'Restock & price-drop detection across Amazon, Walmart, Target & Best Buy',
      'Django + PostgreSQL core w/ Redis/Celery workers & Selenium + undetected-chromedriver scraping, plus an EasyOCR+OpenCV captcha solver',
      'JWT-authed DRF REST API (~16 endpoints) w/ a Discord.py bot as primary client; notifs via Redis pub/sub',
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
      'DenseNet121 topped at 74% test accuracy vs CNN 69%, RFM 51.6%, ResNet50 47%',
      'Documented optimization challenges, loss/accuracy curves, and future work; accuracy, precision, recall, and F1 for the CNN and RFM',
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
      'Framework to explore multi-dimensional cache/memory configs with automated validation and evaluation across benchmarks',
      'Branch predictors: static, 1-bit/2-bit, bimodal, gshare, and hybrid with chooser; accuracy and misprediction analysis',
      'Detailed reports with quantitative trade-offs and recommendations',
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
      'React + Express marketplace over a custom SQLite schema (13 tables, FKs, composite keys, indexes) in BCNF',
      'Express REST API (27 routes) w/ bcrypt auth, cart -> checkout transaction flow & Chart.js price-history tracking',
      'Hand-written SQL w/ rarity/expansion filtering & search, responsive Tailwind UI (scored >100%)',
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
      'KNN 94.4%, Logistic Regression 91.1%, SVM (RBF) 95.3% on a 10k-image subset; precision/recall/F1 with confusion matrices',
      'Preprocessing: normalization to [0,1], 784-D flattening, stratified train/test; K-Means + PCA for unsupervised analysis (100% grade)',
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
    id: 'covid-19-case-surveillance-analysis',
    title: 'COVID-19 Case Surveillance Analysis',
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
      'End-to-end data science with pandas/NumPy/sklearn; multiple ML models (linear/logistic regression, SVM, KNN, trees)',
      'Final surveillance analysis project with comprehensive preprocessing, visualization, and 100% score',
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
      'Solidity smart contract that records wagers and caps potential payouts, with results entered by the owner; MetaMask wallet integration',
      'Next.js/React front-end with daily NBA matchups and sample odds',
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
      'Comprehensive swimming app to track, plan, and save workouts with history and progress visualization',
      'HealthKit + SwiftUI for workout entry & lap timing, w/ post-workout stats (pace, SWOLF, distance, calories) & Swift Charts analytics',
      'Apple Watch companion: live metrics (distance, laps, calories, elapsed time) w/ Water Lock; receives swim sets from iOS via WatchConnectivity',
      'Goal-based workouts (distance, time, calories) with real-time feedback; pool & open-water with GPS',
      'Achieved 100% on original submission for CMPSC 475',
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
    id: 'optimus',
    title: 'OPTIMUS',
    tagline: 'Fine-tuned Discord chatbot based on Microsoft GODEL-v1.1.',
    period: {
      start: {
        year: 2024,
        month: 2,
      },
      end: {
        year: 2024,
        month: 4,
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
      'Local inference with a custom-trained seq2seq model (HuggingFace Transformers)',
      'Rich Discord interactions, emote reactions, user triggers, and mode controls',
    ],
    technologies: [
      'python',
      'transformers',
      'pytorch',
      'discord-py',
      'huggingface',
      'apscheduler',
    ],
  },
  {
    id: 'ios-application-development-projects',
    title: 'iOS Application Development Projects',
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
      'LionSpell word game, Pentominoes with drag/3D rotation, and campus map apps (SwiftUI Map + UIKit MKMapView)',
      'Pokédex with type filtering and persistence; 98% average across projects',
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
      'Implemented malloc/free/realloc with 61 segregated free lists, boundary-tag coalescing, first-fit search across size classes, and 16-byte alignment',
      'Built an x86-64 four-level page-table hierarchy with kernel identity mapping, user program and stack mappings, permission bits, and a syscall entry path',
      'Implemented thread-safe bounded channels with semaphore-based space tracking, mutex protection, blocking and non-blocking operations, and select-style multiplexing',
      'Achieved a 100% assignment average with trace-based and stress-test verification',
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
      'Scrapes DraftKings & FanDuel MLB game lines (moneyline/runline/total) via requests + BeautifulSoup, printing parsed odds to console',
      'Early prototype (3 commits); SQL storage & cross-book comparison left as TODOs, never built',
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
      '20-instruction subset (arith/logic/memory/branch/jump) with Harvard organization',
      'Modular ALU, control, register file, and memory; simulated in Vivado (project grade: 100%)',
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
      'Complete JBOD storage across multiple disks with LFU caching',
      'TCP client for a remote JBOD server, with packet-based reads and writes',
      'Full testing and integration verification (100% scores)',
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
