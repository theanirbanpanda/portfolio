import type { ReactNode } from "react";
import { CompanyLogo } from "@/components/company-logo";
import { RevealText } from "@/components/reveal-text";
import {
  Clock,
  Cross,
  Shield,
  Target,
  TrendUp,
} from "@/components/icons";
import { Chip } from "@/components/ui";
import type { CaseStudy } from "@/lib/content";
import type { CompanyLogoData } from "@/lib/logos";
import { ZeptoArtifact } from "./zepto-artifact";

const STATS = [
  { value: "₹5,000/mo", label: "Typical loyal household spend at risk" },
  { value: "< ₹250", label: "Perishable cap for 1-tap loyalist resolution" },
  { value: "≥ 2%", label: "Target 30-day post-defect retention lift" },
];

const FINDINGS = [
  {
    title: "Non-Visual Spoilage Deadlock",
    body: "Zap can spot a crushed tomato, not sour milk. Reviewers are asked to photograph a carton that looks fine — then rejected because the image shows no visible damage.",
  },
  {
    title: "Broken Evidence Loops",
    body: "Photo uploads fail, loop, or reset the claim form. Customers retry the same steps, then get bounced to email support where the evidence thread starts over.",
  },
  {
    title: "Zero Live-Human Fallback",
    body: "When Zap can’t resolve a dispute, the flow dead-ends in a bot loop or support@zepto.com. There is no time-boxed callback or escalation for high-LTV households.",
  },
  {
    title: "Repeat Spoiled Replacements",
    body: "The replacement arrives spoiled too — and the customer has to open a fresh dispute from scratch. Some report waiting days or being charged again for the same problem.",
  },
];

const RULED_OUT = [
  {
    title: "No-questions-asked refunds for everyone",
    body: "Refund-abuse rings would target high-ticket items, and blanket generosity still leaves evidence loops and spoiled replacements unfixed.",
  },
  {
    title: "Replacing Zap with a large human call center",
    body: "Destroys quick-commerce contribution margins — 10-minute delivery economics can’t absorb a human call on every low-ticket complaint.",
  },
  {
    title: "Rebuilding dark-store QA from scratch",
    body: "Important ops work, but it doesn’t fix app recovery when perishables spoil in 10-minute transit or a replacement arrives bad.",
  },
];

const TRADE_OFFS: { label: string; Icon: typeof Target; body: ReactNode }[] = [
  {
    label: "North Star",
    Icon: Target,
    body: (
      <>
        <strong className="font-semibold text-ink">
          30-Day Retention Rate after a Defective Order
        </strong>{" "}
        — not bot deflection or refund containment.
      </>
    ),
  },
  {
    label: "The Hard Trade-off",
    Icon: TrendUp,
    body: (
      <>
        1-tap refunds without photos raise short-term payout{" "}
        <strong className="font-semibold text-ink">+0.3–0.5% GMV</strong>.
        One ₹5,000/month household pays for{" "}
        <strong className="font-semibold text-ink">
          30+ instant milk refunds
        </strong>
        .
      </>
    ),
  },
  {
    label: "Guardrails & Rollout",
    Icon: Shield,
    body: (
      <>
        2-week A/B of the top 20% repeat cohort in Bengaluru or Delhi NCR.
        Cap instant resolution under{" "}
        <strong className="font-semibold text-ink">₹250</strong>,
        auto-downgrade accounts whose refund ratio crosses{" "}
        <strong className="font-semibold text-ink">10%</strong>, and kill the
        rollout if 30-day retention lift is{" "}
        <strong className="font-semibold text-ink">&lt; 2%</strong> or abuse
        spikes{" "}
        <strong className="font-semibold text-ink">&gt; 1.5%</strong>.
      </>
    ),
  },
];

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-ink/10 pt-8">
      <h2 className="text-balance text-2xl font-semibold leading-tight text-ink">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function FixCard({
  number,
  title,
  phase,
  children,
}: {
  number: number;
  title: string;
  phase: string;
  children: ReactNode;
}) {
  return (
    <article className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-lg md:p-6">
      <div className="flex items-start gap-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cobalt/30 bg-cobalt/15 text-sm font-semibold text-cobalt">
          {number}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold leading-snug text-ink sm:text-lg">
            {title}
            <span className="mt-1 block text-[0.68rem] font-semibold uppercase tracking-wider text-cobalt">
              {phase}
            </span>
          </h3>
          {children}
        </div>
      </div>
    </article>
  );
}

