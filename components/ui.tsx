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
    <div className={`mx-auto w-full max-w-[48rem] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

type ButtonVariant = "ink" | "cobalt" | "outline" | "light" | "outline-light" | "lime";

const buttonBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-medium outline-none transition-all duration-200 focus:scale-105 hover:scale-105 active:scale-100";

const buttonVariants: Record<ButtonVariant, string> = {
  ink: "bg-[#0f172a] text-white shadow-lg shadow-black/25 hover:bg-[#030712]",
  cobalt: "bg-[#0f172a] text-white shadow-lg shadow-black/25 hover:bg-[#030712]",
  lime: "bg-[#0f172a] text-white shadow-lg shadow-black/25 hover:bg-[#030712]",
  outline:
    "border border-ink/10 bg-surface text-ink shadow-sm hover:bg-surface-2",
  light: "border border-ink/10 bg-surface text-ink shadow-sm hover:bg-surface-2",
  "outline-light":
    "border border-white/20 bg-white/10 text-white hover:bg-white/20",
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
    default: "bg-black/70 text-white/70",
    cobalt: "bg-cobalt/20 text-cobalt",
    lime: "bg-lime/20 text-lime",
    ink: "bg-black/70 text-white/70",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.7rem] font-medium uppercase tracking-wider ${tones[tone]} ${className}`}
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
  label,
  title,
  intro,
  tone = "light",
  action,
}: {
  index?: string;
  label?: string;
  title?: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  action?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div className="mb-10 text-center">
      {label ? (
        <p
          className={`mono-label ${dark ? "text-lime" : "text-cobalt"}`}
        >
          {label}
        </p>
      ) : null}
      {title ? (
        <h2
          className={`text-balance mt-2 text-3xl font-medium capitalize ${
            dark ? "text-on-deep" : "text-ink"
          }`}
        >
          {title}
        </h2>
      ) : null}
      {intro ? (
        <p
          className={`mx-auto mt-4 max-w-2xl leading-7 ${
            dark ? "text-on-deep/70" : "text-muted"
          }`}
        >
          {intro}
        </p>
      ) : null}
      {action ? <div className="mt-4 flex justify-center">{action}</div> : null}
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
  const classes = `group inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink ${className}`;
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
