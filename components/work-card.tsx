import Link from "next/link";
import type { WorkCardData } from "@/lib/content";
import { pad } from "@/lib/format";
import { BrowserFrame } from "./browser-frame";
import { EnterprisePanel } from "./enterprise-panel";
import { ArrowRight } from "./icons";

export function WorkCard({
  work,
  index,
  compact = false,
}: {
  work: WorkCardData;
  index: number;
  compact?: boolean;
}) {
  const isEnterprise = work.coverKind === "enterprise" || !work.cover;

  if (compact) {
    return (
      <Link
        href={`/work/${work.slug}`}
        className="card-lift group relative flex h-full flex-col overflow-hidden border border-ink/12 bg-surface/60 p-4 hover:bg-surface md:p-5"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-cobalt to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {isEnterprise ? (
          <EnterprisePanel />
        ) : (
          <BrowserFrame
            src={work.cover as string}
            alt={work.coverAlt ?? work.title}
            url={work.coverUrl ?? "live product"}
            sizes="(min-width: 768px) 46vw, 100vw"
          />
        )}

        <div className="mt-5 flex flex-1 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em]">
            <span className="font-medium text-cobalt">
              {pad(index)} / {work.kicker}
            </span>
            <span className="shrink-0 text-ink/45">
              {work.anonymised ? "Client unnamed" : work.status}
            </span>
          </div>

          <h3 className="mt-3 font-display text-[1.75rem] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink transition-colors group-hover:text-cobalt md:text-[2rem]">
            {work.title}
          </h3>

          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/65">
            {work.oneLiner}
          </p>

          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3 border-t border-ink/10 pt-4">
            {work.metrics.slice(0, 2).map((metric) => (
              <div key={metric.label}>
                <div className="font-display text-xl font-bold leading-none tracking-[-0.02em] text-lime">
                  {metric.value}
                </div>
                <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/45">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
            <div className="flex flex-wrap gap-1.5">
              {work.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="border border-ink/12 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/50"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors group-hover:text-cobalt">
              Case study
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/work/${work.slug}`}
      className="card-lift group relative grid h-full gap-6 overflow-hidden border border-ink/12 bg-surface/60 p-4 hover:bg-surface md:grid-cols-12 md:gap-8 md:p-6"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cobalt to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="flex flex-col md:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className="font-medium text-cobalt">
            {pad(index)} / {work.kicker}
          </span>
          <span className="shrink-0 text-ink/45">
            {work.anonymised ? "Client unnamed" : work.status}
          </span>
        </div>

        <h3 className="mt-5 font-display text-3xl font-extrabold leading-[0.95] tracking-[-0.035em] text-ink transition-colors group-hover:text-cobalt md:text-[2.55rem]">
          {work.title}
        </h3>

        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/65 md:text-base">
          {work.oneLiner}
        </p>

        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-ink/10 pt-4">
          {work.metrics.slice(0, 2).map((metric) => (
            <div key={metric.label}>
              <div className="font-display text-2xl font-bold leading-none tracking-[-0.02em] text-ink">
                {metric.value}
              </div>
              <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/45">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <div className="flex flex-wrap gap-1.5">
            {work.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="border border-ink/12 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/50"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors group-hover:text-cobalt">
            Read case study
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </div>

      <div className="md:col-span-5">
        {isEnterprise ? (
          <EnterprisePanel className="h-full" />
        ) : (
          <BrowserFrame
            src={work.cover as string}
            alt={work.coverAlt ?? work.title}
            url={work.coverUrl ?? "live product"}
            sizes="(min-width: 768px) 38vw, 100vw"
          />
        )}
      </div>
    </Link>
  );
}
