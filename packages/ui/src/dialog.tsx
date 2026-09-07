"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./button";
import { cn } from "./cn";

export function DialogRoot(props: Dialog.Root.Props) {
  return <Dialog.Root {...props} />;
}

export function DialogTrigger({ className, ...props }: Dialog.Trigger.Props) {
  return (
    <Dialog.Trigger
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-lg border border-[var(--wf-border)] bg-white px-4 text-sm font-semibold text-[var(--wf-text)] hover:bg-[var(--wf-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wf-focus)]",
        className,
      )}
      {...props}
    />
  );
}

export function DialogContent({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/35 transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
      <Dialog.Viewport className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4">
        <Dialog.Popup className="relative w-full max-w-lg rounded-xl border border-[var(--wf-border)] bg-white p-6 text-[var(--wf-text)] shadow-[0_24px_80px_rgba(0,0,0,0.16)] outline-none transition data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none">
          <Dialog.Title className="pr-10 text-xl font-bold tracking-[-0.025em]">{title}</Dialog.Title>
          {description ? (
            <Dialog.Description className="mt-2 text-sm leading-6 text-[var(--wf-muted)]">
              {description}
            </Dialog.Description>
          ) : null}
          <Dialog.Close
            aria-label="Close dialog"
            className="absolute right-4 top-4 grid size-9 place-items-center rounded-lg text-[var(--wf-muted)] hover:bg-[var(--wf-subtle)] hover:text-[var(--wf-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wf-focus)]"
          >
            <X aria-hidden="true" size={17} />
          </Dialog.Close>
          <div className="mt-6">{children}</div>
          {footer ? <div className="mt-6 flex justify-end gap-2">{footer}</div> : null}
        </Dialog.Popup>
      </Dialog.Viewport>
    </Dialog.Portal>
  );
}

export function DialogCloseButton({ children = "Cancel" }: { children?: ReactNode }) {
  return <Dialog.Close render={<Button variant="secondary" />}>{children}</Dialog.Close>;
}
