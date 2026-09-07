# Web Framework

An opinionated, MIT-licensed foundation for building clean full-stack products with coding agents—not just generating plausible-looking pages.

**Starting a project or pointing an AI here? Read [`GUIDE.md`](GUIDE.md) first.**

It combines:

- installed-version-first Next.js rules
- proportional plan-first delivery
- focused agent skills
- an original minimal-white component system
- shadcn-compatible registry metadata
- secure implementation recipes
- a runnable showcase with two administration modes

## Visual Direction

The default UI is fixed by [`docs/design-system.md`](docs/design-system.md): white surfaces, near-black text, one product accent, compact controls, restrained borders/radii, content-led sections, and dense readable admin screens.

Agents are explicitly told not to generate default AI gradients, glowing blobs, glass panels, giant pills, excessive cards, or default shadcn/DaisyUI styling. Native HTML handles simple controls; Base UI handles complex accessible behavior; Tailwind owns the styling.

The direction is informed by general patterns visible on Marc Lou's public product sites. No proprietary source, copy, branding, or assets are included. See [`docs/research-sources.md`](docs/research-sources.md).

## Included Skills

| Skill | Responsibility |
| --- | --- |
| `delivery-planning` | Risk-sized planning before implementation |
| `nextjs-feature` | Version-correct Next.js routes, rendering, and metadata |
| `ui-feature` | Minimal-white UI, forms, navigation, dialogs, and accessibility |
| `content-editor` | Autosave, drafts, publication, revisions, and conflicts |
| `prisma-supabase` | Prisma v7, pooled runtime access, migrations, and concurrency |
| `cache-design` | TanStack Query, browser persistence, Redis, and loading UX |
| `api-hardening` | Validation, authorization, rate limiting, webhooks, and idempotency |
| `auth-admin` | Full-auth or password-only administration selection |
| `analytics-design` | Typed events, consent, provider boundaries, and identity lifecycle |
| `observability-design` | Structured logs, redaction, Sentry, and OpenTelemetry decisions |

## Components

Original reusable source lives in [`packages/ui/src`](packages/ui/src). Registry metadata lives in [`registry/registry.json`](registry/registry.json).

Current components include:

- button and button-like link
- field, input, textarea, and native select
- semantic status notice
- Base UI dialog
- page shell
- login card
- responsive admin shell

The registry uses the shadcn distribution format without adopting the default shadcn appearance.

## Recipes

| Recipe | Status | Purpose |
| --- | --- | --- |
| `api-foundation` | Foundation | Stable errors, request IDs, bounded JSON, limiter port |
| `analytics-foundation` | Foundation | Typed consent-aware events and development sink |
| `observability-foundation` | Foundation | Structured logs, correlation, timing, and redaction |
| `admin-authjs-prisma` | Reference | Per-user Auth.js and Prisma administration |
| `admin-password` | Reference | Hardened, constrained single-operator administration |

`foundation` means provider-neutral code intended for adaptation. `reference` means version-sensitive security architecture that must be reviewed against installed documentation and target conventions before use. Nothing is labelled production-tested yet.

The two admin recipes conflict. Use full auth for multiple people, roles, recovery, MFA, attribution, or individual revocation. Use password-only mode only for a deliberately small single-operator surface.

## Showcase

Requirements: Node.js `22.18+` and pnpm. The newer Node baseline keeps TypeScript recipe tests dependency-free.

The pinned Next.js consumer demonstrates the actual design system and both admin modes:

```bash
pnpm install
pnpm dev:showcase
```

Routes:

- `/` — product/marketing composition
- `/components` — component states
- `/foundations` — API, analytics, and observability boundaries
- `/admin/full-auth` — full-auth login reference
- `/admin/full-auth/dashboard` — full-auth admin shell
- `/admin/password` — password-only login reference
- `/admin/password/dashboard` — password-only admin shell

External authentication is deliberately unconfigured; the showcase labels reference states rather than simulating successful security.

## Apply the Rules

Apply the preset, concrete design contract, and all bundled skills to an existing pnpm project:

```bash
pnpm run apply:preset -- ../path-to-your-app
```

The installer refuses collisions by default and preserves unrelated project skills. Deliberate replacement of managed paths requires `--force`.

Recipe code and dependencies are not silently installed. Review each recipe manifest, README, relevant skill, target conventions, and installed framework documentation first.

## Validation

```bash
pnpm test
pnpm typecheck
```

Or run both:

```bash
pnpm check
```

Tests cover installer safety, skill metadata, registry/recipe integrity, secret scanning, and password-admin cryptographic primitives.

## Repository Layout

```text
.
├── .agents/skills/              # Focused agent workflows
├── apps/showcase/               # Pinned runnable Next.js consumer
├── docs/                        # Architecture, design, adoption, and plans
├── packages/ui/src/             # Original component source
├── presets/nextjs-fullstack/    # Installable project rules
├── recipes/                     # Optional implementation references
├── registry/registry.json       # shadcn-compatible component mapping
├── schemas/                     # Recipe metadata contract
├── tools/                       # Installer and integrity tests
├── AGENTS.md                    # Rules for maintaining this repository
└── GUIDE.md                     # Canonical external agent entrypoint
```

## License

[MIT](LICENSE)
