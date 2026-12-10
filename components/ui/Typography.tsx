import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type HeadingLevel = 1 | 2 | 3 | 4;

/** Tamanhos do app (telas OnePot), menores que a escala de marketing do Acora. */
const headingSizes: Record<HeadingLevel, string> = {
  1: "text-[40px]",
  2: "text-[30px]",
  3: "text-xl",
  4: "text-lg",
};

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  level?: HeadingLevel;
  /** Muda só o tamanho visual, mantendo a tag semântica. */
  size?: HeadingLevel;
};

/** Título Acora: Montserrat Black, caixa alta, entrelinha 95%. */
export function Heading({ level = 2, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={cn(
        "m-0 font-display leading-display font-black tracking-display text-balance text-heading uppercase",
        headingSizes[size ?? level],
        className,
      )}
      {...props}
    />
  );
}

type TextVariant = "body" | "lead" | "muted" | "small" | "eyebrow" | "quote";

const textStyles: Record<TextVariant, string> = {
  lead: "text-xl leading-[1.3] text-ink",
  body: "text-base leading-[1.45] text-ink-soft",
  muted: "text-base leading-[1.45] text-muted",
  small: "text-sm text-muted",
  eyebrow: "font-display text-[13px] font-bold tracking-[0.04em] uppercase text-muted",
  quote: "font-display text-[30px] leading-[1.05] font-bold text-heading",
};

export type TextProps = HTMLAttributes<HTMLParagraphElement> & {
  variant?: TextVariant;
  as?: "p" | "span" | "div";
};

export function Text({ variant = "body", as: Tag = "p", className, ...props }: TextProps) {
  return <Tag className={cn("m-0 text-pretty", textStyles[variant], className)} {...props} />;
}