export function ZeptoCaseStudy({
  study,
  logo,
}: {
  study: CaseStudy;
  logo: CompanyLogoData;
}) {
  const redditClass =
    "rounded-md border border-ink/10 bg-black/30 px-1.5 py-0.5 font-sans text-[0.8em] not-italic text-cobalt";

  return (
    <div className="w-full">
      <header className="mt-8 text-center">
        <div className="flex justify-center">
          <CompanyLogo {...logo} size="lg" />
        </div>
        <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-ink/85">
          ZEPTO
        </p>
        <p className="mono-label mt-2 text-cobalt">
          INDEPENDENT PRODUCT TEARDOWN · QUICK COMMERCE &amp; AI · 3 MIN READ
        </p>
        <h1 className="mx-auto mt-3 max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
          <RevealText
            text="Fixing Zepto’s Post-Order Trust & Retention Leak"
            immediate
          />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          LTV-tiered trust policies, redesigned spoilage flows, and smarter Zap
          AI guardrails — protecting ₹5,000/month loyalists from churning over
          ₹145 disputes.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {study.tags.map((tag) => (
            <Chip key={tag}>{tag}</Chip>
          ))}
        </div>
      </header>

      <div className="mt-8 rounded-2xl border-y border-r border-ink/10 border-l-4 border-l-cobalt bg-surface p-5 text-left shadow-lg md:p-6">
        <p className="text-sm leading-7 text-ink/80 md:text-base md:leading-8">
          <strong className="font-semibold text-ink">Summary:</strong> Zepto
          fixed hidden-fee backlash in late 2025 and launched Zap in early 2026
          to cut resolution time 75%, but 2026 Play Store reviews show loyal
          daily buyers churning over spoiled groceries, broken photo-upload
          loops, and email dead-ends. Policy treats a ₹5,000/month loyalist
          like a first-time fraudster. The fix combines LTV-tiered trust
          policies, a redesigned spoilage flow, and smarter AI guardrails.
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {STATS.map((stat) => (
          <div
            key={stat.value}
            className="rounded-xl border border-ink/10 bg-surface p-4 text-center shadow-sm sm:p-5"
          >
            <p className="text-2xl font-bold tracking-tight text-ink">
              {stat.value}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink/65 sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 space-y-12">
        <Section title="The Problem">
          <p className="text-[0.95rem] leading-7 text-ink/75">
            A typical loyal Zepto household places 8–12 orders a month. That
            frequency is the whole quick-commerce moat — and it is exactly what
            the current support flow punishes:
          </p>

          <div className="mt-4 space-y-3">
            <div className="flex items-start gap-3.5 rounded-xl border border-ink/10 bg-surface p-5 shadow-sm">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-lime/25 bg-lime/10 text-lime">
                <Clock className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink">
                  Blanket distrust punishes best customers
                </h3>
                <p className="mt-2 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                  A household with 50 clean orders and one suspicious ₹145
                  dispute gets the same interrogation as a first-time account:
                  mandatory photos, failed uploads, and an eventual handoff to
                  email support. There is no memory of loyalty — only a default
                  assumption of fraud.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl border border-ink/10 bg-surface p-5 shadow-sm">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cobalt/25 bg-cobalt/10 text-cobalt">
                <Target className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink">
                  Wrong metric at the top
                </h3>
                <p className="mt-2 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                  Support is measured on bot deflection and refund containment,
                  not on 30-day retention after a bad order. Winning a ₹145
                  argument while losing a ₹5,000/month customer to Blinkit is
                  not a support win — it is a net P&amp;L loss.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section title="What I Found">
          <p className="text-sm italic leading-6 text-muted md:text-[0.95rem] md:leading-7">
            Reviewing 2026 top-voted Google Play reviews (many with 1,000+
            helpful votes) and threads on Reddit (
            <span className={redditClass}>r/delhi</span>,{" "}
            <span className={redditClass}>r/gurgaon</span>) surfaced four
            recurring failures:
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {FINDINGS.map((item, index) => (
              <article
                key={item.title}
                className="rounded-xl border border-ink/10 bg-surface p-5 shadow-sm"
              >
                <span className="text-xs font-semibold tracking-wider text-cobalt">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1.5 text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-ink/70">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section title="What I Ruled Out (And Why)">
          <div className="space-y-4 rounded-2xl border border-ink/10 bg-black/20 p-5 md:p-6">
            {RULED_OUT.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white/5 text-muted">
                  <Cross className="h-3 w-3" />
                </span>
                <p className="text-sm leading-6 text-ink/70">
                  <span className="font-semibold text-ink">{item.title}:</span>{" "}
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="The Fix">
          <div className="space-y-4">
            <FixCard
              number={1}
              title="LTV-Tiered Trust Policy"
              phase="BUSINESS & SEGMENTATION FIX — NO AI"
            >
              <p className="mt-3 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                Segment by behavior and value, not by gut feel. A household that
                has proven trustworthy should not be interrogated like a
                first-time abuser over a ₹145 carton of milk.
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      High-Trust Loyalists:
                    </strong>{" "}
                    15+ orders and{" "}
                    <strong className="font-semibold text-ink">
                      &lt; 4% refunds
                    </strong>{" "}
                    unlock{" "}
                    <strong className="font-semibold text-ink">
                      1-Tap Instant Resolution under ₹250
                    </strong>{" "}
                    for perishable disputes.
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      New / High-Abuse Accounts:
                    </strong>{" "}
                    standard checks stay in place — evidence photo and manual
                    review — so refund rings never get a free pass.
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Auto-downgrade:
                    </strong>{" "}
                    any account whose refund ratio crosses{" "}
                    <strong className="font-semibold text-ink">10%</strong>{" "}
                    drops back to standard verification immediately.
                  </span>
                </li>
              </ul>
            </FixCard>

            <FixCard
              number={2}
              title="Split Visual vs. Non-Visual Spoilage Flows"
              phase="UX + AI RESTRAINT"
            >
              <p className="mt-3 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                A crushed tomato is a vision problem. Sour milk is not. Route
                each complaint by what can actually be proven instead of forcing
                every issue through the same photo prompt.
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Visual spoilage:
                    </strong>{" "}
                    crushed, leaking, or visibly damaged items still go through
                    Zap vision, with clear cases auto-approved.
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Sensory spoilage:
                    </strong>{" "}
                    sour / stale / bad smell / unripe issues skip vision
                    entirely. High-trust accounts get trust-tier credit;
                    everyone else gets a{" "}
                    <strong className="font-semibold text-ink">
                      1-tap human callback
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Reason chips up front:
                    </strong>{" "}
                    “sour”, “stale”, “bad smell”, or “unripe” tells the system
                    what kind of proof is possible before the customer wastes a
                    single tap.
                  </span>
                </li>
              </ul>
            </FixCard>

            <FixCard
              number={3}
              title="Failure-Safe Escape Hatch & Double-Failure Recovery"
              phase="RETENTION LOOP"
            >
              <p className="mt-3 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                Recovery should get easier when the first attempt fails — never
                harder. Two failure paths need to terminate in resolution, not
                an email address.
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Two failed uploads:
                    </strong>{" "}
                    drop the photo requirement automatically and open a
                    pre-filled live resolution card — no restarting the claim.
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Spoiled replacement:
                    </strong>{" "}
                    auto-refund the original payment, add a goodwill credit, and
                    fire a{" "}
                    <strong className="font-semibold text-ink">
                      2-hour dark-store SKU alert
                    </strong>{" "}
                    for the affected batch.
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Retention rule:
                    </strong>{" "}
                    no customer should ever have to open a second dispute for
                    the same order.
                  </span>
                </li>
              </ul>
            </FixCard>
          </div>

          <ZeptoArtifact />
        </Section>

        <Section title="Metrics & Rollout">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TRADE_OFFS.map(({ label, Icon, body }) => (
              <article
                key={label}
                className="rounded-xl border border-ink/10 bg-surface p-5 shadow-sm"
              >
                <h3 className="mono-label flex items-center gap-2 text-cobalt">
                  <Icon className="h-4 w-4" />
                  {label}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink/75">{body}</p>
              </article>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}
