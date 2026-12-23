# Web Framework Agent Guide

This is the canonical entrypoint when a user points an AI agent at this repository or folder.

## Agent Directive

Use this repository as a maintained foundation, not as a project to copy wholesale.

If you can provide one entrypoint to an agent, provide this file together with access to the repository or its GitHub mirror. `GUIDE.md` routes the agent to the preset and focused skills; its contents alone are not a flattened copy of every rule.

1. Identify the actual target project separately from this repository.
2. Read the target's skills (`skills/`, `.agents/skills/`), package manifest, lockfile, structure, and relevant tests.
3. For Next.js work, read the relevant target-local guides under `node_modules/next/dist/docs/` before choosing APIs.
4. Plan proportionally before non-trivial implementation.
5. Apply broad rules, load only relevant skills, reuse maintained components, and adapt recipes after reviewing their limitations.
6. Preserve target conventions and unrelated user work.
7. Validate with the lightest relevant tests and type checks.

Never claim that reference recipe code is production-ready merely because it copied or compiled.

## Choose How to Use the Repository

### Reference from a local folder

When this repository is available beside the target project, read this guide and the files selected below. Do not edit `web-framework` unless the user is explicitly developing the framework itself.

### Reference from GitHub

Use:

```text
https://github.com/FlyingGrasss/web-framework
```

Start with `GUIDE.md`, then retrieve only the relevant rules, skill, design contract, component, or recipe.

### Install the policy layer

From the `web-framework` repository:

```bash
pnpm run apply:preset -- ../path-to-target
```

This installs:

- the Next.js full-stack `project-rules` skill
- the concrete minimal-white design contract
- all project-local skills

It does not install dependencies or recipe code. It refuses managed-path collisions unless `--force` is explicitly supplied.

## Start a New Project

1. Establish the product goal, users, roles, core workflow, sensitive data, deployment, and explicit non-goals.
2. Scaffold the target using pnpm and the current official framework workflow.
3. Install dependencies before relying on local framework documentation.
4. Apply the policy layer.
5. Read `.agents/skills/delivery-planning/SKILL.md` and create a risk-sized implementation plan.
6. Select one UI foundation and one administration-auth mode.
7. Define route rendering (SSG with on-demand invalidation, dynamic, or client enhancement), data ownership, cache policy, API boundaries, telemetry, and validation before feature implementation.
8. Reuse registry source and recipes selectively.

Do not begin by generating an entire application from a vague prompt.

## Work in an Existing Project

1. Inspect existing architecture and nearby patterns before introducing framework conventions.
2. Treat the target's more specific rules as authoritative when they intentionally override this foundation.
3. Do not overwrite an existing design system, authentication system, API contract, telemetry provider, or cache layer without an explicit migration plan.
4. Add only the skills and recipes relevant to the requested change.
5. Preserve compatibility and user work; avoid broad rewrites merely to resemble the showcase.

## Route Work to the Right Source

| Task | Read first |
| --- | --- |
| Planning or unclear scope | `.agents/skills/delivery-planning/SKILL.md` |
| Next.js route, layout, action, handler, metadata | `.agents/skills/nextjs-feature/SKILL.md` |
| UI, forms, navigation, dialogs | `.agents/skills/ui-feature/SKILL.md` and `docs/design-system.md` |
| Draft editor, autosave, publication | `.agents/skills/content-editor/SKILL.md` |
| Prisma or Supabase | `.agents/skills/prisma-supabase/SKILL.md` |
| Client, Next.js, or Redis cache | `.agents/skills/cache-design/SKILL.md` |
| Public API, mutation, webhook | `.agents/skills/api-hardening/SKILL.md` |
| Admin login or authorization | `.agents/skills/auth-admin/SKILL.md` and `docs/authentication-recipes.md` |
| Product/web analytics | `.agents/skills/analytics-design/SKILL.md` and `docs/telemetry.md` |
| Logs, errors, tracing, Sentry | `.agents/skills/observability-design/SKILL.md` and `docs/telemetry.md` |

## Use the UI Foundation

The default design source is `docs/design-system.md`. Do not ask an agent to invent a clean style from scratch.

Original component source is under `packages/ui/src/`. Registry mappings are in `registry/registry.json`. The runnable result is in `apps/showcase/`.

Rules:

- Native HTML for simple controls.
- Base UI for complex accessible interaction behavior.
- Tailwind for owned visual styling.
- No default shadcn or DaisyUI appearance.
- No AI gradients, glowing blobs, glass panels, giant pills, excessive cards, or meaningless dashboards.
- Reuse the exact tokens, geometry, component variants, and page compositions before creating alternatives.

Run `pnpm dev:showcase` inside this repository to inspect the maintained states manually.

## Select One Admin Mode

### `admin-authjs-prisma`

Use for multiple people, individual attribution, roles, account lifecycle, provider login, recovery, MFA plans, or independent revocation.

This is a version-sensitive reference. Read its `recipe.json` and `README.md`, then verify installed Auth.js, Prisma, adapter, provider, and Next.js documentation before integration.

### `admin-password`

Use only for a constrained single-operator surface. It provides original primitives for versioned scrypt verification, signed expiring sessions, CSRF binding, exact-origin checks, and hash generation.

It does not provide individual attribution, recovery, MFA, or granular revocation. Never install both admin recipes into one route tree.

## Apply Recipes Safely

Every recipe contains:

- `recipe.json`: status, dependencies, environment names, source files, conflicts, and limitations
- `README.md`: integration requirements and security boundaries
- `files/`: original reference implementation

Recipe statuses:

- `foundation`: provider-neutral code intended for adaptation
- `reference`: version-sensitive implementation architecture requiring target review
- `production-tested`: reserved for a recipe with earned compatibility and integration coverage

Before copying recipe files:

1. Read the manifest and README.
2. Confirm conflicts and required packages.
3. Inspect every target path for existing code.
4. Read installed framework/provider documentation.
5. Adapt import paths and composition points instead of replacing target files blindly.
6. Add environment variable names with empty placeholders only; never copy values.
7. Run the relevant skill's security and failure-state checklist.
8. Add targeted tests before calling the integration complete.

## Telemetry Defaults

Start with provider-neutral structured logs, redaction, request IDs, typed analytics events, and a development sink.

- Vercel Analytics and Speed Insights are optional for Vercel deployments.
- Sentry is optional for production error reporting.
- OpenTelemetry is optional; choose one trace owner.
- PostHog is optional for defined product analytics questions.
- Autocapture, person profiles, tracing, profiling, and session replay are off by default.
- Audit history belongs in the application database or a durable outbox, not only analytics or logs.

Missing provider configuration must result in no third-party transmission.

## Completion Checklist

Before finishing a target-project task, confirm:

- the plan matched the task's risk
- installed-version documentation was consulted where required
- authentication and authorization are enforced at real boundaries
- public routes default to SSG with on-demand invalidation where their output permits it, with dynamic exceptions documented
- caches have scope, TTL, invalidation, and privacy classification
- UI uses the maintained visual contract and complete state model
- analytics contains no unreviewed PII or free-form payloads
- errors/logs expose no secrets or raw internal details
- relevant tests/type checks passed
- unverified visual or provider behavior is stated clearly

## Prompt Examples

Local reference:

```text
Use <path-to-web-framework>/GUIDE.md as the foundation for this project. Inspect the target first, plan proportionally, and reuse only the relevant rules, skills, components, and recipes.
```

GitHub reference:

```text
Use https://github.com/FlyingGrasss/web-framework starting from GUIDE.md. Follow its installed-version rule and adapt recipes to this project's existing architecture rather than overwriting it.
```
