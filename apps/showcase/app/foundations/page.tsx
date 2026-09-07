import { ButtonLink, PageShell, StatusNotice } from "@web-framework/ui";

const recipes = [
  { name: "API boundary", status: "Foundation", detail: "Stable public errors, request IDs, bounded JSON parsing, and an explicit limiter port." },
  { name: "Observability", status: "Foundation", detail: "One-line structured logs, recursive redaction, request context, and operation timing." },
  { name: "Analytics", status: "Foundation", detail: "Typed consent-aware events, provider isolation, account reset, and a development sink." },
  { name: "Sentry / OpenTelemetry", status: "Opt-in", detail: "Choose one trace owner, explicit sampling, source-side redaction, and alert responsibility." },
  { name: "PostHog", status: "Opt-in", detail: "Use only for defined product questions. Autocapture, profiles, and replay remain disabled by default." },
] as const;

export const metadata = { title: "Product foundations" };

export default function FoundationsPage() {
  return (
    <PageShell
      eyebrow="Operational foundation"
      title="Know what happened without collecting everything"
      description="Analytics, observability, and audit history answer different questions and use different retention and privacy rules."
      actions={<ButtonLink href="/" variant="secondary">Back home</ButtonLink>}
    >
      <div className="grid gap-8">
        <StatusNotice title="No provider is enabled by default">
          Missing configuration produces no third-party transmission. Provider recipes are selected only after privacy, consent, sampling, cost, and failure behavior are documented.
        </StatusNotice>
        <section className="overflow-hidden rounded-xl border border-[var(--wf-border)] bg-white">
          <div className="divide-y divide-[var(--wf-border)]">
            {recipes.map((recipe) => (
              <article key={recipe.name} className="grid gap-2 px-5 py-5 sm:grid-cols-[10rem_7rem_1fr] sm:items-start">
                <h2 className="text-sm font-bold">{recipe.name}</h2>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--wf-muted)]">{recipe.status}</p>
                <p className="text-sm leading-6 text-[var(--wf-muted)]">{recipe.detail}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="grid gap-4 sm:grid-cols-3">
          {[['Product event','What did the user complete?'],['Operational log','Why did the request fail?'],['Audit record','Who changed a protected resource?']].map(([title, description]) => (
            <article key={title} className="rounded-xl border border-[var(--wf-border)] p-5">
              <h2 className="font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--wf-muted)]">{description}</p>
            </article>
          ))}
        </section>
      </div>
    </PageShell>
  );
}
