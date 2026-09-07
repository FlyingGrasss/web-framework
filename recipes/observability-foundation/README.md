# Observability Foundation Recipe

A provider-neutral baseline for one-line JSON logs, request IDs, timing, and source-side redaction.

It sends no data to a third party. Add Sentry or OpenTelemetry only after selecting one trace owner, a sampling budget, redaction policy, and alert responsibility. Read the installed Next.js instrumentation documentation before editing `instrumentation.ts` or `instrumentation-client.ts`.

Operational logs are not a durable audit trail.
