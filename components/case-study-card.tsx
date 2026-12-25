import Link from "next/link";
import type { CaseStudy } from "@/lib/content";
import { pad } from "@/lib/format";
import { ArrowUpRight } from "./icons";

export function CaseStudyCard({
  study,
  index,
}: {
  study: CaseStudy;
  index: number;
}) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      aria-label={`${study.title} — read case study`}
      className="card-lift group flex h-full flex-col rounded-xl border border-ink/10 bg-surface p-5 shadow-lg transition-colors hover:bg-surface-2"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-semibold tracking-wider text-cobalt">
          {pad(index)}
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
      </div>

      <p className="mt-3 text-xs uppercase tracking-wider text-muted">
        {study.category}
      </p>
      <h3 className="mt-1 text-xl font-semibold leading-snug text-ink">
        {study.title}
      </h3>
      <p className="mt-1.5 text-sm font-medium leading-snug text-ink/80">
        {study.focus}
      </p>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/70">
        {study.dek}
      </p>

      <div className="mt-auto flex flex-wrap gap-2 pt-4">
        {study.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-black/70 px-3 py-1 text-[0.65rem] uppercase tracking-wider text-white/70"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
