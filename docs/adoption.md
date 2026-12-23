# Adopting the Framework

## Apply the Preset

From this repository, apply the framework to an existing pnpm project:

```bash
pnpm run apply:preset -- ../path-to-app
```

The target must be an existing directory with a valid `package.json`. If `packageManager` is declared, it must name pnpm.

The installer adds:

- the `project-rules` skill from `presets/nextjs-fullstack/SKILL.md`
- the minimal-white design contract under `.agents/web-framework/design-system.md`
- each bundled skill under `.agents/skills/`

It refuses to overwrite an existing `project-rules` skill or a bundled skill with the same name. Review the collision and merge manually, or deliberately replace only managed paths:

```bash
pnpm run apply:preset -- ../path-to-app --force
```

`--force` does not remove unrelated project skills.

## Use Components and Recipes

The policy installer does not silently add application dependencies or production code. Use:

- `packages/ui/src/` and `registry/registry.json` for original UI source and registry metadata
- `apps/showcase/` to inspect both administration modes and component states
- `recipes/*/recipe.json` to review dependencies, environment variables, conflicts, files, status, and limitations before integration

A target project must choose only one admin recipe. Apply recipe files only after reading the associated skill, README, installed framework documentation, and target conventions.

## Customize Per Project

The preset contains opinionated defaults, not facts about every application. After installation, update project-specific details such as:

- database region, connection-pool limits, and deployment platform
- authentication provider, tenant model, and authoritative ban/suspension lookup
- primary locale and source of repeated UI copy
- semantic theme tokens, component library, and dialog/drawer primitives
- browser-storage namespace, retention, and account-switch cleanup
- cache TTLs, key ownership, payload schemas, and invalidation requirements
- public/private route inventory, canonical host, and custom-domain policy
- draft-versus-published behavior for editable content
- rate-limit budgets, trusted client-IP headers, and outage policy
- test and lint commands that actually exist

Keep exceptions in a separate, narrowly described project skill when only part of the application needs them.

## Record the Security Boundaries

Before treating the preset as adopted, document:

- which routes bypass `proxy.ts` or middleware and how APIs/actions enforce active-user and resource authorization
- which proxy headers are trusted for client identity
- the rate-limit namespace, atomicity mechanism, and fail-open/fail-closed behavior
- which data is forbidden from browser and shared Redis persistence
- idempotency keys or state transitions for payments, webhooks, uploads, email, and other harmful duplicates
- how external effects are retried or compensated after database commits
- direct versus transaction-pooler endpoint roles and runtime pool limits
- route/domain test fixtures and who maintains them

## Keep Framework APIs Current

Do not add version-specific Next.js behavior to the shared preset from memory. The preset deliberately tells agents to inspect the target's installed documentation under `node_modules/next/dist/docs/`.

When a repeated task needs more guidance:

1. Add or refine a focused skill.
2. Keep its directory name equal to the YAML `name`.
3. Write a specific `description` so agents load it only when relevant.
4. Reference supporting files from the skill instead of expanding the global preset.
5. Add a test if the installer behavior changes.

## Updating an Installed Project

Reapply with `--force` only if the target's copies are intentionally disposable. If a target project customized its `project-rules` or bundled skills, compare and merge updates manually so local rules are preserved.
