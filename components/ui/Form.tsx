import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { Field, controlStyles } from "./Field";

type FieldBits = {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  wrapperClassName?: string;
};

export type InputProps = InputHTMLAttributes<HTMLInputElement> & FieldBits;

export function Input({ label, hint, error, wrapperClassName, className, id, required, ...props }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <Field label={label} hint={hint} error={error} htmlFor={inputId} required={required} className={wrapperClassName}>
      <input
        id={inputId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${inputId}-msg` : undefined}
        className={cn(controlStyles(!!error), "h-11", className)}
        {...props}
      />
    </Field>
  );
}

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & FieldBits;

export function Textarea({ label, hint, error, wrapperClassName, className, id, required, rows = 4, ...props }: TextareaProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <Field label={label} hint={hint} error={error} htmlFor={inputId} required={required} className={wrapperClassName}>
      <textarea
        id={inputId}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${inputId}-msg` : undefined}
        className={cn(controlStyles(!!error), "py-2.5", className)}
        {...props}
      />
    </Field>
  );
}

export type NativeSelectProps = SelectHTMLAttributes<HTMLSelectElement> & FieldBits;

/** <select> nativo estilizado. Para o dropdown customizado com animação, use `Select`. */
export function NativeSelect({ label, hint, error, wrapperClassName, className, id, required, children, ...props }: NativeSelectProps) {
  const autoId = useId();
  const selectId = id ?? autoId;
  return (
    <Field label={label} hint={hint} error={error} htmlFor={selectId} required={required} className={wrapperClassName}>
      <div className="relative flex">
        <select
          id={selectId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${selectId}-msg` : undefined}
          className={cn(controlStyles(!!error), "h-11 cursor-pointer appearance-none pr-[38px]", className)}
          {...props}
        >
          {children}
        </select>
        <svg
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-neutral-600"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </Field>
  );
}

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: ReactNode;
};

/** Checkbox Acora: caixa 20px, vermelha quando marcada. Input nativo por baixo (acessível, sem JS). */
export function Checkbox({ label, className, ...props }: CheckboxProps) {
  return (
    <label
      className={cn(
        "relative inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-base text-ink has-disabled:cursor-not-allowed has-disabled:opacity-50",
        className,
      )}
    >
      <input type="checkbox" className="peer absolute size-5 opacity-0" {...props} />
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-5 shrink-0 items-center justify-center rounded-xs border-[1.5px] border-line-heavy bg-white text-transparent",
          "transition-colors duration-[120ms] ease-standard",
          "peer-checked:border-brand-500 peer-checked:bg-brand-500 peer-checked:text-white peer-focus-visible:shadow-focus",
        )}
      >
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12l5 5L19 7" />
        </svg>
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: ReactNode;
};

/** Radio no mesmo estilo do Checkbox. */
export function Radio({ label, className, ...props }: RadioProps) {
  return (
    <label
      className={cn(
        "relative inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-base text-ink has-disabled:cursor-not-allowed has-disabled:opacity-50",
        className,
      )}
    >
      <input type="radio" className="peer absolute size-5 opacity-0" {...props} />
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-5 shrink-0 items-center justify-center rounded-full border-[1.5px] border-line-heavy bg-white",
          "transition-colors duration-[120ms] ease-standard after:size-2.5 after:rounded-full after:bg-transparent",
          "peer-checked:border-brand-500 peer-checked:after:bg-brand-500 peer-focus-visible:shadow-focus",
        )}
      />
      {label && <span>{label}</span>}
    </label>
  );
}
