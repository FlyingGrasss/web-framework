# Web Framework Rules

A reusable, opinionated agent framework for modern full-stack applications built with Next.js, React, Tailwind CSS, Prisma, Supabase PostgreSQL, TanStack Query, Upstash Redis, and pnpm.

This repository is **not** a frozen application starter. It distributes durable project rules and task-specific agent skills while requiring agents to consult the documentation installed with the target application's actual framework version.

## What It Enforces

- pnpm-only package management
- installed-version-first Next.js decisions
- Server Component and client-boundary discipline
- Prisma v7 separation between direct CLI access and pooled runtime access
- deliberate client, framework, and Redis caching
- immediate shells, cache-aware rendering, and layout-matched skeletons
- Upstash-backed rate limiting and API hardening
- minimalist, accessible UI with a consistent design system
- custom confirmation/edit modals instead of browser-native dialogs
- conflict-safe autosave, draft, revision, and publishing workflows
- metadata, canonical, sitemap, and private-route indexing discipline
- UTF-8 Turkish copy with real Turkish characters
- lightweight, proportional verification
- no Git operations unless explicitly requested

## Included Skills

| Skill | Use it for |
| --- | --- |
| `nextjs-feature` | Pages, layouts, route handlers, server actions, rendering, and Next.js APIs |
| `prisma-supabase` | Schema changes, migrations, pooled Prisma runtime setup, and scoped queries |
| `cache-design` | TanStack Query, browser persistence, Next.js caches, Redis, and loading UX |
| `api-hardening` | Validation, authorization, rate limiting, idempotency, and safe errors |
| `ui-feature` | Accessible React/Tailwind UI, design consistency, forms, navigation, modals, toasts, and Turkish copy |
| `content-editor` | Conflict-safe autosave, drafts, publishing, revisions, previews, and reordering |

## Apply to a Project

Requirements: Node.js 20 or newer and pnpm.

```bash
pnpm run apply:preset -- ../path-to-your-app
```

The installer copies the preset to the target's `AGENTS.md` and adds the bundled project-local skills under `.agents/skills/`. It refuses collisions by default and never deletes unrelated skills.

Use `--force` only when you deliberately want to replace the preset and bundled skill names:

```bash
pnpm run apply:preset -- ../path-to-your-app --force
```

See [`docs/adoption.md`](docs/adoption.md) for customization and update guidance.

## Design Position

“Always cache” is implemented as **always make an explicit cache decision**, not “persist every response everywhere.” Credentials, sensitive personal data, and reusable authorization decisions are excluded from browser persistence. Every meaningful cache requires a scope, TTL, invalidation path, and outage policy.

Likewise, cached content and skeletons are not conflated: render safe cached content immediately while revalidating; render a layout-matched skeleton only when no usable content is available.

See [`docs/architecture.md`](docs/architecture.md) for the rationale and request-flow diagrams. Focused references cover [`browser persistence`](docs/browser-persistence.md), [`UI patterns`](docs/ui-patterns.md), and [`metadata and SEO`](docs/metadata-seo.md).

## Development

No dependency installation is needed for the current tools.

```bash
pnpm test
```

The installer uses only Node.js standard-library modules.

## License

Licensed under the [MIT License](LICENSE).

## Repository Layout

```text
.
├── .agents/skills/              # Reusable project-local workflows
├── docs/                        # Architecture and adoption guidance
├── presets/nextjs-fullstack/    # Installable AGENTS.md
├── tools/                       # Safe installer and tests
├── AGENTS.md                    # Rules for maintaining this repository
├── LICENSE                      # MIT license
└── package.json
```
