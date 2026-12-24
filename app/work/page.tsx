import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { WorkBrowser } from "@/components/work-browser";
import { getAllWork, type Work, type WorkCardData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies by Anirban Panda: NiveshLens, Margsutra and enterprise access automation — with PRDs, live products, code and measured outcomes.",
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
      <section className="hero-grid relative overflow-hidden border-b border-ink/15">
        <Container className="pb-12 pt-12 md:pb-16 md:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
            <span>↳ Work index</span>
            <span>
              {String(studies.length).padStart(2, "0")} case studies · 2026
            </span>
          </div>
          <h1 className="reveal mt-7 max-w-5xl font-display text-[clamp(2.7rem,6.4vw,5.8rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink">
            Case studies with the receipts.
          </h1>
          <p className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
            Each one follows the same arc — problem, evidence, decisions and
            trade-offs, what shipped, and what the numbers say. PRDs, live
            products and code are linked inside.
          </p>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <WorkBrowser studies={studies} />
      </Container>
    </>
  );
}
