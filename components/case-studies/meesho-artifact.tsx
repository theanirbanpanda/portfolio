"use client";

import { useId, useState } from "react";
import { Check, Cross, Sparkle } from "@/components/icons";

type Tab = "buyer" | "disputes";
type PhotoMode = "studio" | "verified";
type ScenarioId = "doorstep" | "brick" | "repeat";
type Flow = "current" | "proposed";

type FlowCopy = { steps: [string, string, string]; outcome: string };

type Scenario = {
  id: ScenarioId;
  label: string;
  current: FlowCopy;
  proposed: FlowCopy;
};

const SCENARIOS: Scenario[] = [
  {
    id: "doorstep",
    label: "1. Broken Stand at Doorstep",
    current: {
      steps: [
        "Buyer uploads a damaged-item photo and the return is auto-approved.",
        "Valmo rider reaches the doorstep for pickup.",
        "Rider rejects the item as “not in original condition” — after 3 failed attempts, the return window locks.",
      ],
      outcome: "Rider rejects 3× → Return window locked",
    },
    proposed: {
      steps: [
        "Buyer’s damaged-item photo is approved and locked as the defect reference.",
        "That exact photo appears on the Valmo rider’s pickup screen.",
        "Rider checks “Does this match the approved defect?” → yes → pickup completes.",
      ],
      outcome: "Approved defect photo locked on Valmo app → Picked up in 1 attempt",
    },
  },
  {
    id: "brick",
    label: "2. Brick Swapped for ₹349 Kurta",
    current: {
      steps: [
        "Buyer returns a brick in place of the ₹349 kurta.",
        "Seller ships an unboxing video as proof of the swap.",
        "Automated review rejects the video and deducts the seller payout.",
      ],
      outcome: "Seller video auto-rejected → ₹157 loss",
    },
    proposed: {
      steps: [
        "Origin-hub scan records parcel weight in grams at dispatch.",
        "Return-hub scan is +420g heavier → anti-gaming check flags it.",
        "Async VLM compares verified live photo, claim photo, and pickup photo → 94% mismatch.",
      ],
      outcome: "Hub weight delta +420g + VLM mismatch 94% → Seller protected",
    },
  },
  {
    id: "repeat",
    label: "3. Repeat Fraud Address",
    current: {
      steps: [
        "Same address files swap/brick returns across multiple sellers.",
        "No cross-seller block catches the pattern.",
        "Address places another COD order; the next seller takes the loss.",
      ],
      outcome: "Same address orders again",
    },
    proposed: {
      steps: [
        "Address hits ≥2 verified swap/brick returns.",
        "Account silently flips to Prepaid-Only + Open-Box Pickup.",
        "Next order is prepaid and checked at the door before payment releases.",
      ],
      outcome: "Auto-flagged ≥2 swaps → Prepaid-Only + Open-Box Pickup",
    },
  },
];

const KURTA_PATH =
  "M86 44 L58 58 L38 104 L58 114 L70 90 V184 H170 V90 L182 114 L202 104 L182 58 L154 44 Q120 68 86 44 Z";

