import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CheckIcon, CircleIcon, ClockIcon, XCircleIcon } from "./Icon";

export type StepStatus = "done" | "in-progress" | "pending" | "error";

export type StepItem = {
  label: ReactNode;
  status: StepStatus;
  /** Texto à direita; por padrão o nome do status. */
  meta?: ReactNode;
};

const statusUi: Record<StepStatus, { icon: ReactNode; text: string; className: string }> = {
  done: { icon: <CheckIcon size={22} />, text: "Done", className: "text-success-600" },
  "in-progress": { icon: <ClockIcon size={22} />, text: "In progress", className: "text-muted" },
  pending: { icon: <CircleIcon size={22} />, text: "Pending", className: "text-neutral-400" },
  error: { icon: <XCircleIcon size={22} />, text: "Failed", className: "text-danger-600" },
};

/** Lista de etapas com status (ex.: envio ao GraphHopper). */
export function StepList({ items, className }: { items: StepItem[]; className?: string }) {
  return (
    <ol className={cn("m-0 list-none rounded-md border border-line bg-white px-5 py-0", className)}>
      {items.map((item, i) => {
        const ui = statusUi[item.status];
        return (
          <li key={i} className="flex items-center gap-3 border-b border-line py-3 text-base last:border-b-0">
            <span className={ui.className}>{ui.icon}</span>
            <span className="flex-1">{item.label}</span>
            <span className="text-sm text-muted">{item.meta ?? ui.text}</span>
          </li>
        );
      })}
    </ol>
  );
}
