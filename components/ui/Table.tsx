import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Table({ className, ...props }: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="overflow-x-auto rounded-md border border-line-strong bg-white">
      <table className={cn("w-full border-collapse font-body", className)} {...props} />
    </div>
  );
}

export function TableHead(props: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead {...props} />;
}

export function TableBody(props: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody {...props} />;
}

export type RowTone = "default" | "highlight" | "muted";

const rowTones: Record<RowTone, string> = {
  default: "bg-white",
  highlight: "bg-warning-25",
  muted: "bg-neutral-25 text-muted",
};

export function TableRow({ tone = "default", className, ...props }: HTMLAttributes<HTMLTableRowElement> & { tone?: RowTone }) {
  return <tr className={cn(rowTones[tone], "[&:last-child>td]:border-b-0", className)} {...props} />;
}

export function TableHeader({ className, ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      scope="col"
      className={cn("border-b border-line-strong bg-neutral-100 px-3 py-2.5 text-left text-sm font-bold whitespace-nowrap text-ink", className)}
      {...props}
    />
  );
}

export function TableCell({ className, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn("border-b border-line px-3 py-2.5 align-middle text-[15px] text-ink", className)} {...props} />;
}
