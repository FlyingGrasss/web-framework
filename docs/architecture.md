# Architecture Decisions

## Repository Shape

The framework distributes policy, maintained source, and explicit implementation references rather than one application to copy wholesale. `apps/showcase` is a pinned conformance consumer, not a production starter.

```mermaid
flowchart TD
    R[Repository] --> P[Installable preset]
    R --> S[Task-specific skills]
    R --> T[Safe installer]
    R --> D[Decision documentation]
    R --> UI[Original UI package and registry]
    R --> Recipes[Optional recipes]
    UI --> Show[Runnable showcase]
    Recipes --> Show
    P --> A[Target project-rules skill and design contract]
    S --> N[Next.js feature]
    S --> U[UI feature]
    S --> C[Cache design]
    S --> H[API hardening]
    S --> DB[Prisma and Supabase]
    S --> E[Content editor]
    S --> Plan[Delivery planning]
    S --> Auth[Admin auth]
    S --> Analytics[Analytics]
    S --> Obs[Observability]
```

This avoids freezing a generated application at one framework version. The target application's installed packages and local documentation remain authoritative.

## Rules Versus Skills

Broad constraints belong in `presets/nextjs-fullstack/SKILL.md` because they should influence every task. Detailed procedures belong in focused skills because loading every workflow on every request wastes context and makes instructions harder to follow.

A rule should be:

- relevant to most work in the target application
- short enough to remain visible
- objectively actionable
- explicit about important exceptions

A skill should:

- describe a recognizable task trigger
- gather evidence before changes
- contain a repeatable implementation workflow
- end with proportional verification

## Cache Deliberately by Default

A literal “always cache everything” policy creates security, consistency, and operational problems. This framework instead expects a conscious cache decision for every meaningful data path.

| Data class | Browser persistence | TanStack Query | Shared Redis |
| --- | --- | --- | --- |
| Public catalog/configuration | Usually safe with expiry | Good for interactive views | Good for expensive/shared reads |
| User preferences without sensitive data | Safe when namespaced, scoped, and expired | Good | Optional |
| Personal or tenant data | Avoid persistence by default | Memory cache with scoped keys | Only with scoped keys and justified TTL |
| Authorization decisions | Never | Do not treat as authority | Only narrowly and with security-aware invalidation |
| Credentials, tokens, secrets | Never | Never | Avoid; use the platform's secret store |

Every cache design must specify ownership, scope, TTL, invalidation, and outage behavior.

## Render Public Pages Statically by Default

Static generation is a route contract, not an implementation detail. A public page that is identical for every viewer should normally be generated before the request arrives. That improves first response time, makes the content available in the initial HTML for crawlers and link previews, and removes repeated server work from ordinary visits.

Use the least dynamic rendering mode that matches the product:

| Page behavior | Default | Update model |
| --- | --- | --- |
| Public content known at build time | SSG | Rebuild when source content changes |
| Public content changed by an owned API route | SSG with explicit on-demand invalidation | The mutation revalidates the changed page and related outputs after commit |
| Shared path with different data per viewer, such as `/profile` | Dynamic rendering | Use a stable skeleton and owner-scoped browser and Redis caches for safe data |
| Low-traffic private or operational route, such as `/admin` | Dynamic rendering | Resolve from the current authenticated request |
| Static page with a small interactive area | SSG plus isolated client subtree | Update only the dependent area |

For a dynamic public path with a finite set of records, the reliable static pattern is: generate every approved/public param during the build, reject unknown params deliberately, and keep viewer-specific behavior in a client subtree or client API call. A public application form can therefore be fully static while profile autofill and duplicate-submission checks load after authentication.

For every owned mutation, create the invalidation plan beside the write. After the database commit, invalidate the old and new route identities when a slug changes, the detail page, parent listings, child pages, forms and checkout pages that read the record, data tags, metadata, and sitemap/feed output. Path invalidation refreshes rendered routes; tag invalidation refreshes the data shared by those routes.

For a shared per-viewer route such as `/profile`, render the same layout-matched skeleton while the session and query load, key client queries by the owner ID, authenticate the server API, and use an owner-scoped Redis key for a safe projection. Browser persistence is limited to non-sensitive display hints. Do not copy a cache payload that contains decrypted personal or health data into browser storage or shared Redis.

Audit the full route tree before choosing dynamic rendering. `cookies`, `headers`, request-derived search state, uncached data, `no-store`, zero revalidation, and viewer-specific authorization commonly opt a page into request-time work. A dynamic child or parent layout can affect the result for the route, so inspect layouts, metadata, and shared data helpers as well as the page itself.

Dynamic path names do not make a page dynamic by themselves. For public routes with a finite or discoverable set of params, generate those params during the build using the installed Next.js convention. If an owned API creates a new public path after the build, trigger a rebuild/static-generation workflow or document an explicitly approved alternative; do not silently rely on first-request generation. Avoid blindly prebuilding an unbounded route space.

