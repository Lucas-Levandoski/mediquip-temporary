import type { HTMLAttributes, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Caminhos do "super-graphic" Acora: dois chevrons conectados. */
const CHEVRON_PATHS = ["M0 8 L34 8 L70 50 L34 92 L0 92 L36 50 Z", "M44 8 L78 8 L114 50 L78 92 L44 92 L80 50 Z"];

/** Chevron pequeno que acompanha o texto (botões, eyebrows). Usa a cor do texto. */
export function Chevron({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 100" width="0.7em" height="0.58em" aria-hidden="true" className={cn("shrink-0", className)} {...props}>
      {CHEVRON_PATHS.map((d) => (
        <path key={d} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}

export type SuperGraphicProps = Omit<SVGProps<SVGSVGElement>, "fill"> & {
  tone?: "red" | "white" | "current";
  size?: number;
  title?: string;
};

/** Marca gráfica Acora em tamanho livre. */
export function SuperGraphic({ tone = "red", size = 40, title = "Acora", className, ...props }: SuperGraphicProps) {
  const fill = tone === "white" ? "#ffffff" : tone === "current" ? "currentColor" : "#ed1c24";
  return (
    <svg viewBox="0 0 120 100" width={size} height={(size * 100) / 120} role="img" aria-label={title} className={cn("block", className)} {...props}>
      {CHEVRON_PATHS.map((d) => (
        <path key={d} d={d} fill={fill} />
      ))}
    </svg>
  );
}

export type EyebrowProps = HTMLAttributes<HTMLSpanElement> & { withGraphic?: boolean };

/** Kicker em caixa alta e espaçado, acima de títulos. */
export function Eyebrow({ withGraphic, className, children, ...props }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[0.5em] font-display text-eyebrow font-bold tracking-eyebrow text-brand-500 uppercase",
        className,
      )}
      {...props}
    >
      {withGraphic && (
        <svg viewBox="0 0 120 100" width="0.95em" height="0.79em" aria-hidden="true">
          {CHEVRON_PATHS.map((d) => (
            <path key={d} d={d} fill="currentColor" />
          ))}
        </svg>
      )}
      {children}
    </span>
  );
}

export type FlagHighlightProps = HTMLAttributes<HTMLSpanElement> & { tone?: "red" | "black" | "gunmetal" };

const flagTones = { red: "bg-brand-500", black: "bg-black", gunmetal: "bg-gunmetal" };

/** Bandeirola com recorte em "rabo de andorinha" para subtítulos. */
export function FlagHighlight({ tone = "red", className, ...props }: FlagHighlightProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center py-[0.55em] pr-[1.9em] pl-[1em] font-display text-lg leading-none font-bold tracking-[0.04em] text-white uppercase",
        "[clip-path:polygon(0_0,100%_0,calc(100%-0.9em)_50%,100%_100%,0_100%)]",
        flagTones[tone],
        className,
      )}
      {...props}
    />
  );
}

export type BlockHighlightProps = HTMLAttributes<HTMLSpanElement> & { tone?: "black" | "red" };

/** Bloco sólido para frases de destaque. */
export function BlockHighlight({ tone = "black", className, ...props }: BlockHighlightProps) {
  return (
    <span
      className={cn(
        "inline-block px-[0.5em] py-[0.35em] font-display leading-display font-black text-white uppercase",
        tone === "red" ? "bg-brand-500" : "bg-black",
        className,
      )}
      {...props}
    />
  );
}
