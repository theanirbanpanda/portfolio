import type { ReactNode } from "react";
import { CompanyLogo } from "@/components/company-logo";
import { RevealText } from "@/components/reveal-text";
import {
  Cross,
  Search,
  Shield,
  Target,
  TrendUp,
} from "@/components/icons";
import { Chip } from "@/components/ui";
import type { CaseStudy } from "@/lib/content";
import type { CompanyLogoData } from "@/lib/logos";
import { UrbanCompanyArtifact } from "./urban-company-artifact";

const STATS = [
  { value: "₹499 → ₹3,000+", label: "Common on-site AC service quote jump" },
  { value: "> 3×", label: "Base booking trigger for 48h Quote Pause" },
  { value: "< 60 sec", label: "Max added on-site checkout friction guardrail" },
];

const FINDINGS = [
  {
    title: "Post-Inspection Upsell Trap",
    body: "Routine ₹499 bookings turning into ₹2,500–₹3,800 gas refills or inflated pipe/filter bills with zero proof.",
  },
  {
    title: "Short Warranties & Repeat Leaks",
    body: "Gas refilled without fixing the underlying leak fails in 5–6 weeks—just past UC’s 30-day warranty.",
  },
  {
    title: "Fake Arrivals & Support Dead-Ends",
    body: "Partners marking “arrived” at the gate to avoid cancellation penalties, leaving customers stuck with a chatbot and ₹100 credit.",
  },
  {
    title: "Misaligned Partner Incentives",
    body: "Steep commissions and low base inspection payouts pushing technicians to upsell just to stay profitable.",
  },
];

const RULED_OUT = [
  {
    title: "Banning on-site add-ons",
    body: "Breaks genuine urgent repairs—customers want a real leak fixed in one visit, not two separate bookings.",
  },
  {
    title: "Only penalizing partners without fixing pay",
    body: "Policing technicians while leaving ₹499 visit economics broken just pushes skilled partners off-platform.",
  },
  {
    title: "Live video audits with support for every quote",
    body: "Too slow in a customer’s home and blows up ops headcount costs.",
  },
];

