# What the framework presents

## 1. It is an agent framework, not an application template

`web-framework` does not freeze a specific Next.js project structure or package version. It distributes:

- An installable `AGENTS.md` preset
- Focused, automatically discoverable agent skills
- Architectural reference documents
- A safe installer
- Integrity tests

This allows a target project to use its actual installed Next.js, React, Tailwind, and Prisma versions.

The central rule is:

> Inspect the installed versions and read `node_modules/next/dist/docs/` before writing version-sensitive Next.js code.

That prevents agents from generating code based on outdated framework knowledge.

---

## 2. Server-first Next.js architecture

The framework directs agents to:

- Prefer Server Components
- Create the smallest possible `"use client"` boundaries
- Keep Prisma, Redis, credentials, authorization, and privileged SDKs server-only
- Avoid accidental asynchronous waterfalls
- Validate input at the first trusted boundary
- Separate domain logic from Next.js request and response objects
- Inspect `proxy.ts` and middleware matchers for bypassed routes
- Choose route handlers versus server actions from the installed documentation and actual interaction needs

A protected page is not considered an API security boundary. Every route handler and server action must independently authenticate and authorize its operation.

---

## 3. Opinionated Prisma and Supabase architecture

The framework preserves the Prisma v7 model you specified.

### CLI and migrations

`prisma.config.ts`:

- Uses `DIRECT_URL`
- Connects directly to Supabase PostgreSQL on port `5432`
- Is responsible only for CLI and migration configuration

### Application runtime

A separate server-only module:

- Creates an explicit `pg` `Pool`
- Uses the transaction-pooler `DATABASE_URL` on port `6543`
- Injects the pool through `@prisma/adapter-pg`
- Reuses both the pool and Prisma client
- Configures intentional pool limits and timeouts
- Never exposes connection information to client code

### Data correctness

Agents are instructed to:

- Scope owned queries by actor or tenant at the database boundary
- Use constraints for actual domain invariants
- Use compound unique constraints for idempotency
- Use conditional writes for optimistic concurrency
- Return `409 Conflict` for stale edits
- Avoid relying on preflight existence checks
- Use transactions for database-atomic work
- Use compensation or an outbox for email, blobs, queues, and other external effects

These rules promote concurrency-safe writes and retry-safe callback processing as general application architecture.

---

## 4. Deliberate caching at every layer

The original “always cache” principle is expressed as:

> Every meaningful data path must make an explicit caching decision.

It does not blindly store every result in every cache.

### TanStack Query

Used when interactive server state needs:

- Request deduplication
- Background revalidation
- Mutations
- Optimistic updates
- Pagination or filtering
- Previous-result preservation

Each query must intentionally define:

- Provider scope
- Query-key structure
- `staleTime`
- `gcTime`
- Retry behavior
- Focus and reconnect behavior
- Previous-data behavior
- Account-switch cleanup

### Browser persistence

`localStorage` is allowed only for safe, useful data.

Persisted records require an envelope such as:

```json
{
  "version": 2,
  "owner": "user-or-tenant",
  "createdAt": "2026-09-05T10:00:00Z",
  "expiresAt": "2026-09-12T10:00:00Z",
  "data": {}
}
```

The framework prohibits:

- Tokens and credentials
- Authorization decisions
- Roles and permissions
- Health, financial, identity, or other sensitive form data
- Cross-account entries
- `localStorage.clear()`
- Treating cached profile hints as proof of authentication

Logout and account switching remove only application-owned, namespaced keys.

### Upstash Redis

Redis is used for:

- Shared expensive results
- Serverless coordination
- Rate limiting
- Carefully scoped derived data

Every key must have:

- One owning module
- One versioned payload schema
- One TTL policy
- Application and environment namespace
- Tenant/user scope where applicable
- Explicit invalidation
- Defined outage behavior

If a response contains both canonical data and viewer-specific state, the framework prefers:

1. Cache the actor-independent canonical resource.
2. Calculate the viewer-specific overlay after retrieval.

That prevents one user’s `hasLiked`, `canEdit`, or similar state from leaking to another user.

---

## 5. Instant, cache-aware loading experiences

The desired loading sequence is:

1. Render a stable page shell immediately.
2. If safe cached data exists, show it immediately.
3. Revalidate in the background.
4. Display a subtle refresh state when useful.
5. Show a layout-matched skeleton only when no usable content exists.

