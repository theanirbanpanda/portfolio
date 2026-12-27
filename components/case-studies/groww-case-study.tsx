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
import { GrowwArtifact } from "./groww-artifact";

const STATS = [
  { value: "43% vs. 3.4%", label: "New SIP market share vs. retail MF AUM share" },
  { value: "Months 2–6", label: "Peak SIP churn cliff before ~2% steady attrition" },
  { value: "Read-Only", label: "Strict MCP permission scope (zero trade execution)" },
];

const FINDINGS = [
  {
    title: "NACH Bounce Panic",
    body: "A single missed debit triggers ₹250–₹500 in bank penalty charges—pushing first-time SIP users to cancel mandates outright.",
  },
  {
    title: "Unbuffered First Drawdown",
    body: "Seeing negative XIRR in Quarter 1–2 triggers immediate redemption before users ever reach the ~2% annual-churn stickiness zone.",
  },
  {
    title: "Walled-Garden AI Gap",
    body: "GR-1 covers 750 Indian stocks inside Groww, while tech-savvy investors increasingly want to query their own holdings inside Claude, ChatGPT, or Cursor.",
  },
  {
    title: "Interface Noise for Wealth Builders",
    body: "Long-term equity/MF investors report F&O, MTF, and intraday prompts crowding the core portfolio experience.",
  },
];

const RULED_OUT = [
  {
    title: "Cutting equity delivery brokerage to ₹0",
    body: "Matches Zerodha on paper, but blows a hole in post-IPO unit economics without fixing the underlying product gap.",
  },
  {
    title: "Cloning Zerodha’s terminal Kite CLI",
    body: "A command-line tool serves <1% developer-traders; copying it burns engineering cycles on a tiny niche.",
  },
  {
    title: "AI trade execution via MCP",
    body: "Allowing external AI agents to place live orders introduces severe prompt-injection, compliance, and liability risk.",
  },
];

const COMPETITIVE_ROWS = [
  {
    stage: "Entry (Month 0)",
    groww: "₹0 AMC, cleanest beginner UX, 43% new SIP share",
    zerodha: "₹300/yr AMC, steeper learning curve",
    bleed: "Groww wins decisively",
  },
  {
    stage: "Early Habit (Months 2–6)",
    groww: "Buried Skip flow → NACH bounces; no drawdown context",
    zerodha: "Smaller beginner cohort",
    bleed: "Early Churn Cliff",
  },
  {
    stage: "Graduation (₹5L–₹50L+)",
    groww: "Walled-garden GR-1 AI, F&O-heavy UI, delivery brokerage",
    zerodha: "₹0 delivery, Console analytics, free Kite MCP + Kite CLI",
    bleed: "Graduation Leak",
  },
];

