import type { ReactNode } from "react";
import { CompanyLogo } from "@/components/company-logo";
import { RevealText } from "@/components/reveal-text";
import {
  Clock,
  Cross,
  Search,
  Shield,
  Target,
  TrendUp,
} from "@/components/icons";
import { Chip } from "@/components/ui";
import type { CaseStudy } from "@/lib/content";
import type { CompanyLogoData } from "@/lib/logos";
import { MeeshoArtifact } from "./meesho-artifact";

const STATS = [
  { value: "~₹150", label: "Reverse logistics burn per failed ₹350 order" },
  { value: "< ₹0.15", label: "Async AI triage cost per disputed return" },
  { value: "< 2%", label: "Hard false-reject kill gate before rollout" },
];

const FINDINGS = [
  {
    title: "Studio-vs-Reality Gaps",
    body: "Polished catalog photos driving high “order to check fabric/shade” returns in apparel.",
  },
  {
    title: "Doorstep Pickup Rejections",
    body: "Valmo riders rejecting already-approved damaged items for not being in “original condition.”",
  },
  {
    title: "Repeat Swap/Brick Fraud",
    body: "The same buyer addresses hitting multiple sellers with zero automated block.",
  },
  {
    title: "Blind Automation",
    body: "Chatbots closing support tickets and deducting seller payouts without sharing evidence.",
  },
];

const RULED_OUT = [
  {
    title: "Forcing live photos on all sellers",
    body: "Breaks bulk catalog onboarding for lakhs of Surat/Jaipur wholesalers.",
  },
  {
    title: "Banning mismatch returns or COD",
    body: "Destroys buyer trust and Tier 2–3 acquisition—and forces honest buyers to lie and tag returns as “damaged” just to get their money back.",
  },
  {
    title: "Real-time AI support chatbots",
    body: "Per-session LLM costs break ₹300 AOV unit economics and don’t fix doorstep or catalog reality.",
  },
];

