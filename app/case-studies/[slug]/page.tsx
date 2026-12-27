import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompanyLogo } from "@/components/company-logo";
import { ContactNote } from "@/components/case-studies/contact-note";
import { GrowwCaseStudy } from "@/components/case-studies/groww-case-study";
import { MeeshoCaseStudy } from "@/components/case-studies/meesho-case-study";
import { UrbanCompanyCaseStudy } from "@/components/case-studies/urban-company-case-study";
import { ZeptoCaseStudy } from "@/components/case-studies/zepto-case-study";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { RevealText } from "@/components/reveal-text";
import { Chip, Container } from "@/components/ui";
import {
  getAllCaseStudies,
  getCaseStudy,
  pad,
} from "@/lib/content";
import { getCompanyLogo } from "@/lib/logos";
import { Mdx } from "@/lib/mdx";
import { site } from "@/lib/site";

const NEXT_STUDY_SUMMARIES: Record<string, string> = {
  groww: "Closing the two-ended AUM leak",
  meesho: "Fixing the 3-way return trust loop",
  "urban-company": "Fixing the on-site upsell trust gap",
  zepto: "Post-order trust, retention & AI support",
};

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const isGroww = study.slug === "groww";
  const isMeesho = study.slug === "meesho";
  const isUrbanCompany = study.slug === "urban-company";
  const isZepto = study.slug === "zepto";
  const title = isGroww
    ? "Closing Groww’s Two-Ended AUM Leak — case study"
    : isMeesho
      ? "Fixing Meesho’s Return Trust Loop — case study"
      : isUrbanCompany
        ? "Fixing Urban Company’s On-Site Upsell Trust Gap — case study"
        : isZepto
          ? "Fixing Zepto’s Post-Order Trust & Retention Leak — case study"
          : `${study.title} — case study`;
  const description = isGroww
    ? "Stopping the First-2-Quarters SIP cliff at the bottom and countering Zerodha’s Kite MCP + CLI graduation pull at the top."
    : isMeesho
      ? "Upstream mismatch prevention + low-cost async AI verification across Buyers, Valmo, and Sellers."
      : isUrbanCompany
        ? "Verified diagnostic proof, a 48-hour quote pause, and fair partner incentives — stopping living-room upsell pressure in appliance repair."
        : isZepto
          ? "LTV-tiered trust policies, redesigned spoilage flows, and smarter Zap AI guardrails — protecting ₹5,000/month loyalists from churning over ₹145 disputes."
          : study.dek;

  return {
    title,
    description,
    openGraph: {
      type: "article",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const logo = getCompanyLogo(study.slug, study.title);
  const all = getAllCaseStudies();
  const currentIndex = all.findIndex((item) => item.slug === study.slug);
  const next = all[(currentIndex + 1) % all.length];
  const nextIndex = ((currentIndex + 1) % all.length) + 1;

  return (
    <>
      <article className="w-full">
        <Container className="pb-16 md:pb-24">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted"
          >
            <Link
              href="/case-studies"
              className="transition-colors hover:text-ink"
            >
              Case studies
            </Link>
            <span>/</span>
            <span className="text-ink/70">{study.title}</span>
          </nav>

          {study.slug === "groww" ? (
            <GrowwCaseStudy study={study} logo={logo} />
          ) : study.slug === "meesho" ? (
            <MeeshoCaseStudy study={study} logo={logo} />
          ) : study.slug === "urban-company" ? (
            <UrbanCompanyCaseStudy study={study} logo={logo} />
          ) : study.slug === "zepto" ? (
            <ZeptoCaseStudy study={study} logo={logo} />
          ) : (
            <>
              <header className="mt-8 text-center">
                <div className="flex justify-center">
                  <CompanyLogo {...logo} size="lg" />
                </div>
                <p className="mt-4 text-sm font-medium text-cobalt">
                  Case study · {study.category}
                </p>
                <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
                  <RevealText text={study.title} immediate />
                </h1>
                <p className="mx-auto mt-3 max-w-2xl text-lg font-medium leading-snug text-ink/85">
                  {study.focus}
                </p>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted">
                  {study.dek}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {study.tags.map((tag) => (
                    <Chip key={tag}>{tag}</Chip>
                  ))}
                </div>
              </header>

              <div className="mx-auto mt-12 max-w-[46rem]">
                <Mdx source={study.body} />
              </div>
            </>
          )}

          <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl border border-ink/10 bg-surface p-5 text-center shadow-sm md:p-6">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink underline underline-offset-4 hover:text-cobalt"
              >
                All case studies
              </Link>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink underline underline-offset-4 hover:text-cobalt"
              >
                See my projects <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <ContactNote email={site.email} linkedin={site.linkedin} />
          </div>
        </Container>
      </article>

      {next && next.slug !== study.slug ? (
        <section className="mb-24 w-full max-w-[45rem] text-center">
          <Link href={`/case-studies/${next.slug}`} className="group block">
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
              {NEXT_STUDY_SUMMARIES[next.slug] ?? next.focus}
            </p>
          </Link>
        </section>
      ) : null}
    </>
  );
}