The framework distinguishes:

- **Cached shell:** real but potentially stale content
- **Skeleton:** geometry representing content that is genuinely unavailable

Skeleton requirements include:

- Match the final dimensions
- Avoid layout shift
- Do not contain fake buttons, links, or inputs
- Hide decorative shapes from assistive technology
- Mark the relevant region `aria-busy`
- Disable shimmer under reduced-motion preferences
- Never show one account’s cached identity after switching accounts

This preserves an immediate loading experience without introducing cached-identity privacy risks.

---

## 6. Custom, minimalist design language

The UI direction is minimalist and content-first, but not visually generic.

Agents should:

- Inspect existing styles before introducing a new system
- Use semantic theme tokens
- Keep spacing, typography, radii, shadows, borders, and motion consistent
- Reuse existing components and variants
- Avoid scattered arbitrary colors
- Create a few distinctive compositions rather than decorating every component independently
- Respect reduced motion
- Keep scrollbars visible
- Maintain strong responsive behavior

For greenfield work, DaisyUI is evaluated first—not automatically imposed.

It is adopted only if:

- It supports the installed Tailwind version
- Its primitives fit the intended visual language
- It will not conflict with another component system
- It can be themed enough to avoid a generic DaisyUI appearance

Custom accessible primitives remain acceptable when DaisyUI does not fit.

---

## 7. Strong forms and interaction semantics

Reusable form primitives must provide:

- Stable control IDs
- Programmatically associated labels
- Description and error IDs
- `aria-describedby`
- Correct `aria-invalid`
- Visible required or optional state
- Appropriate `autocomplete`
- Appropriate `inputMode`
- Consistent focus and error styling
- Preservation of entered data after recoverable failures

After an invalid submission, focus should move to:

- An error summary, or
- The first invalid field

The framework also prohibits nested interactive controls such as a button inside a link.

### Feedback hierarchy

It defines where different feedback belongs:

1. Field errors beside the field
2. Form errors near the form
3. Persistent status for autosave, uploads, synchronization, or conflicts
4. Page-level errors in the affected page
5. Toasts for brief completed outcomes
6. Modals only for blocking decisions or acknowledgement

`react-hot-toast` is preferred for brief notifications, but not as a replacement for persistent operational status.

---

## 8. Custom modals and drawers

Browser-native dialogs are completely prohibited:

- No `alert`
- No `confirm`
- No `prompt`
- No `window.confirm`
- No native `beforeunload` prompt under this preset

A modal or drawer must include:

- Portal or top-layer rendering
- Accessible name and optional description
- Initial focus
- Focus containment
- Focus restoration
- Safe Escape behavior
- Explicit close or cancel action
- Background inertness
- Scroll locking without layout jumps
- Defined pending-operation dismissal behavior
- No accidental destructive backdrop dismissal

Destructive modals must name:

- The exact target
- The consequence
- The destructive action
- A clear cancel option

Small and medium edits happen in an in-place modal. Complex page builders and multi-pane editors may use a dedicated route when that is more accessible.

---

## 9. Serious content-editor workflows

The `content-editor` skill treats advanced editing as a dedicated application architecture concern.

It separates three states:

- **Local:** unsaved in-memory changes
- **Saved:** durable server draft
- **Published:** content visible to readers

The editor workflow includes:

- Debounced autosave
- Serialized writes
- Server-issued versions or ETags
- Database compare-and-set
- `409 Conflict` handling
- No silent overwrite
- Explicit publishing
- Flushing pending saves before publishing
- Revision history
- Revision restoration into a draft
- Bounded undo and redo
- Local-versus-saved preview modes
- Desktop, tablet, and mobile previews
- Pointer and keyboard reordering
- Persistent accessible save status
- Custom unsaved-navigation modal
- External asset cleanup and compensation

Autosave never implicitly publishes.

Revision restoration never implicitly publishes.

If another tab or user edits the same version, local work is preserved and reconciliation is required.

---

## 10. API hardening and rate limiting

Every externally reachable mutation receives a structured security review.

A typical operation follows:

```text
Request checks
→ Authentication
→ Rate limiting
→ Schema validation
→ Resource authorization
→ Idempotency claim
→ Domain transaction
→ External-effect coordination
→ Cache invalidation
→ Safe response
```

### Rate limiting

Upstash rate-limit keys include:

- Application
- Environment
- Endpoint class
- Actor type
- Actor identifier

