import type { CSSProperties } from "react";
import Link from "next/link";
import { CountUp } from "@/components/count-up";
import { HeroProofDeck } from "@/components/hero-proof-deck";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "@/components/icons";
import { Marquee } from "@/components/marquee";
import { ProductShowcase } from "@/components/product-showcase";
import { Reveal } from "@/components/reveal";
import { TeardownCard } from "@/components/teardown-card";
import {
  ButtonLink,
  Container,
  LiveDot,
  SectionHead,
  TextLink,
} from "@/components/ui";
import { WorkCard } from "@/components/work-card";
import {
  formatDate,
  getAllTeardowns,
  getAllThinking,
  getFeaturedWork,
  toTeardownCard,
} from "@/lib/content";
import { liveProducts } from "@/lib/products";
import {
  faqs,
  principles,
  proofMetrics,
  site,
  specSheet,
  toolkit,
} from "@/lib/site";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function HomePage() {
  const featuredWork = getFeaturedWork();
  const teardowns = getAllTeardowns().map(toTeardownCard);
  const latestThinking = getAllThinking().slice(0, 3);

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative overflow-hidden border-b border-ink/12">
        <div
          aria-hidden="true"
          className="hero-grid pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="glow-orb pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] opacity-70"
        />
        <div
          aria-hidden="true"
          className="glow-orb pointer-events-none absolute -bottom-64 -left-40 h-[520px] w-[520px] opacity-40"
        />
        <Container className="relative pb-14 pt-10 md:pb-20 md:pt-14">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
            <span className="reveal">↳ Portfolio · 2026</span>
            <span
              className="reveal flex items-center gap-2 text-cobalt"
              style={delay(80)}
            >
              <LiveDot /> {site.availability}
            </span>
          </div>

          <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12 lg:items-start lg:gap-8">
            <div className="reveal lg:col-span-7" style={delay(100)}>
              <h1 className="font-display text-[clamp(2.8rem,5.6vw,5.7rem)] font-extrabold leading-[0.9] tracking-[-0.05em] text-ink">
                I work in the problem.
                <span className="shimmer-text mt-1 block">
                  I ship the solution.
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-[1.62] text-ink/75 md:text-xl">
                I&apos;m{" "}
                <strong className="font-semibold text-ink">Anirban Panda</strong>
                , a product manager with a computer science background. I turn
                ambiguous, high-stakes problems into shipped products — from
                enterprise access automation across 100+ systems to NiveshLens,
                a live AI research platform held to a 49/50 eval gate.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href="/work" variant="cobalt">
                  Read case studies <ArrowRight className="h-3.5 w-3.5" />
                </ButtonLink>
                <ButtonLink href="/teardowns" variant="lime">
                  Browse teardowns <ArrowUpRight className="h-3.5 w-3.5" />
                </ButtonLink>
                <ButtonLink href={site.resume} download variant="outline">
                  Résumé <ArrowDown className="h-3.5 w-3.5" />
                </ButtonLink>
              </div>

              <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/50">
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-cobalt"
                >
                  Email
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors hover:text-cobalt"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors hover:text-cobalt"
                >
                  GitHub ↗
                </a>
                <span className="hidden text-ink/30 sm:inline">/</span>
                <span className="hidden text-ink/45 sm:inline">
                  4 shipped products · 5 case studies · 3 teardowns
                </span>
              </p>
            </div>

            <aside className="reveal lg:col-span-5" style={delay(220)}>
              <HeroProofDeck products={liveProducts} />
            </aside>
          </div>

          <dl className="reveal mt-12 grid gap-px overflow-hidden border border-ink/12 bg-ink/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {specSheet.map((row) => (
              <div key={row.label} className="bg-surface p-4 md:p-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-cobalt">
                  {row.label}
                </dt>
                <dd className="mt-2 text-sm font-medium leading-snug text-ink/85">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Marquee
        items={[
          "AI product management",
          "Evals as release gates",
          "0 → 1 discovery",
          "Enterprise workflow automation",
          "Trust-first marketplaces",
          "Product teardowns",
          "Local-first agents",
        ]}
      />

      {/* ───────────────────── Proof in numbers ───────────────────── */}
      <section
        className="relative overflow-hidden border-b border-ink/10 bg-deep text-on-deep"
        aria-label="Proof in numbers"
      >
        <div
          aria-hidden="true"
          className="blueprint-grid pointer-events-none absolute inset-0 opacity-70"
        />
        <Container className="relative py-12 md:py-16">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-on-deep/45">
            <span>↳ Proof, in numbers</span>
            <span>From shipped programmes and live products</span>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {proofMetrics.map((metric, index) => (
              <Reveal
                key={metric.label}
                delay={index * 80}
                className={
                  index > 0
                    ? "lg:border-l lg:border-on-deep/12 lg:pl-7"
                    : undefined
                }
              >
                <div className="whitespace-nowrap font-display text-[clamp(2.5rem,4.4vw,3.9rem)] font-extrabold leading-none tracking-[-0.035em] text-lime">
                  <CountUp value={metric.value} />
                </div>
                <div className="mt-3 font-medium text-on-deep">
                  {metric.label}
                </div>
                <div className="mt-2 max-w-[17rem] font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-on-deep/50">
                  {metric.note}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────────────── Live in production ───────────────────── */}
      <section className="relative">
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionHead
              index="01"
              label="Shipped & live"
              title={
                <>
                  Not mockups.{" "}
                  <span className="text-cobalt">Running products.</span>
                </>
              }
              intro="Four products I have taken from interview notes to shipped software — two live on the web, a daily job-search agent that runs locally, and a trust-first subscription marketplace. Plus an enterprise programme running inside a Fortune 50."
            />
          </Reveal>
          <Reveal delay={90}>
            <ProductShowcase products={liveProducts} />
          </Reveal>
        </Container>
      </section>

      {/* ───────────────────── Selected work ───────────────────── */}
      <section className="border-y border-ink/10 bg-surface/30">
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionHead
              index="02"
              label="Selected work"
              title="Four problems. Shipped answers."
              intro="Each case study follows the same spine: the problem, the calls I made and what was on the table, what shipped, and what the numbers say."
              action={
                <TextLink href="/work">
                  All 5 case studies <ArrowRight className="h-3.5 w-3.5" />
                </TextLink>
              }
            />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {featuredWork.map((work, index) => (
              <Reveal key={work.slug} delay={(index % 2) * 90}>
                <WorkCard work={work} index={index + 1} compact />
              </Reveal>
            ))}
          </div>
          <p className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
            <span>Also in the work:</span>
            <Link
              href="/work/enterprise-automation"
              className="text-cobalt underline decoration-cobalt/35 underline-offset-4 transition-colors hover:text-lime"
            >
              Access at enterprise scale — 100+ systems, 80% less manual effort
            </Link>
          </p>
        </Container>
      </section>

      {/* ───────────────────── Product teardowns ───────────────────── */}
      <section>
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionHead
              index="03"
              label="Product teardowns"
              title={
                <>
                  Product judgment,{" "}
                  <span className="text-cobalt">shown not told.</span>
                </>
              }
              intro="I take products people already use, explain why they work, find where trust leaks, and design the smallest next bet — with the north-star metric and guardrails I would judge it by. Two-minute reads, not hot takes."
              action={
                <TextLink href="/teardowns">
                  All teardowns <ArrowRight className="h-3.5 w-3.5" />
                </TextLink>
              }
            />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {teardowns.map((teardown, index) => (
              <Reveal key={teardown.slug} delay={index * 80}>
                <TeardownCard teardown={teardown} index={index + 1} />
              </Reveal>
            ))}
          </div>
          <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
            Every teardown: snapshot → 3 opportunities → the wedge I&apos;d ship
            → north star + guardrails
          </p>
        </Container>
      </section>

      {/* ───────────────────── How I think ───────────────────── */}
      <section className="relative overflow-hidden border-y border-ink/10 bg-deep">
        <div
          aria-hidden="true"
          className="blueprint-grid pointer-events-none absolute inset-0 opacity-50"
        />
        <Container className="relative py-16 md:py-24">
          <Reveal>
            <SectionHead
              tone="dark"
              index="04"
              label="How I think"
              title={
                <>
                  Product sense is what you do{" "}
                  <span className="text-lime">before</span> the roadmap.
                </>
              }
              intro="Four principles I keep coming back to — each one visible in the case studies and teardowns, not just on this page."
            />
          </Reveal>
          <div className="grid gap-x-12 md:grid-cols-2">
            {principles.map((principle, index) => (
              <Reveal key={principle.n} delay={(index % 2) * 80}>
                <div className="h-full border-t border-on-deep/12 py-7 md:py-8">
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-lime">
                    <span>P.{principle.n}</span>
                    <span className="h-px w-6 bg-lime/40" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-on-deep md:text-[1.85rem]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-on-deep/65">
                    {principle.body}
                  </p>
                  <Link
                    href={principle.link.href}
                    className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-on-deep/60 transition-colors hover:text-lime"
                  >
                    {principle.link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────────────── Toolkit ───────────────────── */}
      <section>
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionHead
              index="05"
              label="Toolkit"
              title="What I bring to the table."
              intro="Product craft, AI literacy with hands-on evals, and enough engineering to build the MVP — not just spec it."
            />
          </Reveal>
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {toolkit.map((group, index) => (
              <Reveal key={group.label} delay={index * 70}>
                <div className="h-full border-t border-ink/20 pt-4">
                  <p className="mono-label text-cobalt">{group.label}</p>
                  <ul className="mt-5 space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[15px] leading-snug text-ink/80"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-px shrink-0 font-mono text-cobalt"
                        >
                          ↳
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────────────── Thinking ───────────────────── */}
      <section className="border-t border-ink/10 bg-surface/30">
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionHead
              index="06"
              label="Thinking"
              title="Notes from the work."
              intro="Short essays on building AI products that hold up, designing for the worst moment, and treating operations as a product."
              action={
                <TextLink href="/thinking">
                  All notes <ArrowRight className="h-3.5 w-3.5" />
                </TextLink>
              }
            />
          </Reveal>
          <div className="border-t border-ink/15">
            {latestThinking.map((post) => (
              <Link
                key={post.slug}
                href={`/thinking/${post.slug}`}
                className="group grid gap-2 border-b border-ink/12 py-6 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] md:col-span-3">
                  <span className="font-medium text-cobalt">{post.type}</span>
                  <span className="text-ink/30">/</span>
                  <span className="text-ink/50">{formatDate(post.date)}</span>
                </div>
                <div className="md:col-span-8">
                  <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-cobalt md:text-[1.75rem]">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl leading-relaxed text-ink/65">
                    {post.dek}
                  </p>
                </div>
                <div className="flex items-center gap-3 md:col-span-1 md:justify-end">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/45">
                    {post.readingTime}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────────────── FAQ ───────────────────── */}
      <section className="border-t border-ink/10">
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionHead
              index="07"
              label="Before you ask"
              title="The questions recruiters actually ask."
            />
          </Reveal>
          <div className="border-t border-ink/15">
            {faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-ink/12 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-bold tracking-[-0.02em] text-ink md:text-2xl">
                  {faq.q}
                  <Plus className="h-4 w-4 shrink-0 text-cobalt transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="mt-4 max-w-3xl leading-relaxed text-ink/70">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────────────── Contact CTA ───────────────────── */}
      <section className="relative overflow-hidden bg-lime text-[#07090b]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-white/30 blur-[110px]"
        />
        <Container className="relative py-16 md:py-24">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#07090b]/60">
            {site.availability}
          </p>
          <div className="mt-5 grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 className="font-display text-[clamp(2.6rem,6.2vw,5.8rem)] font-extrabold leading-[0.92] tracking-[-0.045em] lg:col-span-8">
              Have a problem worth shipping?
            </h2>
            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2.5 bg-[#07090b] px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-lime transition-colors hover:bg-cobalt-deep hover:text-white"
              >
                Email me <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2.5 border border-[#07090b]/30 px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#07090b] transition-colors hover:bg-[#07090b] hover:text-lime"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.14em] text-[#07090b]/60">
            {site.email} · {site.location}
          </p>
        </Container>
      </section>
    </>
  );
}
