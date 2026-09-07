import type { ReactNode } from "react";

export function PageShell({
  eyebrow,
  title,
  description,
  actions,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-[68rem] px-5 py-10 sm:px-8 sm:py-14">
      <header className="mb-10 flex flex-col gap-5 border-b border-[var(--wf-border)] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--wf-muted)]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-3xl font-bold tracking-[-0.035em] text-[var(--wf-text)] sm:text-4xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-3 max-w-xl text-base leading-7 text-[var(--wf-muted)]">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
      </header>
      {children}
    </main>
  );
}
