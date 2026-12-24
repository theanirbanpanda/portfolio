import Link from "next/link";
import { formatDate, type TeardownCardData } from "@/lib/content";
import { ArrowUpRight } from "./icons";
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
      className={`card-lift group flex h-full flex-col overflow-hidden rounded-lg border border-black/10 bg-surface shadow-lg transition-colors hover:bg-surface-2 ${
        featured ? "lg:grid lg:grid-cols-12" : ""
      }`}
    >
      <div className={`relative order-first p-3 ${featured ? "lg:col-span-5" : ""}`}>
        <TeardownDiagram
          variant={teardown.diagram}
          compact
          className="h-full min-h-[180px] rounded-lg"
        />
        <span className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-surface text-ink shadow-sm transition-colors group-hover:bg-ink group-hover:text-paper">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className={`flex flex-1 flex-col p-5 ${featured ? "lg:col-span-7 lg:p-8" : ""}`}>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-muted">
          <span>
            {String(index).padStart(2, "0")} · {teardown.category}
          </span>
          <span>{teardown.readingTime}</span>
        </div>

        <h3
          className={`mt-2 font-semibold leading-tight text-ink ${
            featured ? "text-4xl" : "text-2xl"
          }`}
        >
          {teardown.product}
        </h3>
        <p className="mt-1.5 text-sm font-medium leading-snug text-ink/75">
          {teardown.title}
        </p>

        <p
          className={`mt-3 leading-relaxed text-ink/70 ${
            featured ? "text-[15px]" : "line-clamp-3 text-sm"
          }`}
        >
          {teardown.verdict}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          {teardown.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-ink/75 px-3 py-1 text-[0.65rem] uppercase tracking-wider text-paper"
            >
              {tag}
            </span>
          ))}
          <span className="ml-auto text-xs text-muted">
            {formatDate(teardown.date)}
          </span>
        </div>
      </div>
    </Link>
  );
}
