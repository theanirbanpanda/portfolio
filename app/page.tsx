import type { CSSProperties } from "react";
import Link from "next/link";
import { BrowserFrame } from "@/components/browser-frame";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Plus,
} from "@/components/icons";
import {
  ButtonLink,
  Chip,
  Container,
  LiveDot,
  SectionHead,
  TextLink,
} from "@/components/ui";
import { WorkCard } from "@/components/work-card";
import { formatDate, getFeaturedWork, getAllThinking } from "@/lib/content";
import {
  faqs,
  principles,
  proofMetrics,
  site,
  specSheet,
  toolkit,
} from "@/lib/site";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const liveProducts = [
  {
    slug: "niveshlens",
    name: "NiveshLens",
    shot: "/shots/niveshlens-evals.webp",
    alt: "NiveshLens public eval report showing 49 of 50 cases passed and every kill criterion cleared",
    url: "nivesh-lens-two.vercel.app/evals",
    line: "AI portfolio-risk checkup and citation-backed earnings radar for Indian retail investors.",
    proof: "49/50 eval cases · 0% citation drift · public report",
    href: "https://nivesh-lens-two.vercel.app/",
    cta: "Open live app",
  },
  {
    slug: "margsutra",
    name: "Margsutra",
    shot: "/shots/margsutra-tracking.webp",
    alt: "Margsutra live tracking screen showing an expedition radar map with guide and trekker positions",
    url: "margsutra.onrender.com/live-tracking",
    line: "Safety-first expedition management for guided treks — live tracking, geofencing and offline SOS.",
    proof: "2.5 km geofence · offline SOS outbox · live radar map",
    href: "https://margsutra.onrender.com",
    cta: "Open live demo",
  },
];