function KurtaVisual({ mode }: { mode: PhotoMode }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const studio = mode === "studio";

  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label={
        studio
          ? "Studio retouched photo of a maroon kurta"
          : "Natural daylight in-app photo of a maroon kurta"
      }
      className="h-full w-full"
    >
      <defs>
        {studio ? (
          <radialGradient id={`bg-${uid}`} cx="32%" cy="24%" r="86%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="48%" stopColor="#ffe4e6" />
            <stop offset="100%" stopColor="#fda4af" />
          </radialGradient>
        ) : (
          <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f5f5f4" />
            <stop offset="55%" stopColor="#e7e5e4" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        )}
        <linearGradient id={`fabric-${uid}`} x1="0" y1="0" x2="1" y2="1">
          {studio ? (
            <>
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="45%" stopColor="#be123c" />
              <stop offset="100%" stopColor="#881337" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#9f3a42" />
              <stop offset="50%" stopColor="#823038" />
              <stop offset="100%" stopColor="#5f232b" />
            </>
          )}
        </linearGradient>
        <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <pattern
          id={`weave-${uid}`}
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 7 L7 0"
            stroke="#ffffff"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <circle cx="1.5" cy="1.5" r="0.7" fill="#ffffff" fillOpacity="0.12" />
        </pattern>
        <clipPath id={`clip-${uid}`}>
          <path d={KURTA_PATH} />
        </clipPath>
      </defs>

      <rect width="240" height="240" fill={`url(#bg-${uid})`} />

      {studio ? (
        <>
          <circle cx="120" cy="104" r="88" fill="#ffffff" opacity="0.5" />
          <path
            d="M26 0 L92 0 L16 240 L-50 240 Z"
            fill="#ffffff"
            opacity="0.2"
          />
          <ellipse cx="120" cy="204" rx="68" ry="11" fill="#9f1239" opacity="0.18" />
        </>
      ) : (
        <>
          <path
            d="M-24 196 L118 -24 L176 -24 L34 196 Z"
            fill="#ffffff"
            opacity="0.38"
          />
          <path
            d="M52 240 L204 -8 L236 -8 L84 240 Z"
            fill="#ffffff"
            opacity="0.2"
          />
          <ellipse cx="126" cy="204" rx="64" ry="10" fill="#44403c" opacity="0.22" />
        </>
      )}

      <g>
        <path d={KURTA_PATH} fill={`url(#fabric-${uid})`} />
        {!studio ? <path d={KURTA_PATH} fill={`url(#weave-${uid})`} /> : null}

        <g clipPath={`url(#clip-${uid})`}>
          {studio ? (
            <>
              <path
                d="M62 60 L86 44 Q120 68 154 44 L178 60 Q160 94 120 86 Q80 94 62 60 Z"
                fill="#ffffff"
                opacity="0.16"
              />
              <rect
                x="94"
                y="40"
                width="12"
                height="150"
                fill={`url(#sheen-${uid})`}
              />
            </>
          ) : (
            <>
              <path d="M70 90 V184 H106 L98 78 Z" fill="#000000" opacity="0.16" />
              <rect
                x="84"
                y="40"
                width="12"
                height="150"
                fill={`url(#sheen-${uid})`}
                opacity="0.4"
              />
            </>
          )}
        </g>

        <path
          d="M86 44 Q120 68 154 44"
          fill="none"
          stroke={studio ? "#fecdd3" : "#c48a8e"}
          strokeWidth="2.4"
          opacity="0.85"
        />
        <path
          d="M92 47 Q120 65 148 47"
          fill="none"
          stroke="#000000"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />

        <rect
          x="115"
          y="56"
          width="10"
          height="72"
          rx="2"
          fill="#000000"
          opacity="0.2"
        />
        {[68, 84, 100, 116].map((cy) => (
          <circle
            key={cy}
            cx="120"
            cy={cy}
            r="2"
            fill={studio ? "#fecdd3" : "#d6a3a6"}
            opacity="0.9"
          />
        ))}

        <path
          d="M72 177 H168"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <path
          d="M70 158 V184 M170 158 V184"
          stroke="#000000"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}

