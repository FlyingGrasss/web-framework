# Web Framework Repository Rules

## Purpose

This repository maintains reusable rules, skills, and tools for building modern full-stack web applications. It is not itself a Next.js application.

## Package Manager

Use `pnpm` exclusively. Never use `npm` or `yarn`.

## Sources of Truth

- `presets/nextjs-fullstack/AGENTS.md` is the installable project-rules preset.
- `.agents/skills/*/SKILL.md` contains focused workflows loaded on demand.
- `docs/` explains architectural decisions and adoption.
- `tools/apply-preset.mjs` installs the preset without replacing unrelated project skills.

Keep broad, always-applicable constraints in the preset. Keep task-specific procedures in skills. Avoid copying the same detailed instructions into both places.

## Authoring Rules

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
```

Do not run Git commands unless the user explicitly requests them.