export default function HomePage() {
  const featuredWork = getFeaturedWork();
  const latestThinking = getAllThinking().slice(0, 3);

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative overflow-hidden border-b border-ink/15">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <Container className="relative pb-16 pt-10 md:pb-24 md:pt-14">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
            <span className="reveal">↳ Portfolio · 2026</span>
            <span
              className="reveal flex items-center gap-2 text-cobalt"
              style={delay(80)}
            >
              <LiveDot /> {site.availability}
            </span>
          </div>

          <h1
            className="reveal mt-10 font-display text-[clamp(2.9rem,7.2vw,6.9rem)] font-extrabold leading-[0.9] tracking-[-0.05em] text-ink md:mt-14"
            style={delay(100)}
          >
            I work in the problem.
            <br />
            <span className="text-cobalt">I ship the solution.</span>
          </h1>

          <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-8">
            <div
              className="reveal lg:col-span-7 xl:col-span-8"
              style={delay(180)}
            >
              <p className="max-w-2xl text-lg leading-[1.6] text-ink/75 md:text-xl">
                I&apos;m{" "}
                <strong className="font-semibold text-ink">Anirban Panda</strong>
                , a product manager with a computer science background. I turn
                ambiguous, high-stakes problems into shipped products — from
                enterprise access automation across 100+ systems to NiveshLens,
                a live AI research platform with a 49/50 eval gate.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href="/work" variant="cobalt">
                  Read case studies <ArrowRight className="h-3.5 w-3.5" />
                </ButtonLink>
                <ButtonLink href={site.resume} download variant="outline">
                  Download résumé <ArrowDown className="h-3.5 w-3.5" />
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
              </p>
            </div>

            <aside
              className="reveal lg:col-span-5 xl:col-span-4"
              style={delay(260)}
            >
              <div className="border border-ink bg-white shadow-[8px_8px_0_0_var(--color-cobalt)]">
                <div className="flex items-center justify-between border-b border-ink bg-ink px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper">
                  <span>Spec sheet · 2026</span>
                  <span className="flex items-center gap-2 text-lime">
                    <LiveDot /> Available
                  </span>
                </div>
                <dl>
                  {specSheet.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-[88px_1fr] gap-4 border-b border-ink/10 px-4 py-3.5 last:border-b-0 sm:px-5"
                    >
                      <dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
                        {row.label}
                      </dt>
                      <dd className="text-sm font-medium leading-snug text-ink">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* ───────────────────── Proof in numbers ───────────────────── */}
      <section className="bg-ink text-paper" aria-label="Proof in numbers">
        <Container className="py-11 md:py-14">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45">
            <span>Proof, in numbers</span>
            <span>From shipped programmes and live products</span>
          </div>
          <div className="mt-7 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {proofMetrics.map((metric, index) => (
              <div
                key={metric.label}
                className={
                  index > 0
                    ? "lg:border-l lg:border-paper/15 lg:pl-7"
                    : undefined
                }
              >
                <div className="whitespace-nowrap font-display text-[clamp(2.5rem,4.4vw,3.9rem)] font-extrabold leading-none tracking-[-0.035em] text-lime">
                  {metric.value}
                </div>
                <div className="mt-3 font-medium text-paper">
                  {metric.label}
                </div>
                <div className="mt-2 max-w-[17rem] font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-paper/50">
                  {metric.note}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────────────── Live in production ───────────────────── */}
      <section>
        <Container className="py-16 md:py-24">
          <SectionHead
            index="01"
            label="Live in production"
            title={
              <>
                Not mockups.{" "}
                <span className="text-cobalt">Running products.</span>
              </>
            }
            intro="Two products I have taken from interview notes to live software — plus an enterprise programme running inside a Fortune 50."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {liveProducts.map((product) => (
              <article
                key={product.slug}
                className="group flex flex-col border border-ink bg-white p-4 transition-shadow duration-200 hover:shadow-[8px_8px_0_0_var(--color-ink)] md:p-5"
              >
                <BrowserFrame
                  src={product.shot}
                  alt={product.alt}
                  url={product.url}
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="mt-5 flex flex-1 flex-col px-1 pb-1">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink md:text-3xl">
                      {product.name}
                    </h3>
                    <Chip tone="ink">
                      <span className="text-lime">
                        <LiveDot />
                      </span>
                      Live
                    </Chip>
                  </div>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-ink/70">
                    {product.line}
                  </p>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-cobalt">
                    {product.proof}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink/10 pt-4">
                    <a
                      href={product.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
                    >
                      {product.cta} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <Link
                      href={`/work/${product.slug}`}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
                    >
                      Case study <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────────────── Selected work ───────────────────── */}
      <section className="border-t border-ink/15 bg-white">
        <Container className="py-16 md:py-24">
          <SectionHead
            index="02"
            label="Selected work"
            title="Three problems. Shipped answers."
            intro="Each case study follows the same spine: the context, the calls I made, what shipped, and what the numbers say."
            action={
              <TextLink href="/work">
                All work <ArrowRight className="h-3.5 w-3.5" />
              </TextLink>
            }
          />
          <div className="grid gap-6">
            {featuredWork.map((work, index) => (
              <WorkCard key={work.slug} work={work} index={index + 1} />
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────────────── How I think ───────────────────── */}
      <section className="bg-ink text-paper">
        <Container className="py-16 md:py-24">
          <SectionHead
            tone="dark"
            index="03"
            label="How I think"
            title={
              <>
                Product sense is what you do{" "}
                <span className="text-lime">before</span> the roadmap.
              </>
            }
            intro="Four principles I keep coming back to — each one visible in the case studies, not just on this page."
          />
          <div className="grid gap-x-12 md:grid-cols-2">
            {principles.map((principle) => (
              <div
                key={principle.n}
                className="border-t border-paper/15 py-7 md:py-8"
              >
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-lime">
                  <span>P.{principle.n}</span>
                  <span className="h-px w-6 bg-lime/40" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-paper md:text-[1.85rem]">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-lg leading-relaxed text-paper/65">
                  {principle.body}
                </p>
                <Link
                  href={principle.link.href}
                  className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-paper/60 transition-colors hover:text-lime"
                >
                  {principle.link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────────────── Toolkit ───────────────────── */}
      <section className="border-b border-ink/15 bg-white">
        <Container className="py-16 md:py-24">
          <SectionHead
            index="04"
            label="Toolkit"
            title="What I bring to the table."
            intro="Product craft, AI literacy with hands-on evals, and enough engineering to build the MVP."
          />
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {toolkit.map((group) => (
              <div key={group.label} className="border-t border-ink pt-4">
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
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────────────── Thinking ───────────────────── */}
      <section>
        <Container className="py-16 md:py-24">
          <SectionHead
            index="05"
            label="Thinking"
            title="Notes from the work."
            intro="Short essays on building AI products that hold up, designing for the worst moment, and treating operations as a product."
            action={
              <TextLink href="/thinking">
                All notes <ArrowRight className="h-3.5 w-3.5" />
              </TextLink>
            }
          />
          <div className="border-t border-ink">
            {latestThinking.map((post) => (
              <Link
                key={post.slug}
                href={`/thinking/${post.slug}`}
                className="group grid gap-2 border-b border-ink/15 py-6 md:grid-cols-12 md:items-baseline md:gap-6"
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
      <section className="border-t border-ink/15 bg-white">
        <Container className="py-16 md:py-24">
          <SectionHead
            index="06"
            label="Before you ask"
            title="The questions recruiters actually ask."
          />
          <div className="border-t border-ink">
            {faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-ink/15 py-5">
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
      <section className="bg-cobalt text-white">
        <Container className="py-16 md:py-24">
          <p className="mono-label text-lime">{site.availability}</p>
          <div className="mt-5 grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 className="font-display text-[clamp(2.6rem,6.2vw,5.8rem)] font-extrabold leading-[0.92] tracking-[-0.045em] lg:col-span-8">
              Have a problem worth shipping?
            </h2>
            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <ButtonLink href={`mailto:${site.email}`} variant="light">
                Email me <ArrowUpRight className="h-3.5 w-3.5" />
              </ButtonLink>
              <ButtonLink
                href={site.linkedin}
                variant="outline-light"
                ariaLabel="Connect on LinkedIn"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </ButtonLink>
            </div>
          </div>
          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
            {site.email} · {site.location}
          </p>
        </Container>
      </section>
    </>
  );
}
