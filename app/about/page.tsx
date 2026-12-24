import type { Metadata } from "next";
import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { CopyEmail } from "@/components/copy-email";
import { ArrowDown, ArrowUpRight, Check } from "@/components/icons";
import { ButtonLink, LiveDot } from "@/components/ui";
import {
  certifications,
  education,
  principles,
  site,
  toolkit,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Anirban Panda is a product manager with a computer science background — three years owning enterprise workflow automation and four 0→1 products: NiveshLens, Margsutra, SubSplit and JobLoop. Résumé, experience, toolkit and education.",
};

const experience = [
  {
    period: "Jan 2024 – Present",
    role: "Platform Administrator — GRC Workflow Automation (Product Owner)",
    org: "Cognizant",
    location: "India",
    summary:
      "Own the product lifecycle for access-control and master-data automation at a Fortune 50 CPG enterprise — discovery, BRDs, backlog sequencing, UAT and rollout across 100+ systems.",
    points: [
      "Cut manual effort by 80% across 300+ monthly access tickets through prioritised workflow automation.",
      "Scoped and rolled out GenAI agents supporting 40+ engineers; turnaround fell from 5 days to 8 hours.",
      "Reduced manual errors by up to 60% with standardised, automated paths and structured discovery.",
      "Ran day-to-day cross-functional execution between client stakeholders, process owners and engineering; presented delivery to leadership.",
    ],
    tags: ["Enterprise IT", "GRC", "GenAI agents", "Process design"],
  },
  {
    period: "2026",
    role: "Product Lead — NiveshLens",
    org: "0 → 1 · Live product",
    location: "Remote",
    summary:
      "An AI portfolio-risk checkup and citation-backed earnings radar for Indian retail investors — no stock tips, no unverifiable numbers.",
    points: [
      "Ran 50+ discovery and validation conversations; wrote the PRD and scoped the MVP.",
      "Designed a deterministic risk and tax engine that no language model touches.",
      "Built a 50-case eval gate plus 30-probe red team, published as a public report: 49/50 passed, 0% citation drift.",
      "Shipped a read-only MCP server that turns NiveshLens into a research layer for external agents.",
    ],
    tags: ["AI Product", "Fintech", "Evals", "MCP"],
  },
  {
    period: "2026",
    role: "Product Lead — Margsutra",
    org: "0 → 1 · Live demo",
    location: "Remote",
    summary:
      "A safety-first expedition management platform for guided treks, designed around the moment cellular coverage disappears.",
    points: [
      "Interviewed 15+ trekkers, expedition leads and organisers; combined findings with first-hand high-altitude experience.",
      "Framed the product around four roles — trekkers, organisers, guides and SAR — sharing one live operational picture.",
      "Designed live radar tracking, 2.5 km safe-radius geofencing, hardware-informed weather and an offline SOS outbox.",
      "Shipped the full journey from discovery and booking to live tracking, with ESP32 + LoRa relay designed for zero-signal zones.",
    ],
    tags: ["0 → 1", "Safety", "Offline-first", "Hardware"],
  },
  {
    period: "2026",
    role: "Product Lead — SubSplit",
    org: "0 → 1 · Live product",
    location: "Remote",
    summary:
      "A trust-first subscription-sharing marketplace for India — verified hosts, escrow-protected payments and a dispute flow built for the moment trust breaks.",
    points: [
      "Framed the product around the three places informal subscription sharing fails: proof of ownership, payment safety and recourse.",
      "Designed the trust model — KYC-verified hosts, a wallet ledger with explicit money states, AI-assisted proof-of-ownership checks and admin-moderated disputes.",
      "Built the Spring Boot backend (92 endpoints across 17 controller modules, 26 entities) and React/Vite frontend covering marketplace, join requests, memberships, wallets, messaging, reviews, host centre and admin moderation.",
      "Shipped live as an MVP with a clear next metrics set: verified-to-live time, join completion, dispute rate and renewal share.",
    ],
    tags: ["Marketplace", "Fintech", "Trust", "Spring Boot"],
  },
  {
    period: "2026",
    role: "Product Lead — JobLoop",
    org: "0 → 1 · Shipped, runs locally",
    location: "Remote",
    summary:
      "A local-first daily job-search agent for India that finds roles, scores fit with reasons and gaps, prepares applications and keeps a review ledger on your own computer.",
    points: [
      "Framed high-volume job search as an operations problem: scattered roles, manual matching and no memory of what was sent.",
      "Designed a review-first ledger — nothing sends without approval, auto-apply is opt-in and capped, CAPTCHAs and unknown questions pause for review, and a double-submit guard prevents duplicate sends.",
      "Built the daily agent: India-eligible sourcing across 4 boards plus Greenhouse, Lever and Ashby, 0–100 scoring with reasons and gaps, Playwright form filling, local SQLite and 20 passing unit tests.",
      "Kept resumes, answers and screenshots on-device; optional AI adds a second opinion but is never required for matching or form filling.",
    ],
    tags: ["AI Agents", "Automation", "Local-first", "Playwright"],
  },
];

