import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * default, muted e dark vêm do Acora.
 * warning, danger e dashed são os blocos de destaque/vazio das telas OnePot.
 */
export type CardVariant = "default" | "muted" | "dark" | "warning" | "danger" | "dashed";

export type CardProps = HTMLAttributes<HTMLElement> & {
  variant?: CardVariant;
  /** Borda superior vermelha de 3px (cards de rota). */
  accent?: boolean;
  /** Eleva no hover (cards clicáveis). */
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  as?: "div" | "section" | "article";
};

const variants: Record<CardVariant, string> = {
  default: "bg-white text-ink border border-line shadow-sm",
  muted: "bg-surface-muted text-ink border border-transparent shadow-sm",
  dark: "bg-gunmetal text-white border border-transparent shadow-sm",
  warning: "bg-warning-25 text-ink border-2 border-warning-600",
  danger: "bg-brand-50 text-ink border-2 border-brand-500",
  dashed: "bg-white text-ink border border-dashed border-neutral-400 text-center",
};

const paddings = { none: "", sm: "p-4", md: "p-6", lg: "p-10" };

export function Card({ variant = "default", accent, interactive, padding = "md", as: Tag = "div", className, ...props }: CardProps) {
  return (
    <Tag
      className={cn(
        "relative flex min-w-0 flex-col gap-3 rounded-md",
        variants[variant],
        accent && "border-t-[3px] border-t-brand-500",
        interactive &&
          "cursor-pointer transition-[box-shadow,transform] duration-200 ease-standard hover:-translate-y-0.5 hover:shadow-lg",
        paddings[padding],
        className,
      )}
      {...props}
    />
  );
}

export type CardHeaderProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  title: ReactNode;
  /** Texto secundário ao lado do título. */
  subtitle?: ReactNode;
  /** Conteúdo alinhado à direita (badges, botões, horário). */
  aside?: ReactNode;
};

export function CardHeader({ title, subtitle, aside, className, ...props }: CardHeaderProps) {
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-3 gap-y-1", className)} {...props}>
      <h3 className="m-0 font-display text-lg leading-display font-black tracking-display uppercase">{title}</h3>
      {subtitle && <span className="flex-1 text-sm opacity-80">{subtitle}</span>}
      {aside && <div className={cn("flex items-center gap-2", !subtitle && "ml-auto")}>{aside}</div>}
    </div>
  );
}

export type EmptyStateProps = HTMLAttributes<HTMLDivElement> & {
  title?: ReactNode;
  action?: ReactNode;
};

/** Caixa tracejada para listas vazias ("No jobs loaded yet."). */
export function EmptyState({ title, action, children, className, ...props }: EmptyStateProps) {
  return (
    <Card variant="dashed" padding="lg" className={cn("items-center", className)} {...props}>
      {title && <strong className="font-display text-base text-heading">{title}</strong>}
      {children && <p className="m-0 text-[15px] leading-[1.45] text-muted">{children}</p>}
      {action}
    </Card>
  );
}