Do not use time-based ISR when the application owns the data mutations. The only possible exception is data changed outside an owned API/write path, which must be documented. Do not use static generation as a security control. Authenticated dashboards, account pages, editor surfaces, transactions, and genuinely live views should remain request-specific when their correctness depends on the current viewer or request. Also distinguish SSG from a static export: the latter is a deployment mode with additional constraints.

### Browser persistence gate

```mermaid
flowchart TD
    Data[Candidate data] --> Sensitive{Sensitive, credential, or authorization data?}
    Sensitive -->|Yes| Reject[Do not persist in browser storage]
    Sensitive -->|No| Value{Useful across reloads?}
    Value -->|No| Memory[Keep in memory]
    Value -->|Yes| Scope{Owner, version, and expiry defined?}
    Scope -->|No| Design[Define safe envelope and cleanup]
    Scope -->|Yes| Persist[Persist namespaced key]
    Design --> Persist
```

Persisted values need runtime validation and key-level cleanup. Origin-wide `localStorage.clear()` or `sessionStorage.clear()` can erase unrelated application and third-party state and is prohibited.

### One key, one schema, one owner

A shared cache key must not be written by multiple modules with different payloads or TTLs. Assign one owning module and a versioned schema. If a response mixes canonical resource data with viewer-specific state, cache the canonical projection and calculate the viewer overlay after retrieval whenever practical.

Keep cache keys and mutation-to-invalidation mapping in pure functions. This makes omissions, tenant collisions, and rename behavior testable without framework request objects.

## Loading States

Cached content and skeletons solve different problems:

```mermaid
flowchart TD
    Start[Render stable shell] --> Cache{Usable safe cache?}
    Cache -->|Yes| Content[Render cached content]
    Content --> Revalidate[Revalidate in background]
    Cache -->|No| Skeleton[Render layout-matched skeleton]
    Skeleton --> Fetch[Fetch current data]
    Revalidate --> Fresh[Render fresh content]
    Fetch --> Fresh
```

Showing a skeleton over usable cached content makes the application feel slower. A skeleton should reserve final layout dimensions only when actual content is unavailable.

## Serverless Database Connections

Prisma has separate CLI and runtime concerns:

- migrations need the direct PostgreSQL endpoint
- serverless application traffic needs the transaction pooler
- the runtime pool must be reused rather than created for every request

The preset keeps the direct URL in `prisma.config.ts` and the transaction-pooler setup in a server-only application module. These paths must not be merged.

## Security Controls

Rate limiting is one layer in a broader boundary:

```mermaid
flowchart TD
    Request --> Shape[Method, size, and content checks]
    Shape --> AuthN[Authentication]
    AuthN --> Limit[Rate limit]
    Limit --> Validate[Input validation]
    Validate --> AuthZ[Resource authorization]
    AuthZ --> Replay[Idempotency or replay checks]
    Replay --> Domain[Domain operation]
    Domain --> Invalidate[Cache invalidation]
    Invalidate --> Response[Safe response]
```

The exact order can change based on operation cost and threat model, but authentication, authorization, and rate limiting never substitute for one another.

### Navigation guards are not API authorization

```mermaid
flowchart TD
    User --> Guard[Proxy, middleware, or page guard]
    Guard --> Page[Protected page UX]
    User --> Direct[Direct API or action call]
    Direct --> Boundary[Endpoint authentication and authorization]
    Page --> Boundary
    Boundary --> Domain[Scoped domain operation]
```

A proxy or protected layout can improve navigation behavior, but callers can invoke route handlers and server actions directly. Each mutation boundary must verify current account state and exact resource access independently.

### Idempotency and external effects

```mermaid
flowchart TD
    R[Request or callback] --> V[Authenticate and validate]
    V --> C[Atomically claim unique key]
    C -->|Already claimed| D[Return duplicate-safe result]
    C -->|Claimed| T[Commit domain transaction]
    T --> O[Record outbox or compensation state]
    O --> E[Perform external effect]
    E --> I[Invalidate caches]
```

A preflight existence query does not protect against concurrent requests. Harmful duplicates need a database uniqueness constraint or atomic conditional transition. Email, billing, blob storage, queues, and realtime publication sit outside the database transaction and therefore need an outbox, independent idempotency, or explicit compensation and retry behavior.

## Conflict-Safe Content Editing

```mermaid
flowchart TD
    Local[Local edits] --> Queue[Debounced serialized autosave]
    Queue --> Check[Compare expected version]
    Check -->|Conflict| Resolve[Preserve edits and resolve conflict]
    Check -->|Accepted| Draft[Saved draft]
    Draft --> Publish[Explicit publish]
    Publish --> Flush[Flush latest queued save]
    Flush --> Revision[Create published revision]
    Revision --> Invalidate[Invalidate content and metadata]
```

Draft and published state are separate concepts. Autosave must not publish implicitly, conflict responses must never silently overwrite another editor, and revision restore should produce a reviewable draft rather than immediately changing the live site.
