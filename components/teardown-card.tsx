import Link from "next/link";
import { formatDate, type TeardownCardData } from "@/lib/content";
import { pad } from "@/lib/format";
import { ArrowRight, ArrowUpRight } from "./icons";
import { TeardownDiagram } from "./teardown-diagram";

export function TeardownCard({
  teardown,
  index,
  featured = false,
}: {
  teardown: TeardownCardData;
  index: number;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/teardowns/${teardown.slug}`}
      className={`card-lift group relative grid h-full overflow-hidden border border-ink/12 bg-surface/60 hover:bg-surface ${
        featured ? "lg:grid-cols-12" : "grid-cols-1"
      }`}
    >
      <div
        className={`flex flex-col p-5 md:p-6 ${
          featured ? "lg:col-span-7 lg:p-8" : ""
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em]">
          <span className="flex items-center gap-2">
            <span className="text-cobalt">{pad(index)}</span>
            <span className="text-ink/25">/</span>
            <span className="text-ink/55">{teardown.category}</span>
          </span>
          <span className="text-ink/40">
            {formatDate(teardown.date)} · {teardown.readingTime}
          </span>
        </div>

        <h3
          className={`mt-4 font-display font-extrabold leading-[0.94] tracking-[-0.04em] text-ink transition-colors group-hover:text-cobalt ${
            featured
              ? "text-[clamp(2.4rem,5vw,4.4rem)]"
              : "text-[clamp(2rem,3.2vw,2.6rem)]"
          }`}
        >
          {teardown.product}
        </h3>
        <p
          className={`mt-2.5 max-w-xl font-display font-semibold leading-snug tracking-[-0.015em] text-ink/80 ${
            featured ? "text-lg md:text-xl" : "text-base"
          }`}
        >
          {teardown.title}
        </p>

        <div className="mt-4 border-l-2 border-lime pl-3.5">
          <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-lime">
            Verdict
          </div>
          <p
            className={`mt-1.5 max-w-xl leading-relaxed text-ink/70 ${
              featured ? "text-[15px]" : "text-sm"
            }`}
          >
            {teardown.verdict}
          </p>
        </div>

        <p
          className={`mt-4 max-w-xl leading-relaxed text-ink/55 ${
            featured ? "text-sm md:text-[15px]" : "line-clamp-3 text-[13px]"
          }`}
        >
          {teardown.dek}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
          <div className="flex flex-wrap gap-1.5">
            {teardown.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="border border-ink/12 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/50"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-ink transition-colors group-hover:text-cobalt">
            Read teardown
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>

      <div
        className={`relative p-4 md:p-5 ${
          featured ? "lg:col-span-5" : "order-first"
        }`}
      >
        <TeardownDiagram
          variant={teardown.diagram}
          compact
          className="h-full min-h-[220px]"
        />
        <span className="absolute right-7 top-7 flex h-8 w-8 items-center justify-center bg-deep/85 text-on-deep backdrop-blur-sm transition-colors group-hover:bg-lime group-hover:text-[#07090b]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
