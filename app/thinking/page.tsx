import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { Container, LiveDot, TextLink } from "@/components/ui";
import { formatDate, getAllThinking, pad } from "@/lib/content";

export const metadata: Metadata = {
  title: "Thinking",
  description:
    "Essays and notes by Anirban Panda on shipping AI products that hold up: evals, guardrails, offline-first safety design and treating operations as a product.",
};

export default function ThinkingIndexPage() {
  const posts = getAllThinking();
  const [featured, ...rest] = posts;

  return (
    <>
      <section className="hero-grid relative overflow-hidden border-b border-ink/12">
        <div
          aria-hidden="true"
          className="glow-orb pointer-events-none absolute -right-40 -top-48 h-[500px] w-[500px] opacity-55"
        />
        <Container className="relative pb-12 pt-12 md:pb-16 md:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
            <span>↳ Thinking</span>
            <span className="flex items-center gap-2 text-cobalt">
              <LiveDot /> {String(posts.length).padStart(2, "0")} notes · Field
              notes from shipped work
            </span>
          </div>
          <h1 className="reveal mt-7 max-w-5xl font-display text-[clamp(2.7rem,6.4vw,5.8rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink">
            Notes from the work.
          </h1>
          <p className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
            Short essays on the problems behind the case studies — how to make
            AI features trustworthy, how to design for the moment the network
            disappears, and why an operations backlog is a product in disguise.
          </p>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        {featured ? (
          <Link
            href={`/thinking/${featured.slug}`}
            className="card-lift group relative block overflow-hidden border border-ink/12 bg-surface/60 p-6 hover:bg-surface md:p-10"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cobalt to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em]">
              <span className="font-medium text-cobalt">
                Latest · {featured.type}
              </span>
              <span className="text-ink/50">
                {formatDate(featured.date)} · {featured.readingTime}
              </span>
            </div>
            <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.1rem,4.8vw,3.9rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-ink transition-colors group-hover:text-cobalt">
              {featured.title}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
              {featured.dek}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {featured.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="border border-ink/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/55"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-ink transition-colors group-hover:text-cobalt">
                Read the note <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ) : null}

        {rest.length ? (
          <div className="mt-10 border-t border-ink/15">
            {rest.map((post, index) => (
              <Link
                key={post.slug}
                href={`/thinking/${post.slug}`}
                className="group grid gap-3 border-b border-ink/12 py-7 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] md:col-span-3">
                  <span className="text-ink/35">{pad(index + 2)}</span>
                  <span className="font-medium text-cobalt">{post.type}</span>
                  <span className="text-ink/30">/</span>
                  <span className="text-ink/50">{formatDate(post.date)}</span>
                </div>
                <div className="md:col-span-8">
                  <h2 className="font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-ink transition-colors group-hover:text-cobalt md:text-[1.9rem]">
                    {post.title}
                  </h2>
                  <p className="mt-2 max-w-2xl leading-relaxed text-ink/65">
                    {post.dek}
                  </p>
                </div>
                <div className="flex items-center gap-3 md:col-span-1 md:justify-end">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/45">
                    {post.readingTime}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt" />
                </div>
              </Link>
            ))}
          </div>
        ) : null}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl leading-relaxed text-ink/65">
            Every note comes out of something I built and shipped. The work
            behind them is documented in the case studies — and the product
            judgment is on show in the teardowns.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <TextLink href="/work">
              Case studies <ArrowUpRight className="h-3.5 w-3.5" />
            </TextLink>
            <TextLink href="/teardowns">
              Teardowns <ArrowUpRight className="h-3.5 w-3.5" />
            </TextLink>
          </div>
        </div>
      </Container>
    </>
  );
}