const TRADE_OFFS: { label: string; Icon: typeof Target; body: ReactNode }[] = [
  {
    label: "North Star",
    Icon: Target,
    body: "60-day repeat booking rate in Appliance Repair + drop in post-service pricing and re-work disputes.",
  },
  {
    label: "The Hard Trade-off",
    Icon: TrendUp,
    body: (
      <>
        Letting customers pause quotes &gt; 3× base price <em>will</em> dip
        same-day add-on GMV. That’s a win—we optimize for 12-month customer
        retention, not one-time forced upsells.
      </>
    ),
  },
  {
    label: "Guardrails & Rollout",
    Icon: Shield,
    body: (
      <>
        2-week pilot in one high-volume metro (Delhi NCR or Bengaluru) for AC
        Service only. Keep added checkout time{" "}
        <strong className="font-semibold text-ink">&lt; 60 seconds</strong> and
        partner churn flat. Kill if repeat-booking lift is flat or partner
        utilization drops{" "}
        <strong className="font-semibold text-ink">&gt; 5%</strong>.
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

export function UrbanCompanyCaseStudy({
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
          Urban Company
        </p>
        <p className="mono-label mt-2 text-cobalt">
          Independent Product Teardown · Two-Sided Marketplace &amp; AI · 3 min
          read
        </p>
        <h1 className="mx-auto mt-3 max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
          <RevealText
            text="Fixing Urban Company’s On-Site Upsell Trust Gap"
            immediate
          />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Verified diagnostic proof, a 48-hour quote pause, and fair partner
          incentives — stopping living-room upsell pressure in appliance repair.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {study.tags.map((tag) => (
            <Chip key={tag}>{tag}</Chip>
          ))}
        </div>
      </header>

      <div className="mt-8 rounded-2xl border-y border-r border-ink/10 border-l-4 border-l-cobalt bg-surface p-5 text-left shadow-lg md:p-6">
        <p className="text-sm leading-7 text-ink/80 md:text-base md:leading-8">
          <strong className="font-semibold text-ink">Summary:</strong>{" "}
          Customers book a ₹499–₹599 AC cleaning and get hit in their living
          room with a ₹2,500–₹3,800 “gas leak” quote they can’t verify. Most
          people assume partners are just greedy—in reality, low base payouts on
          inspection visits push partners to upsell just to make the trip
          worthwhile. Below is a two-sided fix: require live diagnostic proof
          for quotes over ₹1,000, give customers a zero-pressure 48-hour pause
          button, and pay partners fairly for honest “no repair needed” visits.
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
            Urban Company’s biggest trust leak isn’t booking—it’s what happens
            after the technician opens the appliance. Both sides of the
            marketplace are stuck in a broken incentive loop:
          </p>

          <div className="mt-4 space-y-3">
            <div className="flex items-start gap-3.5 rounded-xl border border-ink/10 bg-surface p-5 shadow-sm">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cobalt/25 bg-cobalt/10 text-cobalt">
                <Search className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink">
                  Customer side{" "}
                  <span className="font-normal text-muted">
                    (Information Asymmetry)
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                  You book a routine ₹499–₹599 AC service or geyser check. Five
                  minutes in, the technician says <em>“gas is low”</em>{" "}
                  (₹2,500–₹3,800) or quotes unsealed spare parts at 2–3× market
                  price. Standing in your own living room with an open AC, you
                  can’t verify the claim, feel pressured to say yes, and if the
                  real leak wasn’t fixed, the gas drains again right after the
                  30-day warranty expires.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl border border-ink/10 bg-surface p-5 shadow-sm">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-lime/25 bg-lime/10 text-lime">
                <TrendUp className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink">
                  Partner side{" "}
                  <span className="font-normal text-muted">
                    (Broken Unit Economics)
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                  Base payouts on low-ticket cleaning and inspection visits
                  barely cover fuel, travel time, and commission—while
                  cancelling or refusing jobs risks harsh ID blocks. The system
                  quietly rewards technicians who push high-margin add-ons over
                  those who give an honest{" "}
                  <em>“your AC is fine.”</em>
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section title="What I Found">
          <p className="text-sm italic leading-6 text-muted md:text-[0.95rem] md:leading-7">
            Reviewing 2025–2026 customer and partner complaints across Reddit (
            <span className={redditClass}>r/delhi</span>,{" "}
            <span className={redditClass}>r/mumbai</span>,{" "}
            <span className={redditClass}>r/hyderabad</span>,{" "}
            <span className={redditClass}>r/kolkata</span>,{" "}
            <span className={redditClass}>r/gurgaon</span>) and consumer forums
            surfaced four recurring failures:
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
              title="Mandatory Diagnostic Proof for Quotes > ₹1,000"
              phase="On-Site Verification — Lightweight AI"
            >
              <p className="mt-3 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                Before a partner can add an AC gas refill or spare part over
                ₹1,000, the Partner App requires a live in-app photo (gallery
                disabled) of the connected pressure gauge or sealed spare-part
                QR/label.
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      For Customers:
                    </strong>{" "}
                    A lightweight vision model reads the gauge/part against
                    UC’s rate card and sends a plain-English{" "}
                    <strong className="font-semibold text-ink">
                      Quote Reality Check
                    </strong>{" "}
                    to the customer’s phone (e.g.,{" "}
                    <em>
                      “Measured: 65 PSI vs. normal 110–130 PSI · Rate card:
                      ₹2,500”
                    </em>
                    ).
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Hard Abstention:
                    </strong>{" "}
                    If the photo is blurry or the gauge is unreadable, the model
                    never guesses—it flags{" "}
                    <em>
                      “Unverified reading — proceed with caution or request a
                      free second check.”
                    </em>
                  </span>
                </li>
              </ul>
            </FixCard>

            <FixCard
              number={2}
              title="48-Hour “Pause & Confirm” Button"
              phase="Living-Room Pressure — Zero AI"
            >
              <p className="mt-3 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                Whenever an on-site add-on quote jumps{" "}
                <strong className="font-semibold text-ink">
                  &gt; 3× the base booking price
                </strong>
                , unlock a{" "}
                <strong className="font-semibold text-ink">
                  “Pause &amp; Decide Later (48 hrs)”
                </strong>{" "}
                button with zero revisit fee.
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    Kills awkward living-room sales pressure so customers can
                    compare prices or check with family without feeling trapped.
                  </span>
                </li>
              </ul>
            </FixCard>

            <FixCard
              number={3}
              title="Verified Diagnostic Payout for Honest Visits"
              phase="Two-Sided Marketplace Fix"
            >
              <p className="mt-3 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                You can’t fix upsell fraud by only punishing supply. Introduce a{" "}
                <strong className="font-semibold text-ink">
                  Verified Diagnostic Credit
                </strong>{" "}
                when a partner logs a clean gauge check and closes a job
                honestly with <em>“No repair needed.”</em>
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
                  />
                  <span>
                    Protects partner earnings on inspection visits so honest
                    technicians stop subsidizing the system.
                  </span>
                </li>
              </ul>
            </FixCard>
          </div>

          <UrbanCompanyArtifact />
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
