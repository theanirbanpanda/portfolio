"use client";

import { useState } from "react";
import { Check, Cross, Search, TrendUp } from "@/components/icons";

type Tab = "quote" | "incentives";
type QuoteMode = "current" | "verified";
type ScenarioId = "leak" | "upsell" | "honest";
type Flow = "current" | "proposed";

type SideOutcomes = { customer: string[]; partner: string[] };

type Scenario = {
  id: ScenarioId;
  label: string;
  current: SideOutcomes;
  proposed: SideOutcomes;
};

const SCENARIOS: Scenario[] = [
  {
    id: "leak",
    label: "1. Genuine Gas Leak",
    current: {
      customer: [
        "Told “gas is low” in the living room with no gauge reading shown.",
        "Approves ₹2,800 to avoid a second visit.",
        "Leak may stay unfixed; gas drains again after the 30-day warranty.",
      ],
      partner: [
        "Earns add-on margin on the gas refill.",
        "No diagnostic proof is recorded either way.",
        "Honest and inflated quotes look identical on paper.",
      ],
    },
    proposed: {
      customer: [
        "Sees measured 65 PSI vs. normal 110–130 PSI and the ₹2,500 rate-card price.",
        "Approves with proof, or pauses 48h at zero revisit fee.",
        "Real leak gets fixed; trust carries into the next booking.",
      ],
      partner: [
        "Live gauge photo unlocks the verified quote in seconds.",
        "Proof protects the partner if a dispute opens later.",
        "Fair share of the ₹2,500 rate-card price.",
      ],
    },
  },
  {
    id: "upsell",
    label: "2. Fake Upsell Attempt",
    current: {
      customer: [
        "Pressured into a ₹2,800 refill while the AC is open.",
        "Can’t verify the gauge reading or the spare-part price.",
        "Pays now, disputes later; trust in UC drops.",
      ],
      partner: [
        "Upsell gets approved with no proof required.",
        "No risk of a diagnostic challenge.",
        "System quietly rewards pressure selling.",
      ],
    },
    proposed: {
      customer: [
        "Any quote over ₹1,000 needs a live gauge or sealed-part photo.",
        "Unreadable gauge → “proceed with caution or request a free second check.”",
        "48h pause unlocks for any quote > 3× the base price.",
      ],
      partner: [
        "Upsell without proof cannot be added to the bill.",
        "Repeated failed proofs hurt the partner’s trust score.",
        "Genuine repairs still clear once the reading is verified.",
      ],
    },
  },
  {
    id: "honest",
    label: '3. Honest "No Repair Needed"',
    current: {
      customer: [
        "Wonders whether the visit was wasted or a surprise charge is coming.",
        "Hesitates to book a premium inspection next time.",
        "Trust depends on the technician’s word alone.",
      ],
      partner: [
        "Earns the bare minimum after fuel, travel, and commission.",
        "No reward for an honest “your AC is fine.”",
        "Pressure to invent a repair just to make the trip worthwhile.",
      ],
    },
    proposed: {
      customer: [
        "Sees a clean 120 PSI gauge check logged with no repair cost.",
        "Trusts UC and rebooks for the next service.",
        "Honest “no repair needed” visits cost nothing extra.",
      ],
      partner: [
        "Verified 120 PSI gauge photo unlocks Verified Diagnostic Credit.",
        "High trust score for closing the job honestly.",
        "Inspection visits stop being loss-making.",
      ],
    },
  },
];

const GAUGE_TICKS = [0, 30, 60, 90, 120, 150, 180].map((psi) => {
  const angle = ((180 - psi) * Math.PI) / 180;
  return {
    psi,
    x1: 100 + 58 * Math.cos(angle),
    y1: 98 - 58 * Math.sin(angle),
    x2: 100 + 66 * Math.cos(angle),
    y2: 98 - 66 * Math.sin(angle),
  };
});

