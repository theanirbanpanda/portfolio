import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "@/components/icons";
import { RevealText } from "@/components/reveal-text";
import { TextLink } from "@/components/ui";
import { formatDate, getAllThinking } from "@/lib/content";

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
      <section className="mb-12 max-w-[45rem] text-center">
        <h1 className="text-3xl font-medium capitalize sm:text-4xl">
          <RevealText text="Thinking" immediate />
        </h1>
        <p
          className="reveal mx-auto mt-4 max-w-2xl leading-7 text-muted"
          style={{ "--d": "140ms" } as CSSProperties}
        >
          Short essays on the problems behind the case studies — how to make AI
          features trustworthy, how to design for the moment the network
          disappears, and why an operations backlog is a product in disguise.
        </p>
      </section>

      <section className="mb-24 w-full max-w-[48rem]">
        {featured ? (
          <Link
            href={`/thinking/${featured.slug}`}
            data-reveal="block"
            className="card-lift group block rounded-2xl border border-black/10 bg-surface p-6 shadow-lg transition-colors hover:bg-surface-2 md:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs uppercase tracking-wider text-muted">
              <span className="font-medium text-cobalt">
                Latest · {featured.type}
              </span>
              <span>
                {formatDate(featured.date)} · {featured.readingTime}
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-semibold leading-tight text-ink transition-colors group-hover:text-cobalt sm:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">
              {featured.dek}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
              <div className="flex flex-wrap gap-2">
                {featured.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-black/70 px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4">
                Read the note <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ) : null}

        {rest.length ? (
          <div className="mt-6 space-y-3">
            {rest.map((post, index) => (
              <Link
                key={post.slug}
                href={`/thinking/${post.slug}`}
                data-reveal="block"
                style={
                  { "--reveal-delay": `${(index + 1) * 70}ms` } as CSSProperties
                }
                className="group block rounded-xl border border-ink/10 bg-surface p-5 shadow-sm transition-colors hover:bg-surface-2"
              >
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-wider text-muted">
                  <span className="font-medium text-cobalt">{post.type}</span>
                  <span>·</span>
                  <span>{formatDate(post.date)}</span>
                  <span>·</span>
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="mt-2 text-xl font-semibold text-ink transition-colors group-hover:text-cobalt sm:text-2xl">
                  {post.title}
                </h2>
                <p className="mt-1.5 max-w-2xl leading-relaxed text-muted">
                  {post.dek}
                </p>
              </Link>
            ))}
          </div>
        ) : null}

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-center"
          data-reveal="block"
        >
          <TextLink href="/case-studies">
            Case studies <ArrowUpRight className="h-3.5 w-3.5" />
          </TextLink>
          <TextLink href="/#projects">
            Projects <ArrowUpRight className="h-3.5 w-3.5" />
          </TextLink>
        </div>
      </section>
    </>
  );
}
