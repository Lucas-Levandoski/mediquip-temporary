import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** info, brand, success e danger vêm do Acora; warning cobre o status "apertado" das telas OnePot. */
export type AlertTone = "info" | "brand" | "success" | "warning" | "danger";

export type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  tone?: AlertTone;
  title?: ReactNode;
  /** Ícone opcional à esquerda (o Acora não usa por padrão). */
  icon?: ReactNode;
  /** "inline": título e texto na mesma linha (faixa de status de capacidade). */
  layout?: "stacked" | "inline";
  actions?: ReactNode;
};

const tones: Record<AlertTone, string> = {
  info: "border-l-gunmetal bg-neutral-50",
  brand: "border-l-brand-500 bg-brand-50",
  success: "border-l-asparagus bg-asparagus/10",
  warning: "border-l-warning-600 bg-warning-50",
  danger: "border-l-brand-500 bg-brand-50",
};

/** Callout com barra de destaque à esquerda (padrão Acora). */
export function Alert({ tone = "info", title, icon, layout = "stacked", actions, className, children, ...props }: AlertProps) {
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn("flex gap-3.5 rounded-md border-l-4 px-5 py-4 text-ink", tones[tone], className)}
      {...props}
    >
      {icon && <span className="mt-0.5 shrink-0">{icon}</span>}
      <div
        className={cn("flex min-w-0 flex-1", layout === "inline" ? "flex-wrap items-baseline gap-x-4 gap-y-1" : "flex-col gap-[0.2rem]")}
      >
        {title && <div className="font-display text-base font-bold text-heading">{title}</div>}
        {children && <div className="text-sm leading-[1.2]">{children}</div>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
