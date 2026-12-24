import type { Metadata } from "next";
import { WorkBrowser } from "@/components/work-browser";
import { Container, LiveDot } from "@/components/ui";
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
      <section className="hero-grid relative overflow-hidden border-b border-ink/12">
        <div
          aria-hidden="true"
          className="glow-orb pointer-events-none absolute -right-40 -top-48 h-[540px] w-[540px] opacity-60"
        />
        <Container className="relative pb-12 pt-12 md:pb-16 md:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
            <span>↳ Work index</span>
            <span className="flex items-center gap-2 text-cobalt">
              <LiveDot /> {String(studies.length).padStart(2, "0")} case
              studies · 2026
            </span>
          </div>
          <h1 className="reveal mt-7 max-w-5xl font-display text-[clamp(2.7rem,6.4vw,5.8rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink">
            Case studies with{" "}
            <span className="text-cobalt">the receipts.</span>
          </h1>
          <p className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
            Each one follows the same arc — problem, evidence, decisions and
            trade-offs, what shipped, and what the numbers say. PRDs, live
            products and code are linked inside.
          </p>
          <div className="reveal mt-8 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55">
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
                className="border border-ink/15 bg-surface/50 px-2.5 py-1.5"
              >
                {item}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <WorkBrowser studies={studies} />
      </Container>
    </>
  );
}
