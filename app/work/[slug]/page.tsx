import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrowserFrame } from "@/components/browser-frame";
import { CountUp } from "@/components/count-up";
import { EnterprisePanel } from "@/components/enterprise-panel";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Cross,
} from "@/components/icons";
import { ButtonLink, Chip, Container, LiveDot } from "@/components/ui";
import { getAllWork, getWork, pad } from "@/lib/content";
import { Mdx } from "@/lib/mdx";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllWork().map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};

  const title = `${work.title} — case study`;
  return {
    title,
    description: work.summary,
    openGraph: {
      type: "article",
      title,
      description: work.summary,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: work.summary,
    },
  };
}

export default async function WorkCasePage({ params }: Params) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const all = getAllWork();
  const currentIndex = all.findIndex((item) => item.slug === work.slug);
  const next = all[(currentIndex + 1) % all.length];
  const nextIndex = ((currentIndex + 1) % all.length) + 1;
  const isEnterprise = work.coverKind === "enterprise" || !work.cover;

  const toc = [
    { id: "tldr", text: "TL;DR" },
    ...(work.decisions?.length
      ? [{ id: "decisions", text: "Decisions & trade-offs" }]
      : []),
    ...work.headings,
    ...(work.artifacts?.length ? [{ id: "artifacts", text: "Artifacts" }] : []),
  ];

  return (
    <>
      <article>
        <Container className="pb-16 pt-8 md:pb-24 md:pt-10">
          <nav
            aria-label="Breadcrumb"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45"
          >
            <Link href="/work" className="transition-colors hover:text-cobalt">
              Work
            </Link>
            <span className="mx-2 text-ink/25">/</span>
            <span className="text-ink/70">{work.title}</span>
          </nav>

          <header className="mt-8 grid gap-10 border-b border-ink/12 pb-10 md:mt-10 md:pb-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <p className="mono-label text-cobalt">
                Case study / {work.kicker}
              </p>
              <h1 className="reveal mt-5 font-display text-[clamp(3rem,7.6vw,6.9rem)] font-extrabold leading-[0.9] tracking-[-0.05em] text-ink">
                {work.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75 md:text-xl">
                {work.oneLiner}
              </p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {work.tags.map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </div>

              {work.links?.length ? (
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {work.links.map((link) => {
                    const variant: "cobalt" | "outline" =
                      link.kind === "primary" ? "cobalt" : "outline";
                    return (
                      <ButtonLink
                        key={link.label}
                        href={link.href}
                        variant={variant}
                        download={link.kind === "download"}
                      >
                        {link.label}
                        {link.kind === "download" ? (
                          <ArrowDown className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        )}
                      </ButtonLink>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <aside className="lg:col-span-4">
              <dl className="border border-ink/15 bg-surface/70">
                <div className="flex items-center justify-between border-b border-ink/12 bg-surface-2 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
                  <span>Project spec</span>
                  <span className="flex items-center gap-2 text-lime">
                    <LiveDot /> {work.status}
                  </span>
                </div>
                {(
                  [
                    ["Role", work.role],
                    ["Timeline", work.timeline],
                    ["Team", work.team],
                    ["Domain", work.domain],
                  ] as const
                ).map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[76px_1fr] gap-3 border-b border-ink/10 px-4 py-3.5"
                  >
                    <dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
                      {label}
                    </dt>
                    <dd className="text-sm font-medium leading-snug text-ink">
                      {value}
                    </dd>
                  </div>
                ))}
                {work.disclosure ? (
                  <p className="px-4 py-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-ink/45">
                    {work.disclosure}
                  </p>
                ) : null}
              </dl>
            </aside>
          </header>

          <div className="mt-10 md:mt-14">
            {isEnterprise ? (
              <EnterprisePanel />
            ) : (
              <BrowserFrame
                src={work.cover as string}
                alt={work.coverAlt ?? work.title}
                url={work.coverUrl ?? "live product"}
                priority
                sizes="(min-width: 1320px) 1240px, 100vw"
              />
            )}
          </div>

          {/* TL;DR + metrics */}
          <section
            id="tldr"
            className="scroll-mt-28 border-b border-ink/12 py-12 md:py-16"
          >
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="mono-label text-cobalt">TL;DR</p>
                <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.8rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
                  The short version.
                </h2>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink/55">
                  In a hurry? These three points are the whole case study — the
                  evidence sits below.
                </p>
              </div>
              <ol className="space-y-5 lg:col-span-8">
                {work.tldr.map((line, index) => (
                  <li key={line} className="flex gap-5">
                    <span className="mt-1 shrink-0 font-mono text-[11px] font-medium tracking-[0.12em] text-cobalt">
                      {pad(index + 1)}
                    </span>
                    <p className="text-[1.0625rem] leading-[1.7] text-ink/80 md:text-[1.1rem]">
                      {line}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-12 grid gap-px border border-ink/12 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
              {work.metrics.map((metric) => (
                <div key={metric.label} className="bg-surface p-5 md:p-6">
                  <div className="font-display text-4xl font-extrabold leading-none tracking-[-0.035em] text-lime md:text-5xl">
                    <CountUp value={metric.value} />
                  </div>
                  <div className="mt-3 font-medium leading-snug text-ink">
                    {metric.label}
                  </div>
                  {metric.note ? (
                    <div className="mt-1.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-ink/50">
                      {metric.note}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          {/* Body */}
          <div className="grid gap-10 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-10">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-24">
                <p className="mono-label text-ink/45">On this page</p>
                <nav
                  className="mt-4 border-l border-ink/15"
                  aria-label="On this page"
                >
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block border-l-2 border-transparent py-1.5 pl-4 text-sm leading-snug text-ink/60 transition-colors hover:border-cobalt hover:text-cobalt"
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>

                {work.links?.length ? (
                  <div className="mt-8 border-t border-ink/15 pt-4">
                    <p className="mono-label text-ink/45">Artifacts</p>
                    <ul className="mt-3 space-y-2">
                      {work.links.map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            target={
                              link.href.startsWith("http") ? "_blank" : undefined
                            }
                            rel={
                              link.href.startsWith("http")
                                ? "noreferrer noopener"
                                : undefined
                            }
                            className="inline-flex items-center gap-2 text-sm text-ink/70 transition-colors hover:text-cobalt"
                          >
                            {link.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </aside>

            <div className="min-w-0 lg:col-span-8 lg:col-start-5">
              {work.decisions?.length ? (
                <section id="decisions" className="scroll-mt-28">
                  <h2 className="font-display text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
                    Decisions &amp; trade-offs
                  </h2>
                  <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-ink/70">
                    The calls that shaped the product — what else was on the
                    table, what I chose, and why.
                  </p>

                  <div className="mt-8 space-y-7">
                    {work.decisions.map((decision) => (
                      <div
                        key={decision.n}
                        className="border border-ink/12 bg-surface/50 p-5 md:p-7"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="shrink-0 font-mono text-[11px] font-medium tracking-[0.12em] text-cobalt">
                            D{decision.n}
                          </span>
                          <h3 className="font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink md:text-2xl">
                            {decision.title}
                          </h3>
                        </div>

                        <div className="mt-5 space-y-2.5">
                          {decision.options.map((option) => {
                            const chosen = option.label === decision.chosen;
                            return (
                              <div
                                key={option.label}
                                className={`flex gap-3 p-3.5 md:p-4 ${
                                  chosen
                                    ? "border border-cobalt bg-cobalt text-white"
                                    : "border border-ink/12 text-ink/60"
                                }`}
                              >
                                <span
                                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center ${
                                    chosen
                                      ? "bg-lime text-ink"
                                      : "border border-ink/25"
                                  }`}
                                  aria-hidden="true"
                                >
                                  {chosen ? <Check className="h-3 w-3" /> : null}
                                </span>
                                <div className="min-w-0">
                                  <p
                                    className={`text-[15px] font-medium leading-snug ${
                                      chosen ? "text-white" : "text-ink/75"
                                    }`}
                                  >
                                    {option.label}
                                  </p>
                                  {option.note ? (
                                    <p
                                      className={`mt-1 text-sm leading-relaxed ${
                                        chosen
                                          ? "text-white/75"
                                          : "text-ink/50"
                                      }`}
                                    >
                                      {option.note}
                                    </p>
                                  ) : null}
                                </div>
                                {chosen ? (
                                  <span className="ml-auto hidden shrink-0 self-start font-mono text-[9px] uppercase tracking-[0.14em] text-lime sm:block">
                                    Chosen
                                  </span>
                                ) : null}
                              </div>
                            );
                          })}
                        </div>

                        <div className="mt-5 border-t border-ink/12 pt-4">
                          <p className="mono-label text-ink/45">Why</p>
                          <p className="mt-2 text-[1.0625rem] leading-[1.7] text-ink/80">
                            {decision.why}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {work.nonGoals?.length ? (
                    <div className="mt-10 border border-ink/12 bg-deep p-5 text-on-deep md:p-7">
                      <p className="mono-label text-lime">Explicit non-goals</p>
                      <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-on-deep md:text-2xl">
                        What was deliberately left out.
                      </h3>
                      <ul className="mt-5 space-y-3">
                        {work.nonGoals.map((goal) => (
                          <li
                            key={goal}
                            className="flex gap-3 text-[15px] leading-relaxed text-on-deep/75"
                          >
                            <Cross className="mt-1 h-3.5 w-3.5 shrink-0 text-lime" />
                            <span>{goal}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </section>
              ) : null}

              <div
                className={
                  work.decisions?.length
                    ? "mdx mt-14 border-t border-ink/12 md:mt-16"
                    : "mdx"
                }
              >
                <Mdx source={work.body} />
              </div>

              {work.artifacts?.length ? (
                <section
                  id="artifacts"
                  className="mt-14 scroll-mt-28 border-t border-ink/12 pt-8 md:mt-16"
                >
                  <p className="mono-label text-cobalt">Artifacts</p>
                  <h2 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
                    Receipts from the build.
                  </h2>
                  <div className="mt-8 space-y-10">
                    {work.artifacts.map((artifact) => (
                      <figure key={artifact.src}>
                        <BrowserFrame
                          src={artifact.src}
                          alt={artifact.alt}
                          url={artifact.url ?? "artifact"}
                          sizes="(min-width: 1024px) 760px, 100vw"
                        />
                        {artifact.caption ? (
                          <figcaption className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-ink/50">
                            {artifact.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ))}
                  </div>
                </section>
              ) : null}

              <div className="mt-14 border border-ink/12 bg-surface/50 p-5 md:p-6">
                <p className="mono-label text-cobalt">Keep going</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href="/teardowns"
                    className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
                  >
                    Read a product teardown{" "}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
                  >
                    All case studies <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </article>

      {next && next.slug !== work.slug ? (
        <div className="border-t border-ink/12 bg-surface/40">
          <Container className="py-12 md:py-16">
            <Link href={`/work/${next.slug}`} className="group block">
              <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50">
                <span>Next case study</span>
                <span className="text-cobalt">
                  {pad(nextIndex)} / {pad(all.length)}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
                <h2 className="font-display text-[clamp(2.4rem,5.5vw,4.8rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink transition-colors group-hover:text-cobalt">
                  {next.title}
                </h2>
                <ArrowRight className="h-8 w-8 text-ink transition-transform duration-200 group-hover:translate-x-2 group-hover:text-cobalt" />
              </div>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink/65">
                {next.oneLiner}
              </p>
            </Link>
          </Container>
        </div>
      ) : null}
    </>
  );
}
