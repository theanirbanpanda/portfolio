import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}

type ButtonVariant = "ink" | "cobalt" | "outline" | "light" | "outline-light";

const buttonBase =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-200";

const buttonVariants: Record<ButtonVariant, string> = {
  ink: "bg-ink text-paper hover:bg-cobalt hover:text-white",
  cobalt: "bg-cobalt text-white hover:bg-ink",
  outline: "border border-ink/30 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink hover:bg-lime",
  "outline-light": "border border-white/45 text-white hover:bg-white hover:text-ink",
};

export function ButtonLink({
  href,
  children,
  variant = "ink",
  download = false,
  className = "",
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  download?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  const classes = `${buttonBase} ${buttonVariants[variant]} ${className}`;
  const isHttp = /^https?:\/\//.test(href);
  const isMail = href.startsWith("mailto:");

  if (isHttp || isMail) {
    return (
      <a
        href={href}
        target={isHttp ? "_blank" : undefined}
        rel={isHttp ? "noreferrer noopener" : undefined}
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  if (download) {
    return (
      <a href={href} download className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

export function Chip({
  children,
  tone = "default",
  className = "",
}: {
  children: ReactNode;
  tone?: "default" | "cobalt" | "lime" | "ink";
  className?: string;
}) {
  const tones: Record<string, string> = {
    default: "border border-ink/15 bg-transparent text-ink/65",
    cobalt: "border border-cobalt bg-cobalt text-white",
    lime: "border border-ink bg-lime text-ink",
    ink: "border border-ink bg-ink text-paper",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function LiveDot({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex h-2 w-2 shrink-0 ${className}`}
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-50" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
    </span>
  );
}

export function SectionHead({
  index,
  label,
  title,
  intro,
  tone = "light",
  action,
}: {
  index: string;
  label: string;
  title?: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  action?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div className="mb-10 md:mb-14">
      <div
        className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t pt-4 font-mono text-[11px] uppercase tracking-[0.16em] ${
          dark ? "border-paper/20 text-paper/60" : "border-ink/80 text-ink/60"
        }`}
      >
        <span className="flex items-center gap-3">
          <span className={dark ? "text-lime" : "text-cobalt"}>{index}</span>
          <span className={dark ? "text-paper/30" : "text-ink/30"}>/</span>
          <span>{label}</span>
        </span>
        {action ? <span className="shrink-0">{action}</span> : null}
      </div>
      {title ? (
        <h2
          className={`mt-6 max-w-4xl font-display text-[clamp(2.05rem,4.6vw,3.8rem)] font-extrabold leading-[0.96] tracking-[-0.035em] ${
            dark ? "text-paper" : "text-ink"
          }`}
        >
          {title}
        </h2>
      ) : null}
      {intro ? (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed md:text-lg ${
            dark ? "text-paper/65" : "text-ink/65"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}

export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const isHttp = /^https?:\/\//.test(href);
  const classes = `group inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-ink transition-colors hover:text-cobalt ${className}`;
  if (isHttp) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
