import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "./cn";

export const buttonVariants = cva(
  "inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wf-focus)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-55 motion-reduce:transition-none",
  {
    variants: {
      variant: {
        primary:
          "border-[var(--wf-primary)] bg-[var(--wf-primary)] text-[var(--wf-primary-text)] hover:opacity-88",
        secondary:
          "border-[var(--wf-border)] bg-white text-[var(--wf-text)] hover:border-[var(--wf-border-strong)] hover:bg-[var(--wf-subtle)]",
        quiet:
          "border-transparent bg-transparent text-[var(--wf-muted)] hover:bg-[var(--wf-subtle)] hover:text-[var(--wf-text)]",
        danger:
          "border-[var(--wf-danger)] bg-[var(--wf-danger)] text-white hover:opacity-88",
      },
      size: {
        sm: "h-9 px-3 text-[0.8125rem]",
        md: "h-10 px-4",
        lg: "h-11 px-5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, type = "button", variant, size, ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export function ButtonLink({ className, variant, size, ...props }: ButtonLinkProps) {
  return (
    <a className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}
