import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Chevron } from "./Brand";

/**
 * primary, secondary, ghost e dark vêm do Acora.
 * inverse, danger e link são extras para o app (header escuro, ações destrutivas, links inline).
 */
export type ButtonVariant = "primary" | "secondary" | "ghost" | "dark" | "inverse" | "danger" | "link";

export type ButtonSize = "sm" | "md" | "lg";

type StyleOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-[0.6em] whitespace-nowrap rounded-md border-[1.5px] font-display font-bold tracking-[0.01em] no-underline " +
  "transition-[background-color,filter,transform] duration-[120ms] ease-standard active:scale-[0.98] " +
  "disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100 " +
  "aria-disabled:pointer-events-none aria-disabled:opacity-45";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-500 border-brand-500 text-white hover:brightness-[0.93] enabled:active:bg-brand-700",
  secondary: "bg-white border-line-heavy text-heading hover:brightness-[0.93]",
  ghost: "bg-transparent border-transparent text-brand-500 hover:bg-brand-50",
  dark: "bg-gunmetal border-gunmetal text-white hover:brightness-[0.93]",
  inverse: "bg-white border-white text-gunmetal hover:brightness-[0.93]",
  danger: "bg-danger-600 border-danger-600 text-white hover:brightness-[0.93]",
  link: "bg-transparent border-transparent px-0! text-brand-500 underline underline-offset-2 hover:text-brand-700 active:scale-100",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-[22px] text-base",
  lg: "h-[54px] px-[30px] text-xl",
};

/** Classes de botão, para reaproveitar em outros elementos. */
export function buttonStyles({ variant = "primary", size = "md", fullWidth }: StyleOptions = {}) {
  return cn(base, variants[variant], sizes[size], fullWidth && "flex w-full");
}

function Spinner() {
  return (
    <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

type Adornments = {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  /** Chevron duplo da marca depois do texto (padrão Acora para CTAs). */
  withChevron?: boolean;
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & StyleOptions & Adornments & { loading?: boolean };

export function Button({
  variant,
  size,
  fullWidth,
  loading,
  leftIcon,
  rightIcon,
  withChevron,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonStyles({ variant, size, fullWidth }), className)}
      {...props}
    >
      {loading ? <Spinner /> : leftIcon}
      {children}
      {rightIcon}
      {withChevron && <Chevron />}
    </button>
  );
}

export type ButtonLinkProps = ComponentProps<typeof Link> & StyleOptions & Adornments & { disabled?: boolean };

/** Mesmo visual do Button, mas navega (next/link). */
export function ButtonLink({
  variant,
  size,
  fullWidth,
  leftIcon,
  rightIcon,
  withChevron,
  disabled,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      className={cn(buttonStyles({ variant, size, fullWidth }), className)}
      {...props}
    >
      {leftIcon}
      {children}
      {rightIcon}
      {withChevron && <Chevron />}
    </Link>
  );
}
