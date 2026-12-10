"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Field } from "./Field";

export type SelectOption = {
  value: string;
  label: ReactNode;
  /** Texto secundário abaixo do rótulo. */
  description?: ReactNode;
  disabled?: boolean;
};

export type SelectProps = {
  options: SelectOption[];
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  placeholder?: ReactNode;
  /** Controlado. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Envia o valor em formulários via input escondido. */
  name?: string;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
  wrapperClassName?: string;
};

/**
 * Dropdown customizado: gatilho no estilo dos inputs Acora e lista flutuante
 * arredondada, com sombra e animação de entrada. Navegável por teclado
 * (setas, Home/End, Enter, Esc) e com roles de listbox para leitores de tela.
 */
export function Select({
  options,
  label,
  hint,
  error,
  placeholder = "Select…",
  value,
  defaultValue,
  onChange,
  name,
  required,
  disabled,
  id,
  className,
  wrapperClassName,
}: SelectProps) {
  const autoId = useId();
  const triggerId = id ?? autoId;
  const listId = `${triggerId}-list`;

  const [internal, setInternal] = useState(defaultValue);
  const selected = value ?? internal;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selectedOption = options.find((o) => o.value === selected);

  // Fecha ao clicar fora.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Foca a lista ao abrir e mantém a opção ativa visível.
  useEffect(() => {
    if (open) listRef.current?.focus();
  }, [open]);
  useEffect(() => {
    if (open && active >= 0) {
      listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
    }
  }, [open, active]);

  const enabledIndexes = options.flatMap((o, i) => (o.disabled ? [] : [i]));

  function openList() {
    if (disabled) return;
    const current = options.findIndex((o) => o.value === selected);
    setActive(current >= 0 ? current : (enabledIndexes[0] ?? -1));
    setOpen(true);
  }

  function close(refocus = true) {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  }

  function choose(index: number) {
    const opt = options[index];
    if (!opt || opt.disabled) return;
    if (value === undefined) setInternal(opt.value);
    onChange?.(opt.value);
    close();
  }

  function move(step: 1 | -1) {
    if (!enabledIndexes.length) return;
    const pos = enabledIndexes.indexOf(active);
    const next = pos === -1 ? 0 : Math.min(Math.max(pos + step, 0), enabledIndexes.length - 1);
    setActive(enabledIndexes[next]);
  }

  function onTriggerKey(e: KeyboardEvent<HTMLButtonElement>) {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      openList();
    }
  }

  function onListKey(e: KeyboardEvent<HTMLUListElement>) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        move(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        move(-1);
        break;
      case "Home":
        e.preventDefault();
        setActive(enabledIndexes[0] ?? -1);
        break;
      case "End":
        e.preventDefault();
        setActive(enabledIndexes.at(-1) ?? -1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        close();
        break;
      case "Tab":
        close(false);
        break;
    }
  }

  return (
    <Field label={label} hint={hint} error={error} htmlFor={triggerId} required={required} className={wrapperClassName}>
      <div ref={rootRef} className="relative">
        {name && <input type="hidden" name={name} value={selected ?? ""} />}
        <button
          ref={triggerRef}
          id={triggerId}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-describedby={error || hint ? `${triggerId}-msg` : undefined}
          onClick={() => (open ? close() : openList())}
          onKeyDown={onTriggerKey}
          className={cn(
            "flex h-11 w-full cursor-pointer items-center gap-2 rounded-lg border-[1.5px] bg-white pr-3 pl-3.5 text-left font-body text-base text-ink",
            "shadow-xs transition-[border-color,box-shadow] duration-[120ms] ease-standard outline-none",
            "hover:border-neutral-400 focus-visible:border-brand-500 focus-visible:shadow-focus",
            "disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-muted disabled:shadow-none",
            open ? "border-brand-500 shadow-focus" : error ? "border-brand-500" : "border-line-strong",
            className,
          )}
        >
          <span className={cn("min-w-0 flex-1 truncate", !selectedOption && "text-neutral-500")}>
            {selectedOption?.label ?? placeholder}
          </span>
          <svg
            viewBox="0 0 24 24"
            className={cn(
              "size-4 shrink-0 text-neutral-600 transition-transform duration-200 ease-out",
              open && "rotate-180 text-brand-500",
            )}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        {open && (
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            tabIndex={-1}
            aria-labelledby={triggerId}
            aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
            onKeyDown={onListKey}
            className={cn(
              "mq-pop-in absolute top-full right-0 left-0 z-50 mt-1.5 max-h-72 overflow-auto",
              "m-0 flex list-none flex-col gap-0.5 rounded-xl border border-line bg-white p-1.5 shadow-lg outline-none",
            )}
          >
            {options.map((opt, i) => {
              const isSelected = opt.value === selected;
              const isActive = i === active;
              return (
                <li
                  key={opt.value}
                  id={`${listId}-${i}`}
                  data-index={i}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={opt.disabled || undefined}
                  onMouseEnter={() => !opt.disabled && setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(i)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-base transition-colors duration-100",
                    isActive && !opt.disabled && "bg-neutral-100",
                    isSelected && "font-bold text-brand-500",
                    opt.disabled && "cursor-not-allowed opacity-45",
                  )}
                >
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate">{opt.label}</span>
                    {opt.description && <span className="text-sm font-normal text-muted">{opt.description}</span>}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    className={cn("size-4 shrink-0", isSelected ? "opacity-100" : "opacity-0")}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l5 5L19 7" />
                  </svg>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Field>
  );
}
