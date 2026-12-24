import type { Metadata } from "next";
import { CopyEmail } from "@/components/copy-email";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
} from "@/components/icons";
import {
  ButtonLink,
  Container,
  LiveDot,
  SectionHead,
} from "@/components/ui";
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
      <section className="hero-grid relative overflow-hidden border-b border-ink/12">
        <div
          aria-hidden="true"
          className="glow-orb pointer-events-none absolute -right-40 -top-48 h-[520px] w-[520px] opacity-55"
        />
        <Container className="relative pb-14 pt-12 md:pb-20 md:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
            <span>↳ About</span>
            <span className="flex items-center gap-2 text-cobalt">
              <LiveDot /> {site.availability}
            </span>
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <h1 className="reveal font-display text-[clamp(2.7rem,6vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.05em] text-ink">
                Product manager.
                <br />
                <span className="text-cobalt">Computer science background.</span>
                <br />
                Shipped proof.
              </h1>
              <p className="reveal mt-7 max-w-2xl text-lg leading-[1.65] text-ink/75 md:text-xl">
                I&apos;m Anirban Panda. I work at the point where ambiguity
                becomes a product: access automation across a hundred systems
                inside a Fortune 50, a live AI research tool held to a 49/50
                eval gate, a trust-first marketplace, a local-first job agent.
                I like problems with real stakes — money, safety, governance —
                and I like leaving them with a measurable outcome.
              </p>
              <p className="mt-5 max-w-2xl leading-relaxed text-ink/70">
                Three years owning product end to end in enterprise IT, four
                0→1 products taken from interview notes to live or shipped
                software, and a CS degree that means I can build the thing as
                well as spec it.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href={site.resume} download variant="cobalt">
                  Download résumé <ArrowDown className="h-3.5 w-3.5" />
                </ButtonLink>
                <ButtonLink href={`mailto:${site.email}`} variant="outline">
                  Email me <ArrowUpRight className="h-3.5 w-3.5" />
                </ButtonLink>
                <ButtonLink href={site.linkedin} variant="outline">
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </ButtonLink>
                <ButtonLink href={site.github} variant="outline">
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </ButtonLink>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <dl className="border border-ink/15 bg-surface/70">
                <div className="flex items-center justify-between border-b border-ink/12 bg-surface-2 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
                  <span>At a glance</span>
                  <span className="text-lime">2026</span>
                </div>
                {(
                  [
                    ["Based", site.location],
                    ["Experience", "3 years · enterprise + 0→1"],
                    ["Focus", "AI products, evals, workflow automation and teardowns"],
                    ["0→1 products", "NiveshLens · Margsutra · SubSplit · JobLoop"],
                    ["Education", "B.Tech CSE · CGPA 8.9"],
                    ["Certified", "IBM PM Professional · Pendo PLG"],
                  ] as const
                ).map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[92px_1fr] gap-4 border-b border-ink/10 px-4 py-3.5 last:border-b-0 sm:px-5"
                  >
                    <dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
                      {label}
                    </dt>
                    <dd className="break-words text-sm font-medium leading-snug text-ink">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </Container>
      </section>

      {/* Experience */}
      <section className="border-b border-ink/12">
        <Container className="py-16 md:py-24">
          <SectionHead
            index="01"
            label="Experience"
            title="Where I've done the work."
            intro="One enterprise programme with measurable outcomes, and four products taken from zero to live or shipped software."
          />
          <div className="border-t border-ink/15">
            {experience.map((job) => (
              <div
                key={job.role}
                className="grid gap-6 border-b border-ink/12 py-8 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-cobalt">
                    {job.period}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
                    {job.org} · {job.location}
                  </p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-ink md:text-[1.85rem]">
                    {job.role}
                  </h3>
                  <p className="mt-3 max-w-3xl leading-relaxed text-ink/75">
                    {job.summary}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="flex max-w-3xl gap-3 text-[15px] leading-relaxed text-ink/80"
                      >
                        <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-cobalt" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-ink/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/55"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How I work */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-deep">
        <div
          aria-hidden="true"
          className="blueprint-grid pointer-events-none absolute inset-0 opacity-50"
        />
        <Container className="relative py-16 md:py-24">
          <SectionHead
            tone="dark"
            index="02"
            label="How I work"
            title="The operating manual."
            intro="Four habits that show up in every case study and teardown."
          />
          <div className="grid gap-x-12 md:grid-cols-2">
            {howIWork.map((item) => (
              <div
                key={item.n}
                className="border-t border-on-deep/12 py-7 md:py-8"
              >
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-lime">
                  <span>{item.n}</span>
                  <span className="h-px w-6 bg-lime/40" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-on-deep">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-lg leading-relaxed text-on-deep/65">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Toolkit */}
      <section className="border-b border-ink/12">
        <Container className="py-16 md:py-24">
          <SectionHead
            index="03"
            label="Toolkit"
            title="What I bring to the table."
            intro="Product craft, AI literacy with hands-on evals, and enough engineering to build the MVP."
          />
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {toolkit.map((group) => (
              <div key={group.label} className="border-t border-ink/20 pt-4">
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

      {/* Education & certifications */}
      <section className="border-b border-ink/12 bg-surface/30">
        <Container className="py-16 md:py-24">
          <SectionHead
            index="04"
            label="Education & certifications"
            title="The paper trail."
          />
          <div className="grid gap-10 md:grid-cols-2 md:gap-8">
            <div className="border-t border-ink/20 pt-5">
              <p className="mono-label text-cobalt">Education</p>
              {education.map((item) => (
                <div key={item.qualification} className="mt-5">
                  <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-ink">
                    {item.qualification}
                  </h3>
                  <p className="mt-2 text-ink/75">{item.institution}</p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-ink/20 pt-5">
              <p className="mono-label text-cobalt">Certifications</p>
              <ul className="mt-5 space-y-4">
                {certifications.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex items-baseline justify-between gap-6 border-b border-ink/10 pb-4 last:border-b-0"
                  >
                    <span className="font-medium leading-snug text-ink">
                      {cert.name}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">
                      {cert.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Principles recap */}
      <section>
        <Container className="py-16 md:py-24">
          <SectionHead
            index="05"
            label="Principles"
            title="What I keep coming back to."
          />
          <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            {principles.map((principle) => (
              <div key={principle.n} className="border-t border-ink/20 pt-4">
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-cobalt">
                  <span>P.{principle.n}</span>
                  <span className="h-px w-6 bg-cobalt/40" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-ink md:text-2xl">
                  {principle.title}
                </h3>
                <p className="mt-2.5 max-w-xl leading-relaxed text-ink/70">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <ButtonLink href="/work" variant="cobalt">
              See the work <ArrowRight className="h-3.5 w-3.5" />
            </ButtonLink>
            <ButtonLink href="/teardowns" variant="outline">
              Read the teardowns <ArrowUpRight className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-cobalt-deep text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-lime/20 blur-[110px]"
        />
        <Container className="relative py-16 md:py-20">
          <p className="mono-label text-lime">{site.availability}</p>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-8">
            <h2 className="max-w-3xl font-display text-[clamp(2.3rem,5.4vw,4.6rem)] font-extrabold leading-[0.94] tracking-[-0.045em]">
              Let&apos;s talk about the problem you&apos;re shipping against.
            </h2>
            <div className="flex flex-col gap-3">
              <ButtonLink href={`mailto:${site.email}`} variant="light">
                Email me <ArrowUpRight className="h-3.5 w-3.5" />
              </ButtonLink>
              <ButtonLink href={site.linkedin} variant="outline-light">
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </ButtonLink>
              <CopyEmail email={site.email} className="w-full justify-center" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
