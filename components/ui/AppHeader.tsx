import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { OnePotMark } from "./Icon";

export type AppHeaderProps = {
  title?: ReactNode;
  /** Conteúdo à direita (usuário logado, ações). */
  aside?: ReactNode;
  className?: string;
};

/** Barra superior do app: faixa vermelha de 6px + marca + título. */
export function AppHeader({ title = "OnePot routing", aside, className }: AppHeaderProps) {
  return (
    <header className={cn("flex flex-wrap items-center gap-3 border-t-6 border-brand-500 bg-white px-10 pt-[22px] pb-2.5", className)}>
      <OnePotMark />
      <span className="font-display text-2xl font-black tracking-[0.01em] text-black uppercase">{title}</span>
      <span className="flex-1" />
      {aside && <div className="text-sm text-muted">{aside}</div>}
    </header>
  );
}
