import type { ReactNode } from "react";

export function LoginCard({
  product,
  title,
  description,
  notice,
  children,
  footer,
}: {
  product: string;
  title: string;
  description: string;
  notice?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--wf-page)] px-5 py-12">
      <section className="w-full max-w-[25rem]">
        <div className="mb-8 text-center">
          <a href="/" className="inline-flex items-center gap-2 font-bold tracking-[-0.02em] text-[var(--wf-text)]">
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-[var(--wf-primary)] text-sm text-white">
              {product.slice(0, 1).toUpperCase()}
            </span>
            {product}
          </a>
        </div>
        <div className="rounded-xl border border-[var(--wf-border)] bg-white p-6 sm:p-7">
          <h1 className="text-2xl font-bold tracking-[-0.03em] text-[var(--wf-text)]">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-[var(--wf-muted)]">{description}</p>
          {notice ? <div className="mt-5">{notice}</div> : null}
          <div className="mt-6">{children}</div>
        </div>
        {footer ? <div className="mt-5 text-center text-xs leading-5 text-[var(--wf-muted)]">{footer}</div> : null}
      </section>
    </main>
  );
}
