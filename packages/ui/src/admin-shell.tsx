"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "./cn";

export type AdminNavItem = {
  label: string;
  href: string;
  current?: boolean;
};

function Navigation({ items }: { items: AdminNavItem[] }) {
  return (
    <nav aria-label="Administration" className="grid gap-1">
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          aria-current={item.current ? "page" : undefined}
          className={cn(
            "rounded-lg px-3 py-2 text-sm font-medium text-[var(--wf-muted)] hover:bg-[var(--wf-subtle)] hover:text-[var(--wf-text)]",
            item.current && "bg-[var(--wf-subtle)] text-[var(--wf-text)]",
          )}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export function AdminShell({
  product,
  items,
  user,
  header,
  children,
}: {
  product: string;
  items: AdminNavItem[];
  user: ReactNode;
  header: ReactNode;
  children: ReactNode;
}) {
  return (
    <Dialog.Root>
      <div className="min-h-screen bg-[var(--wf-page)] text-[var(--wf-text)]">
      <aside className="fixed inset-y-0 left-0 hidden w-60 border-r border-[var(--wf-border)] bg-white p-4 lg:flex lg:flex-col">
        <a href="/" className="mb-8 flex items-center gap-2 px-2 font-bold tracking-[-0.02em]">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-[var(--wf-primary)] text-sm text-white">
            {product.slice(0, 1).toUpperCase()}
          </span>
          {product}
        </a>
        <Navigation items={items} />
        <div className="mt-auto border-t border-[var(--wf-border)] px-2 pt-4 text-sm text-[var(--wf-muted)]">{user}</div>
      </aside>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/30 transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 lg:hidden motion-reduce:transition-none" />
        <Dialog.Viewport className="fixed inset-0 z-50 lg:hidden">
          <Dialog.Popup className="h-full w-[min(18rem,86vw)] border-r border-[var(--wf-border)] bg-white p-4 text-[var(--wf-text)] shadow-xl outline-none transition data-ending-style:-translate-x-full data-starting-style:-translate-x-full motion-reduce:transition-none">
            <div className="mb-7 flex items-center justify-between">
              <Dialog.Title className="font-bold">{product}</Dialog.Title>
              <Dialog.Close
                aria-label="Close navigation"
                className="grid size-9 place-items-center rounded-lg hover:bg-[var(--wf-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wf-focus)]"
              >
                <X aria-hidden="true" size={18} />
              </Dialog.Close>
            </div>
            <Navigation items={items} />
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 flex min-h-16 items-center gap-3 border-b border-[var(--wf-border)] bg-white/95 px-4 backdrop-blur sm:px-6">
          <Dialog.Trigger
            aria-label="Open navigation"
            className="grid size-9 place-items-center rounded-lg border border-[var(--wf-border)] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wf-focus)]"
          >
            <Menu aria-hidden="true" size={18} />
          </Dialog.Trigger>
          <div className="min-w-0 flex-1">{header}</div>
        </header>
        <main className="mx-auto max-w-[80rem] p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
      </div>
    </Dialog.Root>
  );
}
