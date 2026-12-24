import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrowserFrame } from "@/components/browser-frame";
import { CountUp } from "@/components/count-up";
import { EnterprisePanel } from "@/components/enterprise-panel";
import {
  ArrowDown,
  ArrowLeft,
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

  return (
    <>
      <article className="w-full">
        <Container className="pb-16 md:pb-24">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted"
          >
            <Link href="/work" className="transition-colors hover:text-ink">
              Work
            </Link>
            <span>/</span>
            <span className="text-ink/70">{work.title}</span>
          </nav>

          <header className="mt-8 text-center">
            <p className="text-sm font-medium text-cobalt">
              Case study · {work.kicker}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              {work.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {work.oneLiner}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {work.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>

            {work.links?.length ? (
              <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                {work.links.map((link) => (
                  <ButtonLink
                    key={link.label}
                    href={link.href}
                    variant={link.kind === "primary" ? "cobalt" : "outline"}
                    download={link.kind === "download"}
                  >
                    {link.label}
                    {link.kind === "download" ? (
                      <ArrowDown className="h-4 w-4" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4" />
                    )}
                  </ButtonLink>
                ))}
              </div>
            ) : null}
          </header>

          <dl className="mx-auto mt-10 max-w-xl overflow-hidden rounded-2xl border border-ink/10 bg-surface shadow-sm">
            <div className="flex items-center justify-between border-b border-ink/10 bg-surface-2 px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-muted">
              <span>Project spec</span>
              <span className="flex items-center gap-2 text-cobalt">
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
                className="grid grid-cols-[88px_1fr] gap-3 border-b border-ink/10 px-4 py-3.5 last:border-b-0"
              >
                <dt className="pt-0.5 text-xs font-medium uppercase tracking-wider text-muted">
                  {label}
                </dt>
                <dd className="text-sm font-medium leading-snug text-ink">
                  {value}
                </dd>
              </div>
            ))}
            {work.disclosure ? (
              <p className="border-t border-ink/10 px-4 py-3 text-xs leading-relaxed text-muted">
                {work.disclosure}
              </p>
            ) : null}
          </dl>

          <div className="mt-12">
            {isEnterprise ? (
              <EnterprisePanel />
            ) : (
              <BrowserFrame
                src={work.cover as string}
                alt={work.coverAlt ?? work.title}
                url={work.coverUrl ?? "live product"}
                priority
                sizes="(min-width: 768px) 700px, 100vw"
              />
            )}
          </div>

          {/* TL;DR + metrics */}
          <section
            id="tldr"
            className="scroll-mt-28 border-b border-ink/10 py-12 md:py-16"
          >
            <p className="mono-label text-center text-cobalt">TL;DR</p>
            <h2 className="mt-2 text-center text-3xl font-medium capitalize">
              The short version.
            </h2>
            <ol className="mx-auto mt-8 max-w-2xl space-y-5">
              {work.tldr.map((line, index) => (
                <li key={line} className="flex gap-4">
                  <span className="mt-1.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-2 text-xs font-semibold text-cobalt">
                    {pad(index + 1)}
                  </span>
                  <p className="text-[1.02rem] leading-[1.75] text-ink/80">
                    {line}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {work.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-ink/10 bg-surface p-5 text-center shadow-sm"
                >
                  <div className="text-3xl font-semibold leading-none tracking-tight text-ink">
                    <CountUp value={metric.value} />
                  </div>
                  <div className="mt-2.5 text-sm font-medium leading-snug text-ink/85">
                    {metric.label}
                  </div>
                  {metric.note ? (
                    <div className="mt-1 text-xs leading-snug text-muted">
                      {metric.note}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          {/* Body */}
          <div className="pt-12 md:pt-16">
            <div className="min-w-0">
              {work.decisions?.length ? (
                <section id="decisions" className="scroll-mt-28">
                  <h2 className="text-center text-3xl font-medium capitalize">
                    Decisions &amp; trade-offs
                  </h2>
                  <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-muted">
                    The calls that shaped the product — what else was on the
                    table, what I chose, and why.
                  </p>

                  <div className="mt-8 space-y-5">
                    {work.decisions.map((decision) => (
                      <div
                        key={decision.n}
                        className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm md:p-7"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="shrink-0 text-xs font-semibold tracking-wider text-cobalt">
                            D{decision.n}
                          </span>
                          <h3 className="text-xl font-semibold leading-tight text-ink">
                            {decision.title}
                          </h3>
                        </div>

                        <div className="mt-5 space-y-2.5">
                          {decision.options.map((option) => {
                            const chosen = option.label === decision.chosen;
                            return (
                              <div
                                key={option.label}
                                className={`flex gap-3 rounded-xl p-3.5 md:p-4 ${
                                  chosen
                                    ? "border border-cobalt/40 bg-cobalt/10"
                                    : "border border-ink/10 text-ink/60"
                                }`}
                              >
                                <span
                                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                                    chosen
                                      ? "bg-cobalt text-white"
                                      : "border border-ink/25"
                                  }`}
                                  aria-hidden="true"
                                >
                                  {chosen ? <Check className="h-3 w-3" /> : null}
                                </span>
                                <div className="min-w-0">
                                  <p
                                    className={`text-[15px] font-medium leading-snug ${
                                      chosen ? "text-ink" : "text-ink/75"
                                    }`}
                                  >
                                    {option.label}
                                  </p>
                                  {option.note ? (
                                    <p
                                      className={`mt-1 text-sm leading-relaxed ${
                                        chosen ? "text-ink/65" : "text-muted"
                                      }`}
                                    >
                                      {option.note}
                                    </p>
                                  ) : null}
                                </div>
                                {chosen ? (
                                  <span className="ml-auto hidden shrink-0 self-start rounded-full bg-cobalt px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider text-white sm:block">
                                    Chosen
                                  </span>
                                ) : null}
                              </div>
                            );
                          })}
                        </div>

                        <div className="mt-5 border-t border-ink/10 pt-4">
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                            Why
                          </p>
                          <p className="mt-2 leading-8 text-ink/80">
                            {decision.why}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {work.nonGoals?.length ? (
                    <div className="mt-8 rounded-2xl bg-deep p-5 text-on-deep md:p-7">
                      <p className="text-xs font-semibold uppercase tracking-wider text-on-deep/60">
                        Explicit non-goals
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-on-deep">
                        What was deliberately left out.
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {work.nonGoals.map((goal) => (
                          <li
                            key={goal}
                            className="flex gap-3 text-[15px] leading-relaxed text-on-deep/80"
                          >
                            <Cross className="mt-1 h-4 w-4 shrink-0 text-on-deep/50" />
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
                    ? "mdx mt-12 border-t border-ink/10 pt-10"
                    : "mdx"
                }
              >
                <Mdx source={work.body} />
              </div>

              {work.artifacts?.length ? (
                <section
                  id="artifacts"
                  className="mt-12 scroll-mt-28 border-t border-ink/10 pt-10"
                >
                  <p className="mono-label text-center text-cobalt">Artifacts</p>
                  <h2 className="mt-2 text-center text-3xl font-medium capitalize">
                    Receipts from the build.
                  </h2>
                  <div className="mt-8 space-y-8">
                    {work.artifacts.map((artifact) => (
                      <figure key={artifact.src}>
                        <BrowserFrame
                          src={artifact.src}
                          alt={artifact.alt}
                          url={artifact.url ?? "artifact"}
                          sizes="(min-width: 768px) 700px, 100vw"
                        />
                        {artifact.caption ? (
                          <figcaption className="mt-3 text-center text-xs leading-relaxed text-muted">
                            {artifact.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ))}
                  </div>
                </section>
              ) : null}

              <div className="mt-12 rounded-2xl border border-ink/10 bg-surface p-5 text-center shadow-sm md:p-6">
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                  <Link
                    href="/teardowns"
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink underline underline-offset-4 hover:text-cobalt"
                  >
                    Read a product teardown
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink underline underline-offset-4 hover:text-cobalt"
                  >
                    All case studies <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </article>

      {next && next.slug !== work.slug ? (
        <section className="mb-24 w-full max-w-[45rem] text-center">
          <Link href={`/work/${next.slug}`} className="group block">
            <p className="text-xs uppercase tracking-wider text-muted">
              Next case study · {pad(nextIndex)} / {pad(all.length)}
            </p>
            <div className="mt-2 flex items-center justify-center gap-3">
              <h2 className="text-3xl font-medium capitalize text-ink transition-colors group-hover:text-cobalt sm:text-4xl">
                {next.title}
              </h2>
              <ArrowRight className="h-6 w-6 text-ink transition-transform group-hover:translate-x-1 group-hover:text-cobalt" />
            </div>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted">
              {next.oneLiner}
            </p>
          </Link>
        </section>
      ) : null}
    </>
  );
}