const TRADE_OFFS: { label: string; Icon: typeof Target; body: ReactNode }[] = [
  {
    label: "North Star",
    Icon: Target,
    body: (
      <>
        <strong className="font-semibold text-ink">
          6-Month SIP Survival Rate
        </strong>{" "}
        (% of new SIP mandates active past Quarter 2) +{" "}
        <strong className="font-semibold text-ink">Net AUM Retention</strong> in
        the ₹5L+ cohort.
      </>
    ),
  },
  {
    label: "The Hard Trade-off",
    Icon: TrendUp,
    body: (
      <>
        Making <em>Skip</em> and <em>Pause</em> 1-tap <em>will</em> dip monthly
        SIP inflow volume slightly (~4–6% in tight months). That’s a deliberate
        win—retaining a mandate for 36 months beats squeezing 1 extra debit
        before a permanent cancellation.
      </>
    ),
  },
  {
    label: "Guardrails & Rollout",
    Icon: Shield,
    body: (
      <>
        Roll out T-3 Shield + Cancel Interceptor as a 4-week A/B test on 20% of
        Month 1–6 SIP users; launch Read-Only Groww MCP in gated beta for 5,000
        high-AUM users. Hard security gate:{" "}
        <strong className="font-semibold text-ink">0</strong> write/order scopes
        exposed. Kill if 6-month SIP survival doesn’t lift{" "}
        <strong className="font-semibold text-ink">≥ 5%</strong> or
        paused-to-resume conversion drops below{" "}
        <strong className="font-semibold text-ink">60%</strong>.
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

export function GrowwCaseStudy({
  study,
  logo,
}: {
  study: CaseStudy;
  logo: CompanyLogoData;
}) {
  const redditClass =
    "rounded-md border border-ink/10 bg-black/30 px-1.5 py-0.5 font-sans text-[0.8em] not-italic text-cobalt";
  const inlineCodeClass =
    "rounded-md border border-ink/10 bg-black/30 px-1.5 py-0.5 font-mono text-[0.85em] text-ink/80";

  return (
    <div className="w-full">
      <header className="mt-8 text-center">
        <div className="flex justify-center">
          <CompanyLogo {...logo} size="lg" />
        </div>
        <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-ink/85">
          GROWW
        </p>
        <p className="mono-label mt-2 text-cobalt">
          INDEPENDENT PRODUCT TEARDOWN · B2C FINTECH &amp; AI · 4 MIN READ
        </p>
        <h1 className="mx-auto mt-3 max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
          <RevealText text="Closing Groww’s Two-Ended AUM Leak" immediate />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Stopping the First-2-Quarters SIP cliff at the bottom and countering
          Zerodha’s Kite MCP + CLI graduation pull at the top.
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
          Groww is India’s #1 retail onboarding engine—capturing{" "}
          <strong className="font-semibold text-ink">
            43% of all new SIPs
          </strong>{" "}
          with ~1.38 crore active NSE clients—yet holds only{" "}
          <strong className="font-semibold text-ink">
            3.4% of retail Mutual Fund AUM
          </strong>
          . The reason is a two-ended lifecycle leak: new investors cancel SIPs
          in Months 2–6 after bank bounce fees or their first red drawdown, while
          maturing ₹5L+ investors outgrow Groww’s F&amp;O-cluttered UI and
          migrate to Zerodha (Console + free Kite MCP / Kite CLI). Below is a
          single-thesis fix built on two high-leverage bets: a behavioral SIP
          shield at the bottom, and a strictly read-only Groww MCP server +
          Wealth View at the top.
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
            Groww dominates top-of-funnel acquisition, but AUM compounds only
            when users survive their first two quarters and stay as their
            portfolios grow. Right now, Groww bleeds at both ends:
          </p>

          <div className="mt-4 space-y-3">
            <div className="flex items-start gap-3.5 rounded-xl border border-ink/10 bg-surface p-5 shadow-sm">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-lime/25 bg-lime/10 text-lime">
                <Clock className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink">
                  Early Leak{" "}
                  <span className="font-normal text-muted">
                    (Months 2–6 SIP Cliff)
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                  New investors rarely quit over UI. They cancel permanently
                  after one tight month triggers a{" "}
                  <strong className="font-semibold text-ink">
                    ₹250–₹500 bank NACH bounce fee
                  </strong>{" "}
                  (because <em>Skip Installment</em> is buried 4 taps deep), or
                  when they see{" "}
                  <span className={inlineCodeClass}>-6% XIRR</span> in Month 4
                  with zero context and panic-redeem.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl border border-ink/10 bg-surface p-5 shadow-sm">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cobalt/25 bg-cobalt/10 text-cobalt">
                <TrendUp className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink">
                  Graduation Leak{" "}
                  <span className="font-normal text-muted">
                    (₹5L+ AUM Migration to Zerodha)
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                  Once portfolios cross ₹5L–₹50L, power users want clean
                  tax-harvesting analytics and AI-native portfolio workflows—not
                  F&amp;O/MTF clutter. With Zerodha offering ₹0 delivery
                  brokerage, Console depth, and now{" "}
                  <strong className="font-semibold text-ink">
                    free Kite MCP + Kite CLI
                  </strong>{" "}
                  (launched Dec 2026 for Claude Code/Cursor), high-LTV users
                  graduate out and never return.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-ink/10 bg-black/20 shadow-sm">
            <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                Groww versus Zerodha across the retail investor lifecycle
              </caption>
              <thead className="bg-white/[0.04]">
                <tr>
                  {[
                    "Lifecycle Stage",
                    "Groww Today",
                    "Zerodha Today",
                    "Where Groww Bleeds",
                  ].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="border-b border-ink/10 px-3.5 py-3 text-[0.68rem] font-semibold tracking-wider text-muted"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {COMPETITIVE_ROWS.map((row) => (
                  <tr key={row.stage} className="align-top">
                    <th
                      scope="row"
                      className="whitespace-nowrap px-3.5 py-3.5 font-medium text-ink"
                    >
                      {row.stage}
                    </th>
                    <td className="px-3.5 py-3.5 leading-6 text-ink/70">
                      {row.groww}
                    </td>
                    <td className="px-3.5 py-3.5 leading-6 text-ink/70">
                      {row.zerodha}
                    </td>
                    <td className="px-3.5 py-3.5 font-medium leading-6 text-cobalt">
                      {row.bleed}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="What I Found">
          <p className="text-sm italic leading-6 text-muted md:text-[0.95rem] md:leading-7">
            Combining Groww’s FY26 Annual Report signals, Dec 2026 competitive
            releases, and retail investor threads (
            <span className={redditClass}>r/IndianStockMarket</span>,{" "}
            <span className={redditClass}>r/IndiaInvestments</span>) surfaced
            four concrete friction points:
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

        <Section title="The Fix (1 Thesis, 2 Bets)">
          <div className="space-y-4">
            <FixCard
              number={1}
              title="T-3 Day Liquidity Shield"
              phase="BET 1: EARLY LEAK — BEHAVIORAL UX"
            >
              <p className="mt-3 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                Three days before every SIP debit, send a 1-tap notification and
                home-card nudge:{" "}
                <strong className="font-semibold text-ink">
                  &quot;Tight this month? Skip 1 installment or Step-Down to
                  ₹500.&quot;
                </strong>
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    Eliminates surprise ₹250–₹500 NACH bounce penalties that
                    cause permanent mandate cancellations.
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    Keeps the habit alive during tight months instead of forcing
                    a binary <em>Pay or Cancel</em> choice.
                  </span>
                </li>
              </ul>
            </FixCard>

            <FixCard
              number={2}
              title="Red-Portfolio Cancel Interceptor"
              phase="BET 1: EARLY LEAK — DETERMINISTIC + GR-1"
            >
              <p className="mt-3 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                Trigger <em>only</em> when a &lt;6-month SIP user taps{" "}
                <span className={inlineCodeClass}>Cancel</span> or{" "}
                <span className={inlineCodeClass}>Redeem</span> while sitting in
                negative XIRR:
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    Show exact ₹ exit load + STCG tax hit deterministically
                    before confirmation.
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    Surface a 1-line drawdown reality check (
                    <em>
                      &quot;Red-day SIPs buy more units at lower NAV&quot;
                    </em>
                    ) and default the primary CTA to{" "}
                    <strong className="font-semibold text-ink">
                      Pause 2 Months
                    </strong>{" "}
                    instead of permanent Cancel.
                  </span>
                </li>
              </ul>
            </FixCard>

            <FixCard
              number={3}
              title={'Strictly Read-Only Groww MCP Server + "Wealth View"'}
              phase="BET 2: GRADUATION LEAK — AI PLATFORM"
            >
              <p className="mt-3 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                Counter Zerodha’s Kite CLI without chasing a &lt;1% developer
                niche:
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Read-Only Groww MCP:
                    </strong>{" "}
                    Let maturing investors connect their Groww holdings, MF
                    overlap, and realized P&amp;L to Claude, ChatGPT, or Cursor
                    for deep portfolio and tax-loss harvesting analysis—with{" "}
                    <strong className="font-semibold text-ink">
                      hard-locked read-only scopes and zero order-execution
                      endpoints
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
                      Wealth View Toggle (&gt;₹5L AUM):
                    </strong>{" "}
                    One toggle that hides F&amp;O/intraday tabs and surfaces
                    Console-grade sector concentration, XIRR attribution, and
                    tax-harvesting windows right inside Groww.
                  </span>
                </li>
              </ul>
            </FixCard>
          </div>

          <GrowwArtifact />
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
