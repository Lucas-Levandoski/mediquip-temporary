"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TabItem = { id: string; label: ReactNode };

export type TabsProps = {
  tabs: TabItem[];
  /** Controlado. */
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  className?: string;
};

/** Abas Acora: sublinhado vermelho animado na aba ativa. */
export function Tabs({ tabs, value, defaultValue, onChange, className }: TabsProps) {
  const [internal, setInternal] = useState(defaultValue ?? tabs[0]?.id);
  const active = value ?? internal;
  return (
    <div role="tablist" className={cn("flex gap-1 border-b-[1.5px] border-line", className)}>
      {tabs.map((tab) => {
        const on = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => {
              if (value === undefined) setInternal(tab.id);
              onChange?.(tab.id);
            }}
            className={cn(
              "relative cursor-pointer border-none bg-transparent px-[1.1rem] py-[0.7rem] font-display text-sm transition-colors duration-[120ms]",
              on ? "font-bold text-heading" : "font-semibold text-muted hover:text-heading",
            )}
          >
            {tab.label}
            <span
              aria-hidden="true"
              className={cn(
                "absolute right-[1.1rem] -bottom-[1.5px] left-[1.1rem] h-[3px] bg-brand-500 transition-transform duration-200 ease-out",
                on ? "scale-x-100" : "scale-x-0",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
