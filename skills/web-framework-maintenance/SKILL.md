---
name: web-framework-maintenance
description: "Rules for maintaining the web-framework repository itself: sources of truth, authoring rules and validation."
---

# Web Framework Repository Rules

## Purpose

This repository maintains reusable rules, skills, recipes, components, and tools for building modern full-stack web applications. The root is not a Next.js application; `apps/showcase` is the pinned runnable reference consumer.

## Package Manager

Use `pnpm` exclusively. Never use `npm` or `yarn`.

## Sources of Truth

- `GUIDE.md` is the canonical entrypoint for agents using this repository as an external foundation.
- `presets/nextjs-fullstack/SKILL.md` is the installable `project-rules` skill. Never add an `AGENTS.md` or `CLAUDE.md`.
- `.agents/skills/*/SKILL.md` contains focused workflows loaded on demand.
- `docs/` explains architectural decisions, planning, design, and adoption.
- `packages/ui/src/` is the source of truth for original reusable components.
- `registry/registry.json` maps component source into the shadcn registry format.
- `recipes/*/recipe.json` declares optional implementation references and limitations.
- `apps/showcase/` demonstrates the maintained components and recipe states.
- `tools/apply-preset.mjs` installs the preset without replacing unrelated project skills.

Keep broad, always-applicable constraints in the preset. Keep task-specific procedures in skills. Avoid copying the same detailed instructions into both places.

## Authoring Rules

- Plan proportionally before non-trivial implementation; durable plans belong under `docs/plans/` only when they are a project deliverable.
- Keep guidance actionable and testable; avoid vague preferences.
- Do not freeze framework behavior from memory. Rules for Next.js work must require reading the installed version's documentation under `node_modules/next/dist/docs/`.
- State security and correctness exceptions explicitly. In particular, never require persistent caching of secrets, authorization decisions, or sensitive personal data.
- Prefer version-independent decision criteria over snippets tied to one release.
- Preserve UTF-8 and real Turkish characters.
- Every skill directory name must match the `name` in its YAML frontmatter.
- Do not add a dependency when a Node.js standard-library implementation is sufficient.

## Validation

Use the lightest relevant check:

```bash
pnpm test
pnpm typecheck
```

Use `pnpm check` when both repository integrity and showcase TypeScript need verification.