function GaugeVisual() {
  return (
    <svg
      viewBox="0 0 200 116"
      role="img"
      aria-label="Pressure gauge reading 65 PSI against a normal range of 110 to 130 PSI"
      className="mx-auto h-auto w-full max-w-[13rem]"
    >
      <path
        d="M30 98 A70 70 0 0 1 170 98"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M123.9 32.2 A70 70 0 0 1 145 44.4"
        fill="none"
        stroke="#10b981"
        strokeWidth="12"
        strokeLinecap="round"
      />
      {GAUGE_TICKS.map((tick) => (
        <line
          key={tick.psi}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke="#94a3b8"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
      <line
        x1="100"
        y1="98"
        x2="74"
        y2="42"
        stroke="#e11d48"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="100" cy="98" r="8" fill="#0f172a" />
      <circle cx="100" cy="98" r="2.6" fill="#f8fafc" />
      <text x="26" y="114" fontSize="9" fontWeight="600" fill="#64748b" textAnchor="middle">
        0
      </text>
      <text x="174" y="114" fontSize="9" fontWeight="600" fill="#64748b" textAnchor="middle">
        180
      </text>
    </svg>
  );
}

function QuoteCheck() {
  const [mode, setMode] = useState<QuoteMode>("current");
  const verified = mode === "verified";

  const segmentClass = (active: boolean) =>
    `rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
      active
        ? "bg-cobalt text-[#111827] shadow-sm"
        : "text-ink/65 hover:text-ink"
    }`;

  return (
    <div className="grid items-center gap-6 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:gap-8">
      <div className="mx-auto w-full max-w-[18rem]">
        <div className="rounded-[2rem] border border-ink/15 bg-black/60 p-2 shadow-2xl">
          <div className="overflow-hidden rounded-[1.55rem] bg-white text-left text-slate-900">
            <div className="flex items-center justify-between px-4 pb-2 pt-3">
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-slate-400">
                Customer app · Quote
              </span>
              <span className="flex gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              </span>
            </div>

            <div className="px-3">
              {verified ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-3.5">
                  <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[linear-gradient(160deg,#eef2f7,#dbe4ef)]">
                    <div className="absolute left-2 top-2 z-10 inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2 py-0.5 text-[0.55rem] font-medium text-white backdrop-blur">
                      Captured in-app · Gallery disabled
                    </div>
                    <div className="px-3 pb-1 pt-9">
                      <GaugeVisual />
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[0.6rem] font-semibold text-white shadow-sm">
                      <Check className="h-3 w-3" /> Verified Diagnostic
                    </span>
                    <span className="text-[0.58rem] font-medium uppercase tracking-[0.08em] text-slate-400">
                      Live gauge check
                    </span>
                  </div>

                  <dl className="mt-3 space-y-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[0.7rem] leading-snug">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-slate-500">Measured</dt>
                      <dd className="font-semibold text-rose-600">65 PSI</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-slate-500">Normal</dt>
                      <dd className="font-semibold text-slate-800">110–130 PSI</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-slate-500">Rate Card Verified</dt>
                      <dd className="font-semibold text-emerald-700">₹2,500</dd>
                    </div>
                  </dl>

                  <div className="mt-3 space-y-1.5">
                    <div className="rounded-xl bg-emerald-600 px-3 py-2.5 text-center text-xs font-semibold text-white shadow-sm">
                      Approve ₹2,500
                    </div>
                    <div className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-center text-xs font-semibold text-slate-700">
                      Pause 48h (₹0 revisit fee)
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-rose-500">
                        Added on-site
                      </p>
                      <p className="mt-1 text-sm font-semibold leading-snug text-slate-900">
                        AC Gas Refill — ₹2,800
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-rose-100 px-2 py-0.5 text-[0.58rem] font-semibold text-rose-600">
                      No proof
                    </span>
                  </div>

                  <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-white/80 px-3 py-2.5">
                    <Cross className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                    <p className="text-xs leading-snug text-slate-600">
                      No diagnostic proof attached
                    </p>
                  </div>

                  <div className="mt-3 rounded-xl bg-slate-900 px-4 py-2.5 text-center text-xs font-semibold text-white">
                    Approve Now
                  </div>
                </div>
              )}
            </div>

            <div className="px-4 pb-4 pt-3">
              <p className="text-[0.68rem] text-slate-500">
                Split AC · Appliance Repair · Base visit ₹499
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="min-w-0">
        <div
          role="group"
          aria-label="Quote display mode"
          className="inline-flex rounded-full border border-ink/10 bg-black/35 p-1"
        >
          <button
            type="button"
            onClick={() => setMode("current")}
            aria-pressed={!verified}
            className={segmentClass(!verified)}
          >
            Current UC Quote
          </button>
          <button
            type="button"
            onClick={() => setMode("verified")}
            aria-pressed={verified}
            className={segmentClass(verified)}
          >
            Verified Quote Lock
          </button>
        </div>

        <p
          className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${
            verified ? "text-emerald-200" : "text-rose-200"
          }`}
        >
          {verified ? (
            <Check className="h-4 w-4" />
          ) : (
            <Cross className="h-4 w-4" />
          )}
          {verified ? "Verified Quote Lock" : "Current UC Quote"}
        </p>
        <p className="mt-1.5 text-sm leading-6 text-ink/70">
          {verified
            ? "A live in-app gauge photo is read against UC’s rate card. The customer sees the measured PSI and the verified price before saying yes."
            : "A bare approval card appears while the AC is open. No pressure reading, no rate-card match — just a price and an Approve button."}
        </p>

        <div
          className={`mt-4 rounded-xl border px-4 py-3 text-sm leading-6 ${
            verified
              ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-50"
              : "border-rose-400/25 bg-rose-500/10 text-rose-50"
          }`}
        >
          {verified
            ? "A lightweight vision model reads the gauge against UC’s rate card and sends a plain-English Quote Reality Check to the customer’s phone."
            : "Quotes over ₹1,000 arrive with no proof, so the customer has to trust the technician’s word in their own living room."}
        </div>
      </div>
    </div>
  );
}

function OutcomeCard({
  title,
  side,
  items,
  current,
}: {
  title: string;
  side: "customer" | "partner";
  items: string[];
  current: boolean;
}) {
  const Icon = side === "customer" ? Search : TrendUp;

  return (
    <div
      className={`rounded-xl border p-4 ${
        current
          ? "border-ink/10 bg-black/25"
          : "border-emerald-400/20 bg-emerald-500/[0.06]"
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
            current
              ? "bg-rose-400/20 text-rose-200"
              : "bg-emerald-400/20 text-emerald-200"
          }`}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        <h4 className="mono-label text-ink/85">{title}</h4>
      </div>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-6 text-ink/80">
            <span
              aria-hidden="true"
              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                current ? "bg-rose-300/70" : "bg-emerald-300/80"
              }`}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function IncentiveSimulator() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>("leak");
  const [flow, setFlow] = useState<Flow>("current");
  const scenario = SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0];
  const active = scenario[flow];
  const current = flow === "current";

  return (
    <div>
      <div
        role="group"
        aria-label="Choose a visit scenario"
        className="flex flex-wrap gap-2"
      >
        {SCENARIOS.map((item) => {
          const selected = item.id === scenarioId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setScenarioId(item.id)}
              aria-pressed={selected}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                selected
                  ? "border-cobalt bg-cobalt text-[#111827] shadow-sm"
                  : "border-ink/10 bg-black/30 text-ink/65 hover:border-ink/25 hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        role="group"
        aria-label="Compare current and proposed flow"
        className="mt-4 grid grid-cols-2 gap-1 rounded-xl border border-ink/10 bg-black/35 p-1"
      >
        <button
          type="button"
          onClick={() => setFlow("current")}
          aria-pressed={current}
          className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-center text-[0.7rem] font-semibold leading-tight transition-colors sm:text-sm ${
            current
              ? "bg-rose-500/20 text-rose-100 shadow-sm ring-1 ring-rose-400/40"
              : "text-ink/60 hover:text-ink"
          }`}
        >
          <Cross className="h-3.5 w-3.5 shrink-0" /> Current UC Flow
        </button>
        <button
          type="button"
          onClick={() => setFlow("proposed")}
          aria-pressed={!current}
          className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-center text-[0.7rem] font-semibold leading-tight transition-colors sm:text-sm ${
            !current
              ? "bg-emerald-500/20 text-emerald-100 shadow-sm ring-1 ring-emerald-400/40"
              : "text-ink/60 hover:text-ink"
          }`}
        >
          <Check className="h-3.5 w-3.5 shrink-0" /> Proposed Guardrail Flow
        </button>
      </div>

      <div key={`${scenario.id}-${flow}`} className="reveal mt-4" aria-live="polite">
        <div className="grid gap-3 sm:grid-cols-2">
          <OutcomeCard
            title="Customer Outcome"
            side="customer"
            items={active.customer}
            current={current}
          />
          <OutcomeCard
            title="Partner Outcome"
            side="partner"
            items={active.partner}
            current={current}
          />
        </div>
      </div>
    </div>
  );
}

function tabClass(active: boolean): string {
  return `rounded-lg px-3.5 py-2 text-xs font-semibold leading-tight transition-colors sm:text-sm ${
    active
      ? "bg-cobalt text-[#111827] shadow-sm"
      : "text-ink/65 hover:bg-white/5 hover:text-ink"
  }`;
}

export function UrbanCompanyArtifact() {
  const [tab, setTab] = useState<Tab>("quote");

  return (
    <section
      aria-label="Interactive concept"
      className="mt-8 overflow-hidden rounded-2xl border border-ink/10 bg-surface shadow-xl"
    >
      <div className="flex flex-col gap-3 border-b border-ink/10 bg-black/20 px-4 py-4 sm:px-6">
        <p className="mono-label inline-flex items-center gap-2 text-muted">
          <span
            aria-hidden="true"
            className="inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
          />
          Interactive Concept · Not a live Urban Company screen
        </p>
        <div
          role="tablist"
          aria-label="Interactive concept views"
          className="grid gap-1 rounded-xl border border-ink/10 bg-black/30 p-1 sm:inline-flex sm:flex-wrap sm:justify-self-start"
        >
          <button
            type="button"
            role="tab"
            id="uc-tab-quote"
            aria-selected={tab === "quote"}
            aria-controls="uc-panel-quote"
            onClick={() => setTab("quote")}
            className={tabClass(tab === "quote")}
          >
            Customer Quote Check
          </button>
          <button
            type="button"
            role="tab"
            id="uc-tab-incentives"
            aria-selected={tab === "incentives"}
            aria-controls="uc-panel-incentives"
            onClick={() => setTab("incentives")}
            className={tabClass(tab === "incentives")}
          >
            Two-Sided Incentive Simulator
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {tab === "quote" ? (
          <div
            role="tabpanel"
            id="uc-panel-quote"
            aria-labelledby="uc-tab-quote"
          >
            <QuoteCheck />
          </div>
        ) : (
          <div
            role="tabpanel"
            id="uc-panel-incentives"
            aria-labelledby="uc-tab-incentives"
          >
            <IncentiveSimulator />
          </div>
        )}
      </div>
    </section>
  );
}
