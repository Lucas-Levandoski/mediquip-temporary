import type { ReactNode } from "react";

/** Bloco da vitrine: título, descrição e exemplos. */
export function ShowcaseSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-6 flex-col gap-5 border-b border-line pb-12">
      <div className="flex flex-col gap-1">
        <h2 className="m-0 font-display text-[26px] font-black text-black uppercase">{title}</h2>
        {description && <p className="m-0 max-w-3xl text-[15px] leading-[1.45] text-muted">{description}</p>}
      </div>
      {children}
    </section>
  );
}

/** Um exemplo com legenda (nome da variante / props). */
export function Example({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <code className="self-start rounded-xs bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-muted">{label}</code>
      <div className={className ?? "flex flex-wrap items-center gap-3"}>{children}</div>
    </div>
  );
}

export function Swatch({ name, value, className }: { name: string; value: string; className: string }) {
  return (
    <div className="flex w-36 flex-col overflow-hidden rounded-md border border-line bg-white">
      <div className={`h-16 ${className}`} />
      <div className="flex flex-col px-2.5 py-2">
        <span className="font-mono text-xs font-bold text-ink">{name}</span>
        <span className="font-mono text-xs text-muted uppercase">{value}</span>
      </div>
    </div>
  );
}
