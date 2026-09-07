# API Foundation Recipe

Provides small transport helpers for stable errors, request IDs, bounded JSON parsing, and a rate-limiter interface.

Before application, read the target's installed Next.js route-handler and backend-for-frontend documentation. Merge helpers into existing conventions; do not replace established error or logging contracts blindly.

This recipe does **not** automatically provide authentication, current-account checks, resource authorization, idempotency, webhook verification, or endpoint-specific abuse limits. Use the `api-hardening` skill for those decisions.
