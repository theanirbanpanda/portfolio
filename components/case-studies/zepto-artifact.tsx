"use client";

import { useState } from "react";
import { Check, Cross, Plus, Shield } from "@/components/icons";

type Tab = "trust" | "flows";
type Tier = "loyal" | "flagged";
type ScenarioId = "milk" | "upload" | "replacement";
type FlowCopy = { steps: [string, string, string]; outcome: string };

type Scenario = {
  id: ScenarioId;
  label: string;
  current: FlowCopy;
  proposed: FlowCopy;
};

const SCENARIOS: Scenario[] = [
  {
    id: "milk",
    label: "1. Sour Almond Milk (₹145)",
    current: {
      steps: [
        "Customer reports sour almond milk and is asked to upload a photo.",
        "Zap vision sees an intact, undamaged carton — no visible spoilage.",
        "Bot rejects the claim and routes the customer to support@zepto.com.",
      ],
      outcome:
        "Vision agent sees no damage → support@zepto.com → ₹5,000/mo user churns to Blinkit",
    },
    proposed: {
      steps: [
        "Customer taps “Sour / bad smell” — a sensory tag that skips vision entirely.",
        "High-trust tier (42 orders · 2% refunds) unlocks instant ₹145 credit.",
        "No photo loop, no email thread — resolution in one tap.",
      ],
      outcome: "Sensory tag skips vision → 1-tap ₹145 refund → Household retained",
    },
  },
  {
    id: "upload",
    label: "2. Photo Upload Crash Loop",
    current: {
      steps: [
        "Customer tries to upload spoilage evidence in the help flow.",
        "Upload fails twice, resets the form, and wipes the claim details.",
        "Customer is handed off to email support and starts over from zero.",
      ],
      outcome:
        "2× upload crash → Claim reset → support@zepto.com → Customer gives up",
    },
    proposed: {
      steps: [
        "Second upload failure is detected automatically — no customer action needed.",
        "Photo requirement drops; a pre-filled live resolution card opens.",
        "Agent confirms the item and triggers refund or replacement in-session.",
      ],
      outcome:
        "Two upload failures → Photo waived → Pre-filled live resolution card",
    },
  },
  {
    id: "replacement",
    label: "3. Spoiled Replacement Twice",
    current: {
      steps: [
        "Original order arrives spoiled; customer files a complaint.",
        "Replacement arrives spoiled too — so the customer opens a new dispute.",
        "Support asks for photos again; refund takes days and trust is gone.",
      ],
      outcome:
        "Spoiled replacement → New dispute from scratch → Loyal household churns",
    },
    proposed: {
      steps: [
        "Replacement is flagged as a double-failure on the same order.",
        "Original payment auto-refunds plus a goodwill credit — no new ticket.",
        "2-hour dark-store SKU alert pulls the suspect batch before more orders ship.",
      ],
      outcome:
        "Double failure → Auto-refund + goodwill credit → Batch pulled in 2 hours",
    },
  },
];

