import Image from "next/image";
import Link from "next/link";
import type { WorkCardData } from "@/lib/content";
import { pad } from "@/lib/format";
import { ArrowUpRight } from "./icons";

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

  const Visual = ({ className = "" }: { className?: string }) => {
    if (isEnterprise) {
      return (
        <div
          className={`rounded-t-xl border border-black/10 bg-deep text-on-deep shadow-2xl ${className}`}
        >
          <div className="border-b border-on-deep/10 px-4 py-2.5 text-[0.7rem] font-medium uppercase tracking-wider text-on-deep/60">
            Programme outcomes
          </div>
          <div className="grid grid-cols-2 gap-px bg-on-deep/10">
            {[
              ["80%", "Less manual effort"],
              ["5d → 8h", "Turnaround time"],
              ["60%", "Fewer manual errors"],
              ["100+", "Systems covered"],
            ].map(([value, label]) => (
              <div key={label} className="bg-deep px-4 py-4">
                <div className="text-xl font-bold leading-none text-on-deep">
                  {value}
                </div>
                <div className="mt-1.5 text-[0.7rem] leading-snug text-on-deep/65">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div
        className={`overflow-hidden rounded-t-xl border border-black/10 bg-surface-2 shadow-2xl ${className}`}
      >
        <div className="relative aspect-[10/7] w-full">
          <Image
            src={work.cover as string}
            alt={work.coverAlt ?? work.title}
            fill
            sizes="(min-width: 640px) 452px, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    );
  };

  return (
    <Link
      href={`/work/${work.slug}`}
      aria-label={`${work.title} — read case study`}
      className="group mb-3 block sm:mb-8 last:mb-0"
    >
      <section className="relative max-w-[42rem] rounded-lg border border-black/10 bg-surface shadow-lg transition-colors duration-300 hover:bg-surface-2 sm:h-[20rem] sm:pr-8 sm:group-even:pl-8">
        {/* Mobile visual */}
        <div className="p-4 pb-0 sm:hidden">
          <Visual />
        </div>

        <div className="flex h-full flex-col px-5 pb-7 pt-4 sm:max-w-[50%] sm:pl-10 sm:pr-2 sm:pt-10 sm:group-even:ml-[18rem]">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-2xl font-semibold leading-snug text-ink">
              {work.title}
            </h3>
            <ArrowUpRight className="mt-1.5 h-5 w-5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
          </div>
          <p className="mt-2 leading-relaxed text-ink/70 sm:line-clamp-4">
            {work.oneLiner}
          </p>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-ink/80 underline decoration-ink/25 underline-offset-4">
            {compact ? "Read case study" : `Case study ${pad(index)}`}
          </span>
          <ul className="mt-auto flex flex-wrap gap-2 pt-4">
            {work.tags.slice(0, 4).map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-black/70 px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white/70"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {/* Floating screenshot on desktop, alternating sides */}
        <div className="absolute -right-40 top-8 hidden w-[28.25rem] transition duration-300 group-hover:-translate-x-3 group-hover:translate-y-3 group-hover:-rotate-2 group-hover:scale-[1.04] sm:block sm:group-even:right-[initial] sm:group-even:-left-40 sm:group-even:group-hover:translate-x-3 sm:group-even:group-hover:translate-y-3 sm:group-even:group-hover:rotate-2">
          <Visual />
        </div>
      </section>
    </Link>
  );
}
