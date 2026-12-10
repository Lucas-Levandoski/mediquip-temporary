import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/**
 * red, neutral, dark, success e solid vêm do Acora.
 * warning, danger e info cobrem os status das telas OnePot (ex.: "Unbooked").
 */
export type BadgeTone = "red" | "neutral" | "dark" | "success" | "solid" | "warning" | "danger" | "info";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
  /** "tag": etiqueta Acora em caixa alta. "pill": chip arredondado (folga de capacidade, contagens). */
  shape?: "tag" | "pill";
  /** Bolinha na cor do texto antes do rótulo. */
  dot?: boolean;
  /** Contorno na cor do tom. */
  outlined?: boolean;
};

const tones: Record<BadgeTone, { solid: string; border: string }> = {
  red: { solid: "bg-brand-50 text-brand-500", border: "border-brand-500" },
  neutral: { solid: "bg-neutral-100 text-neutral-800", border: "border-line-strong" },
  dark: { solid: "bg-gunmetal text-white", border: "border-gunmetal" },
  success: { solid: "bg-success-50 text-success-800", border: "border-success-600" },
  solid: { solid: "bg-brand-500 text-white", border: "border-brand-700" },
  warning: { solid: "bg-warning-50 text-warning-800", border: "border-warning-600" },
  danger: { solid: "bg-danger-50 text-danger-800", border: "border-danger-600" },
  info: { solid: "bg-navy-50 text-navy-800", border: "border-navy-700" },
};

export function Badge({ tone = "red", shape = "tag", dot, outlined, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[0.45em] leading-[1.2] whitespace-nowrap",
        shape === "tag"
          ? "rounded-sm px-[0.7em] py-[0.32em] font-display text-xs font-semibold tracking-[0.04em] uppercase"
          : "rounded-full px-2.5 py-[3px] font-body text-[13px] font-bold",
        tones[tone].solid,
        outlined && cn("border", tones[tone].border),
        className,
      )}
      {...props}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
