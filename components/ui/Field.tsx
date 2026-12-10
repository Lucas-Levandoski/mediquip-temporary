import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type FieldProps = {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  htmlFor?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

/** Rótulo + controle + dica/erro. Usado por Input, Select e Textarea. */
export function Field({ label, hint, error, htmlFor, required, className, children }: FieldProps) {
  const msg = error ?? hint;
  return (
    <div className={cn("flex min-w-0 flex-col gap-[0.4rem]", className)}>
      {label && (
        <label htmlFor={htmlFor} className="font-display text-sm font-semibold text-heading">
          {label}
          {required && <span className="ml-0.5 text-brand-500">*</span>}
        </label>
      )}
      {children}
      {msg && (
        <span id={htmlFor ? `${htmlFor}-msg` : undefined} className={cn("text-xs", error ? "text-brand-500" : "text-muted")}>
          {msg}
        </span>
      )}
    </div>
  );
}

/** Classes comuns dos controles de formulário (padrão Acora). */
export function controlStyles(invalid?: boolean) {
  return cn(
    "w-full rounded-md border-[1.5px] bg-white px-3.5 font-body text-base text-ink placeholder:text-neutral-500 outline-none",
    "transition-[border-color,box-shadow] duration-[120ms] ease-standard",
    "focus:border-brand-500 focus:shadow-focus",
    "disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-muted",
    invalid ? "border-brand-500" : "border-line-strong",
  );
}
