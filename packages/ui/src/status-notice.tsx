import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

type Tone = "neutral" | "success" | "warning" | "danger";

const toneClasses: Record<Tone, string> = {
  neutral: "border-[var(--wf-border)] bg-[var(--wf-subtle)] text-[var(--wf-text)]",
  success: "border-green-200 bg-green-50 text-green-900",
  warning: "border-amber-200 bg-amber-50 text-amber-950",
  danger: "border-red-200 bg-red-50 text-red-950",
};

type StatusNoticeProps = HTMLAttributes<HTMLDivElement> & {
  title: string;
  tone?: Tone;
  children?: ReactNode;
};

export function StatusNotice({ className, title, tone = "neutral", children, ...props }: StatusNoticeProps) {
  return (
    <div className={cn("rounded-xl border px-4 py-3", toneClasses[tone], className)} {...props}>
      <p className="text-sm font-semibold">{title}</p>
      {children ? <div className="mt-1 text-sm leading-6 opacity-80">{children}</div> : null}
    </div>
  );
}
