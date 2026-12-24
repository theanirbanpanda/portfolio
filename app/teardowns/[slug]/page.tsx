import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountUp } from "@/components/count-up";
import { ArrowRight, Check, Cross } from "@/components/icons";
import { TeardownDiagram } from "@/components/teardown-diagram";
import { Chip, Container, LiveDot } from "@/components/ui";
import {
  formatDate,
  getAllTeardowns,
  getTeardown,
  pad,
} from "@/lib/content";
import { Mdx } from "@/lib/mdx";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllTeardowns().map((teardown) => ({ slug: teardown.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const teardown = getTeardown(slug);
  if (!teardown) return {};

  const title = `${teardown.product} teardown — ${teardown.title}`;
  return {
    title,
    description: teardown.dek,
    openGraph: {
      type: "article",
      title,
      description: teardown.dek,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: teardown.dek,
    },
  };
}

export default async function TeardownPage({ params }: Params) {
  const { slug } = await params;
  const teardown = getTeardown(slug);
  if (!teardown) notFound();

  const all = getAllTeardowns();
  const currentIndex = all.findIndex((item) => item.slug === teardown.slug);
  const next = all[(currentIndex + 1) % all.length];
  const nextIndex = ((currentIndex + 1) % all.length) + 1;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${teardown.product} teardown — ${teardown.title}`,
    description: teardown.dek,
    datePublished: teardown.date,
    author: { "@type": "Person", name: "Anirban Panda", url: site.url },
    publisher: { "@type": "Person", name: "Anirban Panda" },
    mainEntityOfPage: `${site.url.replace(/\/$/, "")}/teardowns/${teardown.slug}`,
  };

  return (
    <>
      <article>
        <Container className="pb-16 pt-8 md:pb-24 md:pt-10">
          <nav
            aria-label="Breadcrumb"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45"
          >
            <Link
              href="/teardowns"
              className="transition-colors hover:text-cobalt"
            >
              Teardowns
            </Link>
            <span className="mx-2 text-ink/25">/</span>
            <span className="text-ink/70">{teardown.product}</span>
          </nav>

          <header className="mt-8 grid gap-10 border-b border-ink/12 pb-10 md:mt-10 md:pb-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p className="mono-label text-cobalt">
                Teardown / {teardown.category}
              </p>
              <h1 className="reveal mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl text-ink">
                {teardown.product}
              </h1>
              <p className="mt-4 max-w-2xl font-display text-2xl font-semibold leading-tight tracking-tight text-ink/85 md:text-3xl">
                {teardown.title}
              </p>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70 md:text-xl">
                {teardown.dek}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
                <span>{formatDate(teardown.date)}</span>
                <span className="text-ink/25">/</span>
                <span>{teardown.readingTime}</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {teardown.tags.map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="relative rounded-2xl border border-ink/10 bg-surface shadow-sm p-5 md:p-7">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-lime via-lime/40 to-transparent"
                />
                <p className="mono-label flex items-center gap-2 text-lime">
                  <LiveDot /> The verdict
                </p>
                <p className="mt-4 font-display text-xl font-semibold leading-[1.35] tracking-tight text-ink md:text-2xl">
                  {teardown.verdict}
                </p>
                <div className="mt-6 border-t border-ink/10 pt-4">
                  <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-ink/45">
                    Illustrative concept interfaces in this teardown are design
                    proposals, not screenshots of the live apps.
                  </p>
                </div>
              </div>
            </aside>
          </header>

          {/* Snapshot + diagram */}
          <section className="py-12 md:py-16">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7">
                <TeardownDiagram
                  variant={teardown.diagram}
                  className="h-full min-h-[380px]"
                />
              </div>
              <div className="flex flex-col lg:col-span-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="mono-label text-cobalt">The snapshot</p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40">
                    {String(currentIndex + 1).padStart(2, "0")} /{" "}
                    {String(all.length).padStart(2, "0")}
                  </span>
                </div>
                <dl className="mt-4 grid flex-1 gap-3 sm:grid-cols-2">
                  {teardown.snapshot.map((row) => (
                    <div key={row.label} className="rounded-xl border border-ink/10 bg-surface p-4 shadow-sm md:p-5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/40">
                        {row.label}
                      </dt>
                      <dd className="mt-2 text-[15px] font-medium leading-snug text-ink/85">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          {/* Opportunities */}
          <section className="border-t border-ink/12 py-12 md:py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mono-label text-cobalt">Three opportunities</p>
                <h2 className="mt-3 font-display text-2xl font-semibold leading-tight sm:text-3xl text-ink">
                  Where the experience can win.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink/55">
                Ranked by user value and testability — each one names the signal
                I would watch before building more.
              </p>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {teardown.opportunities.map((opportunity) => (
                <div
                  key={opportunity.n}
                  className="card-lift flex flex-col rounded-2xl border border-ink/10 bg-surface shadow-sm p-5 md:p-6"
                >
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-cobalt">
                    <span>O.{opportunity.n}</span>
                    <span className="h-px w-6 bg-cobalt/40" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold leading-tight tracking-tight text-ink md:text-2xl">
                    {opportunity.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/70">
                    {opportunity.body}
                  </p>
                  <div className="mt-5 border-t border-ink/10 pt-3.5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/40">
                      Signal to watch
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-lime">
                      {opportunity.signal}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Proposal */}
          <section className="border-t border-ink/12 py-12 md:py-16">
            <div className="relative overflow-hidden rounded-2xl border border-ink/10 bg-surface shadow-sm p-6 md:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-cobalt/20 blur-[90px]"
              />
              <div className="relative grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="mono-label text-lime">The wedge I&apos;d ship</p>
                  <h2 className="mt-4 font-display text-2xl font-semibold leading-tight sm:text-3xl text-ink">
                    {teardown.proposal.title}
                  </h2>
                  <p className="mt-5 border-l-2 border-lime pl-4 text-lg leading-relaxed text-ink/75">
                    {teardown.proposal.promise}
                  </p>
                </div>
                <ol className="space-y-5 lg:col-span-7">
                  {teardown.proposal.steps.map((step, index) => (
                    <li
                      key={step.title}
                      className="flex gap-4 border-t border-ink/12 pt-5 first:border-t-0 first:pt-0"
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-[11px] font-medium tracking-[0.12em] text-cobalt">
                        {pad(index + 1)}
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* Metric + guardrails */}
          <section className="border-t border-ink/12 py-12 md:py-16">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-ink/10 bg-deep shadow-lg p-6 text-on-deep md:p-8 lg:col-span-5">
                <p className="mono-label text-lime">North-star metric</p>
                <div className="mt-5 font-display text-[clamp(2.6rem,5vw,4.2rem)] font-semibold leading-none tracking-tight text-lime">
                  <CountUp value={teardown.metrics.northStar.value} />
                </div>
                <p className="mt-3 text-lg font-medium text-on-deep">
                  {teardown.metrics.northStar.label}
                </p>
                {teardown.metrics.northStar.note ? (
                  <p className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-on-deep/50">
                    {teardown.metrics.northStar.note}
                  </p>
                ) : null}
                <div className="mt-6 flex items-start gap-3 border-t border-on-deep/12 pt-4">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                  <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-on-deep/55">
                    A north star only matters if you name what must not get
                    worse to move it.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-surface shadow-sm p-6 md:p-8 lg:col-span-7">
                <p className="mono-label text-cobalt">Guardrails</p>
                <h2 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-ink md:text-3xl">
                  What must never get worse.
                </h2>
                <ul className="mt-6 space-y-4">
                  {teardown.metrics.guardrails.map((guardrail) => (
                    <li
                      key={guardrail}
                      className="flex gap-3 border-b border-ink/10 pb-4 text-[15px] leading-relaxed text-ink/75 last:border-b-0 last:pb-0"
                    >
                      <Cross className="mt-1 h-3.5 w-3.5 shrink-0 text-cobalt" />
                      <span>{guardrail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Full analysis */}
          <section className="border-t border-ink/12 pt-12 md:pt-16">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-8">
                <div className="mdx">
                  <Mdx source={teardown.body} />
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="sticky top-24 space-y-4">
                  {teardown.headings.length ? (
                    <div className="rounded-2xl border border-ink/10 bg-surface shadow-sm">
                      <p className="border-b border-ink/10 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">
                        In this teardown
                      </p>
                      <nav aria-label="In this teardown" className="p-2">
                        {teardown.headings.map((heading) => (
                          <a
                            key={heading.id}
                            href={`#${heading.id}`}
                            className="block border-l-2 border-transparent px-3 py-2 text-sm leading-snug text-ink/65 transition-colors hover:border-cobalt hover:text-cobalt"
                          >
                            {heading.text}
                          </a>
                        ))}
                      </nav>
                    </div>
                  ) : null}

                  <div className="rounded-2xl border border-ink/10 bg-surface shadow-sm p-5">
                    <p className="mono-label text-cobalt">About this format</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink/65">
                      Teardowns are product judgment exercises based on public
                      product surfaces and publicly available information. The
                      proposals are my own and are not affiliated with the
                      companies named.
                    </p>
                    <Link
                      href="/teardowns"
                      className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
                    >
                      All teardowns <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </section>
        </Container>
      </article>

      {next && next.slug !== teardown.slug ? (
        <div className="border-t border-ink/12 bg-surface/40">
          <Container className="py-12 md:py-16">
            <Link href={`/teardowns/${next.slug}`} className="group block">
              <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50">
                <span>Next teardown</span>
                <span className="text-cobalt">
                  {pad(nextIndex)} / {pad(all.length)}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl text-ink transition-colors group-hover:text-cobalt">
                    {next.product}
                  </h2>
                  <p className="mt-2 font-display text-xl font-semibold tracking-tight text-ink/70">
                    {next.title}
                  </p>
                </div>
                <ArrowRight className="h-8 w-8 text-ink transition-transform duration-200 group-hover:translate-x-2 group-hover:text-cobalt" />
              </div>
            </Link>
          </Container>
        </div>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </>
  );
}
