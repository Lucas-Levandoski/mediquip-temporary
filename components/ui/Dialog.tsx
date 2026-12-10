"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type DialogProps = {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Ações no rodapé (normalmente botões). */
  footer?: ReactNode;
  size?: "sm" | "md" | "lg";
  /** Faixa vermelha no topo (diálogos de destaque/confirmação destrutiva). */
  accent?: boolean;
  /** Fecha ao clicar fora. Esc sempre fecha. */
  closeOnBackdrop?: boolean;
  className?: string;
};

const sizes = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl" };

/**
 * Modal sobre o <dialog> nativo: foco preso, Esc e camada superior de graça.
 * Entra e sai com fade + escala, e o fundo escurece com leve blur (ver .mq-dialog em globals.css).
 */
export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  accent,
  closeOnBackdrop = true,
  className,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descId : undefined}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (closeOnBackdrop && e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "mq-dialog m-auto w-[calc(100%-2rem)] overflow-visible rounded-xl border-0 bg-transparent p-0 text-ink",
        sizes[size],
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-col rounded-xl bg-white shadow-xl",
          accent && "border-t-4 border-brand-500",
        )}
      >
        {(title || description) && (
          <div className="flex items-start gap-4 px-6 pt-6 pb-2">
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              {title && (
                <h2 id={titleId} className="m-0 font-display text-xl leading-display font-black tracking-display text-heading uppercase">
                  {title}
                </h2>
              )}
              {description && (
                <p id={descId} className="m-0 text-base leading-[1.45] text-muted">
                  {description}
                </p>
              )}
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="-mt-1 -mr-2 inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-neutral-100 hover:text-heading"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
        {children && <div className="px-6 py-4">{children}</div>}
        {footer && (
          <div className="flex flex-wrap justify-end gap-3 rounded-b-xl border-t border-line bg-surface-subtle px-6 py-4">{footer}</div>
        )}
      </div>
    </dialog>
  );
}
