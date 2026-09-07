import { ButtonLink, StatusNotice } from "@web-framework/ui";

const foundations = [
  ["Plan before code", "Risk-sized plans connect product behavior, security, cache ownership, and validation."],
  ["Use owned UI", "Fixed tokens and reusable compositions replace improvised AI gradients and card grids."],
  ["Protect every boundary", "Pages, APIs, actions, jobs, and callbacks each enforce their own trust requirements."],
  ["Operate the product", "Structured logs, typed analytics, audit records, and safe failure states are designed in."],
] as const;

export default function HomePage() {
  return (
    <main>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[68rem] items-center justify-between px-5 sm:px-8">
        <a href="/" className="font-bold tracking-[-0.025em]">Web Framework</a>
        <div className="flex items-center gap-1 text-sm font-medium">
          <a href="/components" className="rounded-lg px-3 py-2 hover:bg-[var(--wf-subtle)]">Components</a>
          <a href="/foundations" className="hidden rounded-lg px-3 py-2 hover:bg-[var(--wf-subtle)] sm:block">Foundations</a>
          <a href="/admin/full-auth" className="rounded-lg px-3 py-2 hover:bg-[var(--wf-subtle)]">Admin modes</a>
        </div>
      </nav>

      <section className="mx-auto max-w-[68rem] px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex rounded-full border border-[var(--wf-border)] bg-[var(--wf-subtle)] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]">Original MIT-licensed foundation</p>
          <h1 className="text-5xl font-black leading-[0.98] tracking-[-0.055em] sm:text-7xl">Ship clean products, not generated-looking pages.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--wf-muted)] sm:text-xl">Rules, recipes, and fixed components for building fast without letting an agent invent the architecture or visual language every time.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/components" size="lg">Explore components</ButtonLink>
            <ButtonLink href="/admin/full-auth" variant="secondary" size="lg">Compare admin modes</ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--wf-border)] bg-[var(--wf-subtle)]">
        <div className="mx-auto grid max-w-[68rem] gap-px border-x border-[var(--wf-border)] bg-[var(--wf-border)] sm:grid-cols-2 lg:grid-cols-4">
          {foundations.map(([title, description]) => (
            <article key={title} className="bg-white p-6 sm:p-7">
              <h2 className="font-bold tracking-[-0.02em]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--wf-muted)]">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[68rem] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:py-28">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--wf-muted)]">Two administration modes</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Use only the authentication complexity the product needs.</h2>
          <p className="mt-4 leading-7 text-[var(--wf-muted)]">Full Auth.js and Prisma accounts for teams. A hardened password-only gate for a deliberately constrained single operator.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <a href="/admin/full-auth" className="rounded-xl border border-[var(--wf-border)] bg-white p-6 hover:border-[var(--wf-border-strong)]">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--wf-muted)]">Full auth</p>
            <h3 className="mt-3 text-xl font-bold">Users, roles, revocation</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--wf-muted)]">Auth.js, Prisma, database sessions, active status, and per-resource authorization.</p>
          </a>
          <a href="/admin/password" className="rounded-xl border border-[var(--wf-border)] bg-white p-6 hover:border-[var(--wf-border-strong)]">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--wf-muted)]">Password only</p>
            <h3 className="mt-3 text-xl font-bold">One operator, small surface</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--wf-muted)]">Memory-hard hash, rate limiting, signed cookie, CSRF, and explicit limitations.</p>
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-[68rem] px-5 pb-20 sm:px-8 sm:pb-28">
        <StatusNotice title="Showcase, not a production deployment">
          External providers are intentionally unconfigured. The recipes document required integration and security checks instead of simulating authenticated success.
        </StatusNotice>
      </section>
    </main>
  );
}