const TRADE_OFFS: { label: string; Icon: typeof Target; body: ReactNode }[] = [
  {
    label: "North Star",
    Icon: Target,
    body: "Drop in apparel mismatch return rate + higher valid-return completion for buyers.",
  },
  {
    label: "The Hard Trade-off",
    Icon: TrendUp,
    body: (
      <>
        Showing unedited seller photos <em>will</em> dip impulse Add-to-Cart
        clicks. That’s a win—we optimize for{" "}
        <strong className="font-semibold text-ink">Net Kept Orders</strong>{" "}
        (Orders − Returns), not vanity GMV.
      </>
    ),
  },
  {
    label: "Guardrails & Rollout",
    Icon: Shield,
    body: (
      <>
        2-week shadow test in one high-return apparel cluster (Surat/Jaipur).
        Keep rider pickup time increase{" "}
        <strong className="font-semibold text-ink">&lt; 10%</strong> (trigger
        defect-photo match only on damaged/wrong tags, never size exchanges).
        Kill the rollout if false rejections exceed{" "}
        <strong className="font-semibold text-ink">2%</strong>.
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

export function MeeshoCaseStudy({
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
          Meesho
        </p>
        <p className="mono-label mt-2 text-cobalt">
          Independent Product Teardown · Value E-commerce &amp; AI
        </p>
        <h1 className="mx-auto mt-3 max-w-2xl text-balance text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
          <RevealText text="Fixing Meesho’s Return Trust Loop" immediate />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Upstream mismatch prevention + low-cost async AI verification across
          Buyers, Valmo, and Sellers.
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
          On a ₹350 kurta, one bad return burns ~₹150 in reverse logistics. Most
          returns aren’t fraud—they’re genuine expectation gaps where buyers
          order to “see how it actually looks” and send it back. Meanwhile, when
          returns <em>do</em> happen, broken doorstep checks punish honest
          buyers and blind automation lets repeat fraudsters bleed sellers. Here
          is a two-part fix: stop preventable mismatch returns upstream with
          opt-in live seller photos, and fix return verification downstream with
          async vision AI (kept under ₹0.15 per disputed order).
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
            Meesho wins on price, which leaves zero margin for broken returns.
            Right now, the flow leaks money at two separate points:
          </p>

          <div className="mt-4 space-y-3">
            <div className="flex items-start gap-3.5 rounded-xl border border-ink/10 bg-surface p-5 shadow-sm">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-lime/25 bg-lime/10 text-lime">
                <Clock className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink">
                  Before the order{" "}
                  <span className="font-normal text-muted">
                    (Preventable Mismatch)
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                  Most buyers aren’t shady. They see polished studio photos on a
                  ₹349 kurta, aren’t sure what the actual fabric or shade looks
                  like, order it as an experiment, and return it when reality
                  doesn’t match.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl border border-ink/10 bg-surface p-5 shadow-sm">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cobalt/25 bg-cobalt/10 text-cobalt">
                <Search className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink">
                  After the order{" "}
                  <span className="font-normal text-muted">
                    (Broken Verification)
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                  When a buyer genuinely gets a broken or wrong item, Valmo
                  riders often reject the pickup claiming{" "}
                  <em>“not in original condition”</em>—locking the return window
                  after three failed tries. On the flip side, 5–12% of fashion
                  returns <em>are</em> swapped, used, or brick parcels; sellers
                  lose ~₹157 in reverse shipping while automated systems reject
                  their unboxing videos and let the same fraud address order
                  again.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section title="What I Found">
          <p className="text-sm italic leading-6 text-muted md:text-[0.95rem] md:leading-7">
            Reviewing 2025–2026 buyer and seller complaints across Reddit (
            <span className={redditClass}>r/india</span>,{" "}
            <span className={redditClass}>r/EcommerceIndia</span>,{" "}
            <span className={redditClass}>r/IndiaBusiness</span>) and consumer
            forums surfaced four recurring failures:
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

        <Section title="The Fix (Upstream Prevention + Downstream Verification)">
          <div className="space-y-4">
            <FixCard
              number={1}
              title="Opt-in “Real Photo Verified” Listings"
              phase="Upstream — Prevents Mismatch"
            >
              <p className="mt-3 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                Let sellers voluntarily capture one unedited, in-app live camera
                shot per color variant (gallery uploads disabled).
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      For Buyers:
                    </strong>{" "}
                    Sets honest expectations before checkout—killing “order to
                    check the fabric/shade” returns before a parcel ever ships.
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      For Sellers:
                    </strong>{" "}
                    Unlocks a{" "}
                    <strong className="font-semibold text-ink">
                      Real Photo Verified
                    </strong>{" "}
                    badge and acts as a{" "}
                    <strong className="font-semibold text-ink">
                      Ground-Truth Dispute Shield
                    </strong>{" "}
                    when a buyer claims “different from image.”
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Guardrail:
                    </strong>{" "}
                    If a Verified SKU’s mismatch return rate still crosses{" "}
                    <strong className="font-semibold text-ink">8%</strong>, the
                    badge auto-revokes.
                  </span>
                </li>
              </ul>
            </FixCard>

            <FixCard
              number={2}
              title="Pre-Approved Defect Lock on the Valmo Rider App"
              phase="Doorstep — Zero AI"
            >
              <p className="mt-3 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                When a buyer’s “damaged/wrong item” photo is approved, lock that
                exact image onto the Valmo rider’s pickup screen. The rider
                verifies{" "}
                <strong className="font-semibold text-ink">
                  “Does this match the approved defect?”
                </strong>{" "}
                instead of{" "}
                <strong className="font-semibold text-ink">
                  “Is this brand new?”
                </strong>
                —fixing the doorstep rejection bug overnight.
              </p>
            </FixCard>

            <FixCard
              number={3}
              title="Tiered Async VLM Triage + Repeat-Abuse Gate"
              phase="Downstream — Low-Cost AI"
            >
              <p className="mt-3 text-sm leading-7 text-ink/75 md:text-[0.95rem]">
                Clean accounts auto-approve via deterministic rules (
                <strong className="font-semibold text-ink">
                  ~70% of volume, ₹0 AI cost
                </strong>
                ). Only flagged disputes run an async vision model in the
                background comparing the Verified live photo, buyer claim
                photo, and pickup photo.
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Hard Abstention:
                    </strong>{" "}
                    Confidence{" "}
                    <strong className="font-semibold text-ink">&lt; 85%</strong>{" "}
                    never auto-rejects—routes to human ops with a 2-line diff.
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Anti-Gaming Check:
                    </strong>{" "}
                    Cross-check parcel weight (in grams) at the origin hub vs.
                    return hub. Weight catches bricks and swaps cameras miss.
                  </span>
                </li>
                <li className="flex gap-2.5 text-sm leading-6 text-ink/70">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Circuit Breaker:
                    </strong>{" "}
                    Any address with{" "}
                    <strong className="font-semibold text-ink">
                      ≥2 verified swap/brick returns
                    </strong>{" "}
                    silently flips to{" "}
                    <strong className="font-semibold text-ink">
                      Prepaid-Only + Open-Box Pickup
                    </strong>
                    .
                  </span>
                </li>
              </ul>
            </FixCard>
          </div>

          <MeeshoArtifact />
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