const howIWork = [
  {
    n: "01",
    title: "Start with the risk, not the feature",
    body: "What must never go wrong? The answer sets the architecture before the roadmap — deterministic maths for money, an offline outbox for safety, a human approval for governance, escrow for a marketplace.",
  },
  {
    n: "02",
    title: "Interviews before requirements",
    body: "Fifty-plus conversations for NiveshLens, fifteen for Margsutra, process owners across 100+ enterprise systems. I look for the failure people already feel and no tool addresses.",
  },
  {
    n: "03",
    title: "Write the decision down",
    body: "PRDs, non-goals and trade-off logs. If a choice isn't written with its alternatives, it will be re-litigated — and ambiguity is where most rework comes from.",
  },
  {
    n: "04",
    title: "Measure the outcome, publish the proof",
    body: "Release gates, eval reports, public metrics. A product isn't done until the number moves — and anyone can check it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mb-20 max-w-[45rem] text-center">
        <div className="flex justify-center">
          <Avatar />
        </div>
        <h1 className="mt-4 text-3xl font-medium capitalize sm:text-4xl">
          About me
        </h1>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted">
          I&apos;m Anirban Panda. I work at the point where ambiguity becomes a
          product: access automation across a hundred systems inside a Fortune
          50, a live AI research tool held to a 49/50 eval gate, a trust-first
          marketplace, a local-first job agent. I like problems with real stakes
          — money, safety, governance — and I like leaving them with a
          measurable outcome.
        </p>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted">
          Three years owning product end to end in enterprise IT, four 0→1
          products taken from interview notes to live or shipped software, and a
          CS degree that means I can build the thing as well as spec it.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <ButtonLink href={site.resume} download variant="ink">
            Download résumé <ArrowDown className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href={`mailto:${site.email}`} variant="outline">
            Email me <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href={site.linkedin} variant="outline">
            LinkedIn <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href={site.github} variant="outline">
            GitHub <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
        </div>
        <p className="mt-5 inline-flex items-center gap-2 text-sm text-muted">
          <LiveDot className="text-cobalt" /> {site.availability} ·{" "}
          {site.location}
        </p>
      </section>

      <div className="my-16 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* Experience */}
      <section className="mb-20 w-full max-w-[48rem]">
        <h2 className="mb-8 text-center text-3xl font-medium capitalize">
          Experience
        </h2>
        <div className="space-y-4">
          {experience.map((job) => (
            <div
              key={job.role}
              className="rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
                <span className="font-medium text-cobalt">{job.period}</span>
                <span className="text-muted">
                  {job.org} · {job.location}
                </span>
              </div>
              <h3 className="mt-2 text-xl font-semibold leading-tight text-ink sm:text-2xl">
                {job.role}
              </h3>
              <p className="mt-3 leading-relaxed text-ink/75">{job.summary}</p>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-[15px] leading-relaxed text-ink/80"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-cobalt" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-ink/75 px-3 py-1 text-[0.7rem] uppercase tracking-wider text-paper"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="my-16 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* How I work */}
      <section className="mb-20 w-full max-w-[48rem]">
        <h2 className="mb-2 text-center text-3xl font-medium capitalize">
          How I work
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-center text-muted">
          Four habits that show up in every case study and teardown.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {howIWork.map((item) => (
            <div
              key={item.n}
              className="rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm"
            >
              <div className="text-xs font-semibold tracking-wider text-cobalt">
                {item.n}
              </div>
              <h3 className="mt-2 text-lg font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="my-16 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* Toolkit */}
      <section className="mb-20 w-full max-w-[48rem]">
        <h2 className="mb-2 text-center text-3xl font-medium capitalize">
          Toolkit
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-center text-muted">
          Product craft, AI literacy with hands-on evals, and enough engineering
          to build the MVP — not just spec it.
        </p>
        <div className="space-y-8">
          {toolkit.map((group) => (
            <div key={group.label} className="text-center">
              <p className="mono-label mb-4 text-muted">{group.label}</p>
              <ul className="flex flex-wrap justify-center gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-ink/10 bg-surface px-5 py-3 text-sm text-ink/80 shadow-sm sm:text-base"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="my-16 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* Education & certifications */}
      <section className="mb-20 w-full max-w-[48rem]">
        <h2 className="mb-8 text-center text-3xl font-medium capitalize">
          Education &amp; certifications
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm">
            <p className="mono-label text-cobalt">Education</p>
            {education.map((item) => (
              <div key={item.qualification} className="mt-4">
                <h3 className="text-xl font-semibold leading-tight text-ink">
                  {item.qualification}
                </h3>
                <p className="mt-2 text-ink/75">{item.institution}</p>
                <p className="mt-1.5 text-sm text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm">
            <p className="mono-label text-cobalt">Certifications</p>
            <ul className="mt-4 space-y-3">
              {certifications.map((cert) => (
                <li
                  key={cert.name}
                  className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="font-medium leading-snug text-ink">
                    {cert.name}
                  </span>
                  <span className="shrink-0 text-sm text-muted">{cert.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="my-16 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* Principles */}
      <section className="mb-20 w-full max-w-[48rem]">
        <h2 className="mb-8 text-center text-3xl font-medium capitalize">
          What I keep coming back to
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {principles.map((principle) => (
            <div
              key={principle.n}
              className="rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm"
            >
              <div className="text-xs font-semibold tracking-wider text-cobalt">
                P.{principle.n}
              </div>
              <h3 className="mt-2 text-lg font-semibold text-ink">
                {principle.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {principle.body}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/work" variant="ink">
            See the work
          </ButtonLink>
          <ButtonLink href="/teardowns" variant="outline">
            Read the teardowns
          </ButtonLink>
        </div>
      </section>

      <div className="my-16 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* Contact CTA */}
      <section className="mb-24 max-w-[45rem] text-center">
        <h2 className="text-3xl font-medium capitalize">
          Let&apos;s talk about the problem you&apos;re shipping against.
        </h2>
        <p className="mt-3 text-muted">
          Contact me directly at{" "}
          <a
            className="font-medium text-ink underline underline-offset-4 hover:text-cobalt"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <ButtonLink href={`mailto:${site.email}`} variant="ink">
            Email me <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href={site.linkedin} variant="outline">
            LinkedIn <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
          <CopyEmail email={site.email} />
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-surface px-5 py-3 text-sm font-medium text-ink shadow-sm transition-all hover:scale-105 hover:bg-surface-2"
          >
            Contact form
          </Link>
        </div>
      </section>
    </>
  );
}
