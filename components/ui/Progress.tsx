import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Badge } from "./Badge";

export type CapacityTone = "ok" | "tight" | "full";

/** Mesma regra dos wireframes: < 85% ok, < 100% apertado, senão cheio. */
export function capacityTone(value: number, max: number): CapacityTone {
  const pct = max > 0 ? value / max : 1;
  return pct < 0.85 ? "ok" : pct < 1 ? "tight" : "full";
}

const barColor: Record<CapacityTone, string> = {
  ok: "bg-success-600",
  tight: "bg-warning-600",
  full: "bg-danger-600",
};

export const toneToBadge = { ok: "success", tight: "warning", full: "danger" } as const;

export type ProgressBarProps = {
  value: number;
  max: number;
  /** Força um tom; por padrão é calculado pelo uso. */
  tone?: CapacityTone;
  label?: string;
  className?: string;
};

export function ProgressBar({ value, max, tone, label, className }: ProgressBarProps) {
  const t = tone ?? capacityTone(value, max);
  const pct = max > 0 ? Math.min(Math.round((value / max) * 100), 100) : 100;
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-label={label}
      className={cn("h-2 overflow-hidden rounded-full bg-neutral-200", className)}
    >
      <div className={cn("h-2 rounded-full transition-[width]", barColor[t])} style={{ width: `${pct}%` }} />
    </div>
  );
}

export type StatCardProps = {
  label: ReactNode;
  value: ReactNode;
  /** Ex.: "/ 85 h" exibido menor ao lado do valor. */
  suffix?: ReactNode;
  description?: ReactNode;
  /** Mostra barra de capacidade + chip de status. */
  progress?: { value: number; max: number; chip?: ReactNode; tone?: CapacityTone };
  className?: string;
};

export function StatCard({ label, value, suffix, description, progress, className }: StatCardProps) {
  const tone = progress ? progress.tone ?? capacityTone(progress.value, progress.max) : undefined;
  return (
    <div className={cn("flex min-w-0 flex-col gap-2 rounded-md border border-line-strong bg-white p-4", className)}>
      <p className="m-0 text-[13px] font-bold tracking-[0.04em] text-muted uppercase">{label}</p>
      <p className="m-0 font-display text-[32px] leading-[1.1] font-black text-black">
        {value}
        {suffix && <span className="text-lg font-black text-muted"> {suffix}</span>}
      </p>
      {description && <p className="m-0 text-sm text-ink-soft">{description}</p>}
      {progress && tone && (
        <>
          <ProgressBar value={progress.value} max={progress.max} tone={tone} />
          {progress.chip && (
            <Badge shape="pill" tone={toneToBadge[tone]} className="self-start">
              {progress.chip}
            </Badge>
          )}
        </>
      )}
    </div>
  );
}
