import type { Metadata } from "next";
import { WorkBrowser } from "@/components/work-browser";
import { getAllWork, type Work, type WorkCardData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work — case studies",
  description:
    "Case studies by Anirban Panda: NiveshLens, Margsutra, SubSplit, JobLoop and an enterprise workflow automation programme — problem, decisions and trade-offs, non-goals, metrics and artifacts.",
};

function toCard(work: Work): WorkCardData {
  return {
    slug: work.slug,
    title: work.title,
    kicker: work.kicker,
    oneLiner: work.oneLiner,
    status: work.status,
    themes: work.themes,
    tags: work.tags,
    metrics: work.metrics,
    cover: work.cover,
    coverAlt: work.coverAlt,
    coverUrl: work.coverUrl,
    coverKind: work.coverKind,
    anonymised: work.anonymised,
  };
}

export default function WorkIndexPage() {
  const studies = getAllWork().map(toCard);

  return (
    <>
      <section className="mb-12 max-w-[45rem] text-center">
        <h1 className="text-3xl font-medium capitalize sm:text-4xl">My work</h1>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted">
          Case studies with the receipts. Each one follows the same arc —
          problem, evidence, decisions and trade-offs, what shipped, and what
          the numbers say. PRDs, live products and code are linked inside.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs uppercase tracking-wider text-muted">
          {[
            "Spec card",
            "TL;DR",
            "Decisions & trade-offs",
            "Non-goals",
            "Metrics",
            "Artifacts",
            "Reflection",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-ink/10 bg-surface px-3 py-1.5 shadow-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="mb-24 w-full max-w-[42rem]">
        <WorkBrowser studies={studies} />
      </section>
    </>
  );
}
