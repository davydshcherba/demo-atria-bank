import type { AnchorHTMLAttributes, CSSProperties, ElementType, ReactNode } from "react";

/** Join class names, skipping falsy values. */
export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(" ");

/** A section between two horizontal dividers, with "+" marks where they meet the frame. */
export function Section({
  id,
  className,
  labelledBy,
  children,
}: {
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx("section", className)}>
      <span className="plus plus-tl" aria-hidden="true" />
      <span className="plus plus-tr" aria-hidden="true" />
      {children}
    </section>
  );
}

/** Scroll-reveal wrapper: fades in and rises 8px. The observer lives in <RevealObserver />. */
export function Reveal({
  as,
  delay = 0,
  className,
  children,
  ...rest
}: {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
} & Record<string, unknown>) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag data-reveal="" className={className} style={{ "--d": `${delay}ms` } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("eyebrow", className)}>{children}</p>;
}

/**
 * Big headings are always two lines: the first in white, the second in grey.
 * It is one heading for assistive tech and reads as a single sentence pair.
 */
export function TwoLine({
  as: Tag = "h2",
  id,
  lines,
  className = "t-section",
  align = "left",
}: {
  as?: "h1" | "h2" | "h3";
  id?: string;
  lines: readonly [string, string];
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <Tag id={id} className={cx("display", className, align === "center" && "text-center")}>
      <span className="block text-fg">{lines[0]}</span>
      <span className="block text-dim">{lines[1]}</span>
    </Tag>
  );
}

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
};

export function ButtonLink({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  return (
    <a
      className={cx("btn", variant === "primary" ? "btn-primary" : "btn-secondary", size === "lg" && "btn-lg", size === "sm" && "btn-sm", className)}
      {...rest}
    >
      {children}
    </a>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx("pill", className)}>{children}</span>;
}

/** A figure in the mono face. */
export function Num({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx("num", className)}>{children}</span>;
}

/** The empty half of a split row: faint dots that fade away from one corner. */
export function DotGrid({ className, mask }: { className?: string; mask?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx("dotgrid pointer-events-none absolute inset-0", className)}
      style={mask ? ({ "--dot-mask": mask } as CSSProperties) : undefined}
    />
  );
}

/** Eyebrow + two-line heading on the left, a short grey blurb on the right (stacked on mobile). */
export function SectionHeader({
  id,
  eyebrow,
  lines,
  blurb,
}: {
  id: string;
  eyebrow: string;
  lines: readonly [string, string];
  blurb?: string;
}) {
  return (
    <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
        <TwoLine id={id} lines={lines} className="t-section mt-5" />
      </Reveal>
      {blurb ? (
        <Reveal as="p" delay={100} className="max-w-[24em] text-[clamp(1rem,0.9rem+0.3vw,1.15rem)] text-mute lg:pb-2">
          {blurb}
        </Reveal>
      ) : null}
    </header>
  );
}