The implementation must:

- Use atomic counter and expiry behavior
- Prefer authenticated actor IDs
- Document trusted proxy headers
- Avoid putting all unidentified users under one fallback key
- Return `429`
- Return accurate `Retry-After`
- Define fail-open or fail-closed behavior
- Test Redis outages

Limits are selected according to operation cost rather than one global arbitrary number.

### Safe public errors

Public responses use a stable shape such as:

```json
{
  "code": "RESOURCE_CONFLICT",
  "message": "The resource was updated elsewhere."
}
```

Agents must not expose:

- Raw `error.message`
- Prisma errors
- Provider responses
- Stack traces
- Internal storage details
- Credentials or tokens

---

## 11. Idempotency and webhook correctness

The framework models retryable operations as:

```text
received
→ validated
→ atomically claimed
→ applied
→ completed
```

It requires:

- Unique request or provider event identifiers
- Database-backed claims
- Payload mismatch handling
- Duplicate response semantics
- Separate initiation and callback idempotency
- Safe handling of concurrent delivery
- Outbox or compensation for external effects

For webhooks:

1. Enforce body limits where possible.
2. Read the untouched raw payload.
3. Verify provider signature and timestamp.
4. Parse and validate the verified payload.
5. Atomically record the provider event ID.
6. Apply effects once.
7. Safely acknowledge duplicate delivery.

This combines standard webhook verification with database-backed replay and concurrency protection.

---

## 12. Metadata, SEO, and custom domains

The framework requires a route inventory:

- Public and indexable
- Public but `noindex`
- Private or tenant-restricted
- Dynamic published content
- Preview, callback, error, success, or terminal routes

It then checks:

- Titles and descriptions
- Actual routes
- Canonical URLs
- Robots policy
- Sitemap inclusion
- Social images
- JSON-LD
- Custom domains
- Invalidation triggers

Important rules include:

- Canonicals, navigation, route directories, redirects, and sitemap URLs must agree
- Private/admin/profile/editor/success routes should normally be `noindex`
- `noindex` is not authorization
- JSON-LD uses a centralized script-safe serializer
- Sitemaps use real content modification timestamps
- Arbitrary request host headers cannot define canonical origins
- Publishing, unpublishing, renaming, domain changes, and revision restoration invalidate metadata and page caches together

---

## 13. Turkish copy and locale consistency

The framework requires:

- UTF-8
- Real Turkish characters
- No mojibake
- No ASCII approximations
- Consistent language throughout each interface
- Visible and assistive text translated together
- No accidental English `Close`, `Search`, `Loading`, or `Error` labels inside Turkish surfaces
- Locale included in relevant query and persistence keys
- Locale-aware formatting and validation copy

---

## 14. Verification without wasting time

The framework favors:

- Pure helper tests for decisions and planning
- Targeted route or domain tests
- `pnpm exec tsc --noEmit`
- Relevant lint checks
- Manual visual inspection where appropriate

It avoids:

- Routine production builds
- Redundant validation commands
- Unrequested browser automation
- Fixing unrelated failures
- Git commands unless explicitly requested

Security-sensitive routes receive a larger test matrix covering malformed input, banned actors, unauthorized resources, exhausted rate limits, Redis failure, duplicates, stale writes, external failures, public error redaction, and cache invalidation.

---

# Repository contents

The framework currently provides six focused skills:

| Skill | Responsibility |
|---|---|
| `nextjs-feature` | Version-correct Next.js implementation and metadata |
| `prisma-supabase` | Prisma v7, migrations, pooling, scoping, and concurrency |
| `cache-design` | TanStack Query, browser persistence, Redis, and loading UX |
| `api-hardening` | Validation, authorization, rate limiting, webhooks, and idempotency |
| `ui-feature` | Design language, forms, navigation, modals, accessibility, and Turkish copy |
| `content-editor` | Autosave, drafts, publication, revisions, previews, and conflict handling |

Supporting documents explain:

- Overall architecture
- Adoption and customization
- Browser persistence
- UI contracts
- Metadata and SEO

The installer safely copies the preset and skills into another pnpm project without deleting unrelated project skills.

## In one sentence

The framework presents an opinionated way to build **fast, custom-looking, server-first Next.js products with sophisticated editing and administration workflows—while preventing vibe-coded failures around caching, personal data, authorization, accessibility, concurrency, and retries.**