function MilkCartonIcon() {
  return (
    <svg
      viewBox="0 0 48 56"
      role="img"
      aria-label="Almond milk carton"
      className="h-10 w-10"
    >
      <path
        d="M12 18 24 8l12 10v26a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V18Z"
        fill="#ffffff"
        stroke="#7c3aed"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M12 18h24M24 8v10"
        stroke="#7c3aed"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="17" y="27" width="14" height="12" rx="2" fill="#ede9fe" />
      <path
        d="M20 33h8M20 36h5"
        stroke="#7c3aed"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TrustTierResolution() {
  const [tier, setTier] = useState<Tier>("loyal");
  const loyal = tier === "loyal";

  const segmentClass = (active: boolean) =>
    `rounded-xl px-3.5 py-2.5 text-xs font-semibold leading-tight transition-colors ${
      active
        ? "bg-cobalt text-[#111827] shadow-sm"
        : "text-ink/65 hover:bg-white/5 hover:text-ink"
    }`;

  return (
    <div className="grid items-center gap-6 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:gap-8">
      <div className="mx-auto w-full max-w-[18rem]">
        <div className="rounded-[2rem] border border-ink/15 bg-black/60 p-2 shadow-2xl">
          <div className="overflow-hidden rounded-[1.55rem] bg-white text-left text-slate-900">
            <div className="flex items-center justify-between px-4 pb-2 pt-3">
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Zepto app · Order help
              </span>
              <span className="flex gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              </span>
            </div>

            <div className="px-3 pb-4">
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-violet-50">
                  <MilkCartonIcon />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug text-slate-900">
                    ₹145 Sour Almond Milk
                  </p>
                  <p className="mt-0.5 text-[0.68rem] text-slate-500">
                    500 ml · Delivered 9 min ago
                  </p>
                  <span className="mt-2 inline-flex items-center rounded-full bg-violet-100 px-2 py-0.5 text-[0.58rem] font-semibold text-violet-700">
                    Non-Visual Spoilage
                  </span>
                </div>
              </div>

              {loyal ? (
                <div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[0.6rem] font-semibold text-white shadow-sm">
                    <Check className="h-3 w-3" />
                    High-Trust Tier · Vision Check Skipped
                  </span>
                  <p className="mt-3 text-xs font-medium leading-5 text-slate-700">
                    Camera can’t verify sour milk
                    <br />— instant resolution unlocked
                  </p>
                  <div className="mt-3 space-y-1.5">
                    <div className="rounded-xl bg-emerald-600 px-3 py-2.5 text-center text-xs font-semibold text-white shadow-sm">
                      Instant ₹145 Refund to Source
                    </div>
                    <div className="rounded-xl border border-emerald-300 bg-white px-3 py-2.5 text-center text-xs font-semibold text-emerald-800">
                      ₹145 Zepto Wallet
                    </div>
                  </div>
                  <p className="mt-2 text-center text-[0.6rem] text-slate-500">
                    Loyal Daily Buyer · 42 orders · 2% refunds
                  </p>
                </div>
              ) : (
                <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-1 text-[0.6rem] font-semibold text-white shadow-sm">
                    <Shield className="h-3 w-3" />
                    Standard Verification
                  </span>
                  <p className="mt-3 text-xs font-medium leading-5 text-slate-700">
                    Upload a photo of the batch/expiry date on the carton.
                  </p>
                  <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-dashed border-slate-300 bg-white p-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                      <Plus className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.68rem] font-semibold text-slate-800">
                        Batch-date photo required
                      </p>
                      <p className="text-[0.58rem] text-slate-500">
                        Camera upload · Gallery disabled
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 rounded-xl bg-slate-900 px-3 py-2.5 text-center text-xs font-semibold text-white">
                    Upload Batch-Date Photo
                  </div>
                  <p className="mt-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[0.62rem] leading-snug text-amber-900">
                    <strong className="font-semibold">
                      2× upload-fail escape hatch:
                    </strong>{" "}
                    after two failed uploads, the photo is waived and a
                    pre-filled live resolution card opens.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="min-w-0">
        <div
          role="group"
          aria-label="Customer trust tier"
          className="grid gap-1 rounded-2xl border border-ink/10 bg-black/35 p-1 sm:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => setTier("loyal")}
            aria-pressed={loyal}
            className={segmentClass(loyal)}
          >
            Loyal Daily Buyer (42 orders · 2% refunds)
          </button>
          <button
            type="button"
            onClick={() => setTier("flagged")}
            aria-pressed={!loyal}
            className={segmentClass(!loyal)}
          >
            New / Flagged Account (1 order)
          </button>
        </div>

        <p
          className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${
            loyal ? "text-emerald-200" : "text-amber-100"
          }`}
        >
          {loyal ? (
            <Check className="h-4 w-4" />
          ) : (
            <Shield className="h-4 w-4" />
          )}
          {loyal
            ? "High-Trust Tier · Vision Check Skipped"
            : "Standard Verification"}
        </p>
        <p className="mt-1.5 text-sm leading-6 text-ink/70">
          {loyal
            ? "42 orders and a 2% refund rate clear the loyalty bar. A non-visual spoilage reason skips the camera check and unlocks one-tap resolution under the ₹250 cap."
            : "New or flagged accounts stay in the standard evidence flow — protecting margin from refund-abuse rings without punishing loyal households."}
        </p>

        <div
          className={`mt-4 rounded-xl border px-4 py-3 text-sm leading-6 ${
            loyal
              ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-50"
              : "border-amber-400/25 bg-amber-500/10 text-amber-50"
          }`}
        >
          {loyal
            ? "Camera can’t verify sour milk — so the flow stops pretending it can. The refund is instant and the household stays with Zepto."
            : "If uploads fail twice, the photo requirement drops and a pre-filled live resolution card opens automatically — no dead-end email loop."}
        </div>
      </div>
    </div>
  );
}

function FlowColumn({
  title,
  copy,
  current,
}: {
  title: string;
  copy: FlowCopy;
  current: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        current
          ? "border-rose-400/20 bg-rose-500/[0.06]"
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
          {current ? (
            <Cross className="h-3.5 w-3.5" />
          ) : (
            <Check className="h-3.5 w-3.5" />
          )}
        </span>
        <h4 className="text-sm font-semibold text-ink/90">{title}</h4>
      </div>

      <ol className="mt-3 space-y-2.5">
        {copy.steps.map((step, index) => (
          <li key={step} className="flex gap-2.5 text-sm leading-6 text-ink/80">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.65rem] font-bold ${
                current
                  ? "bg-rose-400/20 text-rose-200"
                  : "bg-emerald-400/20 text-emerald-200"
              }`}
            >
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <div
        className={`mt-4 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs font-medium leading-snug sm:text-sm ${
          current
            ? "border-rose-400/30 bg-rose-500/10 text-rose-50"
            : "border-emerald-400/30 bg-emerald-500/10 text-emerald-50"
        }`}
      >
        {current ? (
          <Cross className="mt-0.5 h-4 w-4 shrink-0" />
        ) : (
          <Check className="mt-0.5 h-4 w-4 shrink-0" />
        )}
        <p>
          <span className="mr-1.5 text-[0.62rem] font-semibold uppercase tracking-wider opacity-70">
            Outcome
          </span>
          {copy.outcome}
        </p>
      </div>
    </div>
  );
}

function FlowComparison() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>("milk");
  const scenario =
    SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0];

  return (
    <div>
      <div
        role="group"
        aria-label="Choose a dispute scenario"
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
        key={scenario.id}
        className="reveal mt-4 grid gap-3 md:grid-cols-2"
        aria-live="polite"
      >
        <FlowColumn
          title="Current Zap Flow"
          copy={scenario.current}
          current
        />
        <FlowColumn
          title="Proposed Retention Flow"
          copy={scenario.proposed}
          current={false}
        />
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

export function ZeptoArtifact() {
  const [tab, setTab] = useState<Tab>("trust");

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
          INTERACTIVE CONCEPT · NOT A LIVE ZEPTO SCREEN
        </p>
        <div
          role="tablist"
          aria-label="Interactive concept views"
          className="grid gap-1 rounded-xl border border-ink/10 bg-black/30 p-1 sm:inline-flex sm:flex-wrap sm:justify-self-start"
        >
          <button
            type="button"
            role="tab"
            id="zepto-tab-trust"
            aria-selected={tab === "trust"}
            aria-controls="zepto-panel-trust"
            onClick={() => setTab("trust")}
            className={tabClass(tab === "trust")}
          >
            Trust-Tiered Resolution
          </button>
          <button
            type="button"
            role="tab"
            id="zepto-tab-flows"
            aria-selected={tab === "flows"}
            aria-controls="zepto-panel-flows"
            onClick={() => setTab("flows")}
            className={tabClass(tab === "flows")}
          >
            Current Zap vs. Retention-First Flow
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {tab === "trust" ? (
          <div
            role="tabpanel"
            id="zepto-panel-trust"
            aria-labelledby="zepto-tab-trust"
          >
            <TrustTierResolution />
          </div>
        ) : (
          <div
            role="tabpanel"
            id="zepto-panel-flows"
            aria-labelledby="zepto-tab-flows"
          >
            <FlowComparison />
          </div>
        )}
      </div>
    </section>
  );
}
