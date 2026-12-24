import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { TeardownCard } from "@/components/teardown-card";
import { TeardownExplorer } from "@/components/teardown-explorer";
import { SectionHead } from "@/components/ui";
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
      <section className="mb-12 max-w-[48rem] text-center">
        <h1 className="text-3xl font-medium capitalize sm:text-4xl">
          Product teardowns
        </h1>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted">
          I take products people already use, explain why they work, find where
          trust leaks, and design the smallest next bet — with the metric and
          guardrails I would use to judge it. Two-minute reads, not hot takes.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs uppercase tracking-wider text-muted">
          {[
            `${String(teardowns.length).padStart(2, "0")} teardowns`,
            `${String(opportunityCount).padStart(2, "0")} opportunities`,
            "Snapshot",
            "The wedge",
            "North star",
            "Guardrails",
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

      <section className="mb-24 w-full max-w-[48rem]">
        <Reveal>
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
      </section>

      <section className="mb-24 w-full max-w-[48rem]">
        <SectionHead
          label="How I tear down"
          title="Same spine every time."
          intro="A teardown is product judgment made visible. The format stays fixed so the thinking is easy to compare across products."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {method.map((step, index) => (
            <Reveal key={step.n} delay={index * 70}>
              <div className="h-full rounded-xl border border-ink/10 bg-surface p-5 shadow-sm">
                <div className="text-xs font-semibold tracking-wider text-cobalt">
                  {step.n}
                </div>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mb-24 w-full max-w-[48rem]">
        <SectionHead
          label="All teardowns"
          title="Read the full teardowns."
          intro="Each one ends with the wedge I would ship and how I would know whether it worked."
        />
        <div className="grid gap-3 md:grid-cols-3">
          {cards.map((teardown, index) => (
            <Reveal key={teardown.slug} delay={index * 80}>
              <TeardownCard teardown={teardown} index={index + 1} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-ink/10 bg-surface p-6 text-center shadow-sm">
          <p className="text-2xl font-semibold text-ink">
            Want this lens on your product?
          </p>
          <p className="mx-auto mt-2 max-w-xl leading-relaxed text-muted">
            The same thinking sits behind every case study — problem, wedge,
            metric and guardrails.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-5 py-3 text-sm font-medium text-white shadow-lg shadow-black/25 transition-all hover:scale-105 hover:bg-[#030712]"
            >
              Read the case studies
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface px-5 py-3 text-sm font-medium text-ink shadow-sm transition-all hover:scale-105 hover:bg-surface-2"
            >
              Email me
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
