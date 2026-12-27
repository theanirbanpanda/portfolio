import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { RevealText } from "@/components/reveal-text";
import { ButtonLink, Container } from "@/components/ui";
import {
  formatDate,
  getAllThinking,
  getThinking,
  pad,
} from "@/lib/content";
import { Mdx } from "@/lib/mdx";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllThinking().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getThinking(slug);
  if (!post) return {};

  const title = post.title;
  return {
    title,
    description: post.dek,
    openGraph: {
      type: "article",
      title,
      description: post.dek,
      publishedTime: post.date,
      authors: ["Anirban Panda"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.dek,
    },
  };
}

export default async function ThinkingPage({ params }: Params) {
  const { slug } = await params;
  const post = getThinking(slug);
  if (!post) notFound();

  const all = getAllThinking();
  const currentIndex = all.findIndex((item) => item.slug === post.slug);
  const next = all[(currentIndex + 1) % all.length];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.dek,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: "Anirban Panda",
      url: site.url,
    },
    publisher: {
      "@type": "Person",
      name: "Anirban Panda",
    },
    mainEntityOfPage: `${site.url.replace(/\/$/, "")}/thinking/${post.slug}`,
  };

  return (
    <>
      <article>
        <Container className="pb-16 pt-8 md:pb-24 md:pt-10">
          <nav
            aria-label="Breadcrumb"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45"
          >
            <Link href="/thinking" className="transition-colors hover:text-cobalt">
              Thinking
            </Link>
            <span className="mx-2 text-ink/25">/</span>
            <span className="text-ink/70">{post.type}</span>
          </nav>

          <header className="mt-8 border-b border-ink/12 pb-10 md:mt-12 md:pb-12">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="font-medium text-cobalt">{post.type}</span>
              <span className="text-ink/30">/</span>
              <span className="text-ink/50">{formatDate(post.date)}</span>
              <span className="text-ink/30">/</span>
              <span className="text-ink/50">{post.readingTime}</span>
            </div>
            <h1 className="mt-6 max-w-5xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl text-ink">
              <RevealText text={post.title} immediate />
            </h1>
            <p
              className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-ink/70 md:text-xl"
              style={{ "--d": "160ms" } as CSSProperties}
            >
              {post.dek}
            </p>
            {post.tags?.length ? (
              <div
                className="reveal mt-6 flex flex-wrap gap-1.5"
                style={{ "--d": "240ms" } as CSSProperties}
              >
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-black/70 px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </header>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <div className="mdx">
                <Mdx source={post.body} />
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-4">
                {post.headings.length ? (
                  <div className="rounded-2xl border border-ink/10 bg-surface shadow-sm">
                    <p className="border-b border-ink/10 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">
                      In this note
                    </p>
                    <nav aria-label="In this note" className="p-2">
                      {post.headings.map((heading) => (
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
                  <p className="mono-label text-cobalt">Written by</p>
                  <p className="mt-3 font-display text-xl font-bold tracking-tight text-ink">
                    Anirban Panda
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/65">
                    Product Owner &amp; AI builder, CS background. I work in the
                    problem and ship the solution.
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <ButtonLink href="/case-studies" variant="cobalt">
                      See the case studies <ArrowRight className="h-3.5 w-3.5" />
                    </ButtonLink>
                    <ButtonLink href="/#projects" variant="outline">
                      See my projects <ArrowUpRight className="h-3.5 w-3.5" />
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </article>

      {next && next.slug !== post.slug ? (
        <div className="border-t border-ink/12 bg-surface/40">
          <Container className="py-12 md:py-16">
            <Link href={`/thinking/${next.slug}`} className="group block">
              <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50">
                <span>Next note</span>
                <span className="text-cobalt">
                  {pad(currentIndex + 2)} / {pad(all.length)}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
                <h2 className="max-w-4xl font-display text-2xl font-semibold leading-tight sm:text-3xl text-ink transition-colors group-hover:text-cobalt">
                  {next.title}
                </h2>
                <ArrowRight className="h-7 w-7 text-ink transition-transform duration-200 group-hover:translate-x-2 group-hover:text-cobalt" />
              </div>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink/65">
                {next.dek}
              </p>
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
