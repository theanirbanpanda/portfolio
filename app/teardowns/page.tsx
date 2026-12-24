import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { TeardownCard } from "@/components/teardown-card";
import { TeardownExplorer } from "@/components/teardown-explorer";
import { Container, LiveDot, SectionHead } from "@/components/ui";
import { getAllTeardowns, toTeardownCard } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Product teardowns",
  description:
    "Product teardowns by Anirban Panda: Groww, CRED and Swiggy — what works, where trust leaks, three opportunities, the wedge to ship next, and the north-star metric and guardrails to judge it by.",
};

const method = [
  {
    n: "01",
    title: "Snapshot",
    body: "Four lines that force clarity: the core loop, what works, where the experience leaks, and the wedge to test.",
  },
  {
    n: "02",
    title: "Three opportunities",
    body: "Small, testable moves ranked by user signal and business value — not by who shouts loudest.",
  },
  {
    n: "03",
    title: "The wedge",
    body: "One proposal with a promise and three steps, written like a mini PRD so it can be argued with.",
  },
  {
    n: "04",
    title: "Metric + guardrails",
    body: "A north-star metric, supporting signals, and the guardrails that must never get worse.",
  },
];

export default function TeardownsIndexPage() {
  const teardowns = getAllTeardowns();
  const cards = teardowns.map(toTeardownCard);
  const opportunityCount = teardowns.reduce(
    (total, item) => total + item.opportunities.length,
    0,
  );

  return (
    <>
      <section className="hero-grid relative overflow-hidden border-b border-ink/12">
        <div
          aria-hidden="true"
          className="glow-orb pointer-events-none absolute -right-40 -top-48 h-[540px] w-[540px] opacity-60"
        />
        <Container className="relative pb-12 pt-12 md:pb-16 md:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
            <span>↳ Product teardowns</span>
            <span className="flex items-center gap-2 text-cobalt">
              <LiveDot /> {String(teardowns.length).padStart(2, "0")} teardowns
              · {String(opportunityCount).padStart(2, "0")} opportunities · 2026
            </span>
          </div>
          <h1 className="reveal mt-7 max-w-5xl font-display text-[clamp(2.7rem,6.4vw,5.8rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink">
            Teardowns that end in{" "}
            <span className="text-cobalt">a decision.</span>
          </h1>
          <p className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
            I take products people already use, explain why they work, find
            where trust leaks, and design the smallest next bet — with the
            metric and guardrails I would use to judge it. Two-minute reads, not
            hot takes.
          </p>
          <div className="reveal mt-8 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55">
            {["Snapshot", "3 opportunities", "The wedge", "North star", "Guardrails"].map(
              (item) => (
                <span
                  key={item}
                  className="border border-ink/15 bg-surface/50 px-2.5 py-1.5"
                >
                  {item}
                </span>
              ),
            )}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-14 md:py-20">
          <Reveal>
            <SectionHead
              index="01"
              label="Teardown explorer"
              title="Pick a product. See the wedge."
              intro="Switch between teardowns to compare the verdict, snapshot and first opportunity — each one opens into a full read."
            />
          </Reveal>
          <Reveal delay={80}>
            <TeardownExplorer
              items={teardowns.map((item) => ({
                slug: item.slug,
                product: item.product,
                category: item.category,
                title: item.title,
                verdict: item.verdict,
                diagram: item.diagram,
                tags: item.tags,
                snapshot: item.snapshot,
                opportunities: item.opportunities,
              }))}
            />
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-surface/30">
        <Container className="py-14 md:py-20">
          <Reveal>
            <SectionHead
              index="02"
              label="How I tear down"
              title="Same spine every time."
              intro="A teardown is product judgment made visible. The format stays fixed so the thinking is easy to compare across products."
            />
          </Reveal>
          <div className="grid gap-px border border-ink/12 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {method.map((step, index) => (
              <Reveal key={step.n} delay={index * 70} className="bg-surface">
                <div className="h-full p-5 md:p-6">
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-cobalt">
                    <span>{step.n}</span>
                    <span className="h-px w-6 bg-cobalt/40" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-ink md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/65">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-14 md:py-20">
          <Reveal>
            <SectionHead
              index="03"
              label="All teardowns"
              title="Read the full teardowns."
              intro="Each one ends with the wedge I would ship and how I would know whether it worked."
            />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {cards.map((teardown, index) => (
              <Reveal key={teardown.slug} delay={index * 80}>
                <TeardownCard teardown={teardown} index={index + 1} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-ink/12 pt-8">
            <div>
              <p className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                Want this lens on your product?
              </p>
              <p className="mt-1.5 max-w-xl leading-relaxed text-ink/65">
                The same thinking sits behind every case study — problem, wedge,
                metric and guardrails.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 bg-cobalt-deep px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-lime hover:text-[#07090b]"
              >
                Read the case studies <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
              >
                Email me <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      <div className="border-t border-ink/10 bg-lime text-[#07090b]">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
            Teardown discipline: evidence over opinion · one wedge at a time ·
            metric before roadmap
          </p>
          <Link
            href="/work"
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] underline decoration-[#07090b]/35 underline-offset-4"
          >
            See it shipped →
          </Link>
        </Container>
      </div>
    </>
  );
}
