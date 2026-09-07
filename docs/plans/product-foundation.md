# Product Foundation Expansion Plan

## Goal

Turn `web-framework` from a rules-only repository into a reusable product foundation that gives coding agents both instructions and maintained implementation references.

The foundation must support:

- proportional plan-first delivery
- a concrete minimal visual system instead of agent-invented styling
- a reusable component registry
- a secure API baseline
- structured observability and optional provider adapters
- privacy-aware analytics
- a full user-authenticated admin mode
- a constrained password-only admin mode
- a runnable showcase for both modes

## Reference Boundaries

- Use private reference projects only to extract generic architecture and administration patterns. Do not publish their names, UI, business models, data, credentials, routes, or product-specific behavior.
- Use Marc Lou's public sites only as visual research. Reproduce general composition principles—not proprietary source, copy, assets, logos, or branding.
- Marc Lou's public boilerplate repositories have no detected license and are not code sources.
- All committed implementation in this repository must be original or come from dependencies with compatible licenses.

## Visual Direction

Create a frozen `minimal-white` design language based on publicly observable patterns across `marclou.com`, ShipFast, CodeFast, DataFast, Indie Page, TrustMRR, and Zenvoice:

- white or near-white page background
- near-black text with strong contrast
- one saturated action color per product
- bold, direct headings and short supporting copy
- compact navigation and repeated calls to action
- restrained borders, shadows, and radii
- content-led sections instead of decorative card grids
- dense, readable product/admin surfaces
- simple comparison, pricing, FAQ, proof, and table compositions
- no default AI gradients, glowing blobs, glass panels, excessive pills, or card-everything layouts

Implement the design with project-owned Tailwind styles. Use Base UI only for complex accessible behavior and native HTML for simple controls. Publish components through a shadcn-compatible registry; do not adopt default shadcn styling.

## Deliverables

### 1. Delivery planning

Add a `delivery-planning` skill that classifies tasks as micro, local, cross-cutting, or high-risk and creates a proportional plan before edits. High-risk work includes authentication, schema changes, sensitive caching, public APIs, external effects, deployments, and destructive operations.

### 2. Concrete UI registry

Add original components with fixed visual contracts:

- button and button-like link
- field/input primitives
- status notice
- page shell
- dialog/confirmation surface
- admin shell
- login card

Add a registry manifest and integrity tests. The registry source is authoritative; generated consumer artifacts must not be hand-edited.

### 3. API foundation recipe

Provide thin, reusable mechanics:

- stable public errors
- request/support IDs
- bounded JSON validation hooks
- structured logging integration
- rate-limiter adapter boundary
- representative public and protected endpoint structure

Do not imply that a wrapper automatically provides endpoint-specific authorization, idempotency, or abuse policy.

### 4. Observability foundation

Default to provider-neutral behavior:

- one-line structured JSON server logs
- allowlist-oriented redaction
- request and trace correlation
- error normalization
- timing helpers
- no third-party transmission when unconfigured

Add optional guidance for Sentry and OpenTelemetry. Avoid competing trace-provider initialization.

### 5. Analytics foundation

Separate aggregate analytics, product events, observability, and audit records.

Default to a typed development sink and provider interface. Offer:

- Vercel Analytics and Speed Insights as the recommended Vercel profile
- Sentry for error reporting
- PostHog only as an explicit product-analytics opt-in
- session replay only as a high-risk explicit opt-in

Require consent categories, URL sanitation, event allowlists, low-cardinality properties, account-reset behavior, and no PII/free-form payloads.

### 6. Full-auth admin recipe

Provide a real Auth.js plus Prisma reference architecture with:

- user and provider accounts
- database sessions when immediate revocation is required
- sign-in and sign-out
- current active/banned status checks
- role and resource authorization
- protected UI plus independent API/action guards
- minimal session projection
- no project-specific roles or default administrator

The recipe must be version-reviewed against the target's installed Auth.js, Prisma, and Next.js documentation before application.

### 7. Password-only admin recipe

Provide a deliberately constrained single-operator alternative with:

- versioned Node `scrypt` password hash
- offline hash-generation tool
- timing-safe verification
- distributed fail-closed login rate limiting
- short-lived signed HttpOnly session cookie
- exact-origin and CSRF protection
- POST logout
- session-secret/version rotation
- explicit limitations around attribution, MFA, recovery, and per-user revocation

Never include a plaintext or default password.

### 8. Runnable showcase

Create a pinned Next.js workspace application that demonstrates:

- the minimal-white component system
- marketing and product-page compositions
- full-auth admin login and shell states
- password-only admin login and shell states
- API success/error examples
- analytics consent states
- observability/redaction examples

Unconfigured external services must render an explicit setup state rather than fake successful behavior.

## Implementation Phases

### Phase 1: foundation and source contracts

- Add planning, auth, analytics, and observability skills.
- Add design-system documentation and original registry source.
- Add recipe manifests, READMEs, and provider-neutral code.
- Add integrity and security-helper tests.

### Phase 2: runnable showcase

- Convert the repository to a pnpm workspace.
- Pin Next.js and related dependencies in `apps/showcase`.
- Read the installed Next.js guides before writing app code.
- Build the showcase from the registry source.
- Validate with repository tests and showcase TypeScript.

### Phase 3: installation and compatibility

- Add recipe/profile selection and a no-write plan mode.
- Preserve unrelated target rules and skills.
- Record installed artifact digests.
- Test generated targets and mutually exclusive admin modes.
- Publish explicit tested-version metadata.

## Acceptance Criteria

- Agents no longer invent the core visual language.
- Both admin modes are represented and clearly mutually exclusive in production use.
- No reference-project business logic or private data appears in the public repository.
- No recipe contains real secrets, plaintext admin passwords, or permissive fake authentication.
- Optional telemetry providers are inert without configuration.
- Skills retain valid frontmatter and install safely.
- `pnpm test` passes.
- The showcase passes `pnpm --filter showcase exec tsc --noEmit`.
- Routine validation does not require a production build or browser automation.
