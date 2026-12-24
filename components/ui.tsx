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

type ButtonVariant =
  | "ink"
  | "cobalt"
  | "outline"
  | "light"
  | "outline-light"
  | "lime";

const buttonBase =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-200";

const buttonVariants: Record<ButtonVariant, string> = {
  ink: "bg-ink text-paper hover:bg-lime hover:text-[#07090b] hover:shadow-[0_0_34px_-10px_var(--lime)]",
  cobalt:
    "bg-cobalt-deep text-white hover:bg-ink hover:text-paper hover:shadow-[0_0_34px_-10px_var(--cobalt)]",
  outline:
    "border border-ink/25 bg-transparent text-ink hover:border-cobalt hover:text-cobalt",
  light: "bg-lime text-[#07090b] hover:bg-white",
  "outline-light":
    "border border-white/40 text-white hover:bg-white hover:text-[#07090b]",
  lime: "bg-lime text-[#07090b] hover:bg-ink hover:text-paper",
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
    default: "border border-ink/15 bg-surface/50 text-ink/65",
    cobalt: "border border-cobalt/40 bg-cobalt/10 text-cobalt",
    lime: "border border-lime/50 bg-lime/10 text-lime",
    ink: "border border-ink/15 bg-ink text-paper",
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
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-55" />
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
          dark ? "border-on-deep/20 text-on-deep/55" : "border-ink/20 text-ink/55"
        }`}
      >
        <span className="flex items-center gap-3">
          <span className={dark ? "text-lime" : "text-cobalt"}>{index}</span>
          <span className={dark ? "text-on-deep/25" : "text-ink/25"}>/</span>
          <span>{label}</span>
        </span>
        {action ? <span className="shrink-0">{action}</span> : null}
      </div>
      {title ? (
        <h2
          className={`text-balance mt-6 max-w-4xl font-display text-[clamp(2.05rem,4.6vw,3.8rem)] font-extrabold leading-[0.96] tracking-[-0.035em] ${
            dark ? "text-on-deep" : "text-ink"
          }`}
        >
          {title}
        </h2>
      ) : null}
      {intro ? (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed md:text-lg ${
            dark ? "text-on-deep/60" : "text-ink/60"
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