function BuyerPreview() {
  const [mode, setMode] = useState<PhotoMode>("verified");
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
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Buyer app · Product card
              </span>
              <span className="flex gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              </span>
            </div>

            <div
              className={`relative mx-3 overflow-hidden rounded-2xl border transition-colors ${
                verified ? "border-emerald-200" : "border-rose-200"
              }`}
            >
              <div className="aspect-square w-full">
                <KurtaVisual mode={mode} />
              </div>

              <div className="absolute left-2.5 top-2.5">
                {verified ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[0.62rem] font-semibold text-white shadow-sm">
                    <Check className="h-3 w-3" /> Real Photo Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[0.62rem] font-semibold text-slate-700 shadow-sm backdrop-blur">
                    <Sparkle className="h-3 w-3" /> Studio Retouched
                  </span>
                )}
              </div>

              <div
                className={`absolute inset-x-0 bottom-0 px-2.5 pb-2 pt-8 ${
                  verified
                    ? "bg-gradient-to-t from-slate-950/80 to-transparent"
                    : "bg-gradient-to-t from-rose-950/65 to-transparent"
                }`}
              >
                <p className="text-[0.6rem] font-medium uppercase leading-snug tracking-[0.05em] text-white/90">
                  {verified
                    ? "Natural Daylight · Captured In-App · Gallery Disabled"
                    : "Studio Lighting · Retouched Color · High Gloss"}
                </p>
              </div>
            </div>

            <div className="px-4 pb-4 pt-3">
              <p className="text-sm font-semibold leading-snug text-slate-900">
                ₹349 Cotton-Blend Kurta (Maroon)
              </p>
              <p className="mt-1 text-[0.68rem] text-slate-500">
                Sizes S–XXL · COD available
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="min-w-0">
        <div
          role="group"
          aria-label="Product photo mode"
          className="inline-flex rounded-full border border-ink/10 bg-black/35 p-1"
        >
          <button
            type="button"
            onClick={() => setMode("studio")}
            aria-pressed={!verified}
            className={segmentClass(!verified)}
          >
            Studio Photo
          </button>
          <button
            type="button"
            onClick={() => setMode("verified")}
            aria-pressed={verified}
            className={segmentClass(verified)}
          >
            Verified Live Shot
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
            <Sparkle className="h-4 w-4" />
          )}
          {verified ? "Verified Live Shot" : "Studio Photo"}
        </p>
        <p className="mt-1.5 text-sm leading-6 text-ink/70">
          {verified
            ? "One unedited in-app camera shot per color variant. Gallery uploads are disabled, so buyers see the real fabric and shade before checkout."
            : "Polished studio lighting and retouched color. Leaves fabric and shade to the buyer’s imagination — so they order to check and return."}
        </p>

        <div
          className={`mt-4 rounded-xl border px-4 py-3 text-sm leading-6 ${
            verified
              ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-50"
              : "border-rose-400/25 bg-rose-500/10 text-rose-50"
          }`}
        >
          {verified
            ? "Sets fabric & shade expectations before checkout — cuts preventable “order-to-check” returns."
            : "Bright retouched photos hide fabric and true shade — driving preventable “order-to-check” returns."}
        </div>
      </div>
    </div>
  );
}

function DisputeSimulator() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>("doorstep");
  const [flow, setFlow] = useState<Flow>("current");
  const scenario = SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0];
  const active = scenario[flow];
  const current = flow === "current";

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
          <Cross className="h-3.5 w-3.5 shrink-0" /> Current Meesho Flow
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
        <ol className="grid gap-2 sm:grid-cols-3">
          {active.steps.map((step, index) => (
            <li
              key={step}
              className={`rounded-xl border p-3.5 ${
                current
                  ? "border-ink/10 bg-black/25"
                  : "border-emerald-400/20 bg-emerald-500/[0.06]"
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[0.65rem] font-bold ${
                  current
                    ? "bg-rose-400/20 text-rose-200"
                    : "bg-emerald-400/20 text-emerald-200"
                }`}
              >
                {index + 1}
              </span>
              <p className="mt-2.5 text-sm leading-6 text-ink/80">{step}</p>
            </li>
          ))}
        </ol>

        <div
          className={`mt-3 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium leading-snug ${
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
            <span className="mr-1.5 text-[0.65rem] font-semibold uppercase tracking-wider opacity-70">
              Outcome
            </span>
            {active.outcome}
          </p>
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

export function MeeshoArtifact() {
  const [tab, setTab] = useState<Tab>("buyer");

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
          Interactive Concept · Not a live Meesho screen
        </p>
        <div
          role="tablist"
          aria-label="Interactive concept views"
          className="grid gap-1 rounded-xl border border-ink/10 bg-black/30 p-1 sm:inline-flex sm:flex-wrap sm:justify-self-start"
        >
          <button
            type="button"
            role="tab"
            id="meesho-tab-buyer"
            aria-selected={tab === "buyer"}
            aria-controls="meesho-panel-buyer"
            onClick={() => setTab("buyer")}
            className={tabClass(tab === "buyer")}
          >
            Buyer View (Real Photo Verified)
          </button>
          <button
            type="button"
            role="tab"
            id="meesho-tab-disputes"
            aria-selected={tab === "disputes"}
            aria-controls="meesho-panel-disputes"
            onClick={() => setTab("disputes")}
            className={tabClass(tab === "disputes")}
          >
            Dispute Flow Simulator
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {tab === "buyer" ? (
          <div
            role="tabpanel"
            id="meesho-panel-buyer"
            aria-labelledby="meesho-tab-buyer"
          >
            <BuyerPreview />
          </div>
        ) : (
          <div
            role="tabpanel"
            id="meesho-panel-disputes"
            aria-labelledby="meesho-tab-disputes"
          >
            <DisputeSimulator />
          </div>
        )}
      </div>
    </section>
  );
}
