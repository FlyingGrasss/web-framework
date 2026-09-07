import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "./cn";

const controlClass =
  "min-h-10 w-full rounded-lg border border-[var(--wf-border)] bg-white px-3 text-sm text-[var(--wf-text)] outline-none placeholder:text-[var(--wf-muted)] focus:border-[var(--wf-border-strong)] focus:ring-2 focus:ring-[var(--wf-focus)]/20 disabled:bg-[var(--wf-subtle)] disabled:text-[var(--wf-muted)]";

type FieldProps = {
  id: string;
  label: string;
  description?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
};

export function Field({ id, label, description, error, required, children }: FieldProps) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-[var(--wf-text)]">
        {label}
        <span className="ml-1 font-normal text-[var(--wf-muted)]">
          {required ? "Required" : "Optional"}
        </span>
      </label>
      {children}
      {description && !error ? (
        <p id={`${id}-description`} className="text-xs leading-5 text-[var(--wf-muted)]">
          {description}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs leading-5 text-[var(--wf-danger)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
};

export function Input({ className, invalid, ...props }: InputProps) {
  return (
    <input
      className={cn(controlClass, invalid && "border-[var(--wf-danger)]", className)}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
};

export function Textarea({ className, invalid, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(controlClass, "min-h-28 py-2.5", invalid && "border-[var(--wf-danger)]", className)}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
}

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(controlClass, className)} {...props} />;
}

export function fieldDescriptionIds(id: string, options: { hasDescription?: boolean; hasError?: boolean }) {
  return [options.hasDescription ? `${id}-description` : null, options.hasError ? `${id}-error` : null]
    .filter(Boolean)
    .join(" ") || undefined;
}
