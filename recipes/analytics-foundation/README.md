# Analytics Foundation Recipe

Defines a typed event catalog, explicit consent categories, and a provider interface with a development-only sink.

Recommended optional profiles:

- Vercel Analytics and Speed Insights for aggregate web/performance data after URL review.
- PostHog only when funnels, retention, experiments, or feature usage justify product analytics.
- Session replay only as an explicit high-risk opt-in.

Never use analytics as an audit trail or send free-form personal data through event properties.
