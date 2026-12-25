"use client";

import { useState } from "react";
import { Check, Cross, Shield, Sparkle } from "@/components/icons";

type Tab = "sip" | "mcp";
type SipMode = "current" | "shield";
type PromptId = "overlap" | "tax";

type McpPrompt = {
  id: PromptId;
  label: string;
  tool: string;
  response: Record<string, unknown>;
  insight: string;
};

const SIP_COPY: Record<
  SipMode,
  {
    title: string;
    description: string;
    steps: [string, string, string];
    outcome: string;
  }
> = {
  current: {
    title: "Buried 4-tap Skip → NACH bounce → Cancel",
    description:
      "In Month 4, a tight month pushes a ₹5,000/mo SIP user through a buried skip path — then a bounce fee and red XIRR trigger a permanent cancel.",
    steps: [
      "Buried 4-tap Skip → no rescue before a tight month’s debit.",
      "Missed debit triggers a ₹500 bank NACH bounce fee.",
      "User panics at -5.8% XIRR and taps Cancel SIP.",
    ],
    outcome: "Churned before Quarter 2",
  },
  shield: {
    title: "T-3 Shield + Drawdown Pause",
    description:
      "The shield intercepts both failure moments before they compound: liquidity three days early, then exit-cost clarity when the user is about to cancel.",
    steps: [
      "T-3 Liquidity Shield offers Skip This Month (₹0 fee) or Step-Down to ₹500.",
      "Red-Drawdown Interceptor shows Exit Load: ₹185 · STCG Tax: ₹0.",
      "Primary CTA defaults to Pause 2 Months (Keep Mandate Active).",
    ],
    outcome: "SIP mandate survives the tight month — habit intact into Quarter 2",
  },
};

const MCP_PROMPTS: McpPrompt[] = [
  {
    id: "overlap",
    label: '"Check my ₹12.4L portfolio for Indian MF + US Tech overlap"',
    tool: "groww_mcp.get_portfolio_summary",
    response: {
      as_of: "2026-12-24",
      total_value_inr: 1240000,
      mf_equity_allocation_pct: 62.4,
      us_tech_direct_pct: 24.8,
      overlap_pct: 18.4,
      overlapping_holdings: ["NVDA", "MSFT", "AAPL"],
    },
    insight:
      "₹2.29L of your portfolio is effectively double-counted: Indian flexi-cap funds already hold the same US tech names you buy directly. Trimming overlap frees concentration budget without reducing your India growth exposure.",
  },
  {
    id: "tax",
    label: '"Find STCG tax-loss harvesting opportunities before March 31"',
    tool: "groww_mcp.get_tax_lots",
    response: {
      as_of: "2026-12-24",
      harvestable_stcg_loss_inr: 27400,
      estimated_tax_saved_inr: 5480,
      positions: [
        { symbol: "WIPRO", unrealized_loss_inr: 14200 },
        { symbol: "INFY", unrealized_loss_inr: 8900 },
        { symbol: "PAYTM", unrealized_loss_inr: 4300 },
      ],
      order_execution: "disabled",
    },
    insight:
      "₹27,400 in short-term losses can offset taxable STCG before March 31 — an estimated ₹5,480 tax saving at a 20% slab. This is a read-only plan; nothing is sold until you approve it inside Groww.",
  },
];

function SipPhone({ mode }: { mode: SipMode }) {
  const current = mode === "current";

  return (
    <div className="mx-auto w-full max-w-[18rem]">
      <div className="rounded-[2rem] border border-ink/15 bg-black/60 p-2 shadow-2xl">
        <div className="overflow-hidden rounded-[1.55rem] bg-white text-left text-slate-900">
          <div className="flex items-center justify-between px-4 pb-2 pt-3">
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
              Groww app · SIP mandate
            </span>
            <span className="flex gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            </span>
          </div>

          <div className="px-3 pb-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[0.62rem] font-medium text-slate-500">
                    Month 4 · ₹5,000/mo SIP
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    Invested ₹20,000
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-rose-100 px-2 py-0.5 text-[0.6rem] font-bold text-rose-700">
                  -5.8% XIRR
                </span>
              </div>
            </div>

            {current ? (
              <>
                <div className="mt-2.5 rounded-xl border border-slate-200 p-3">
                  <p className="text-[0.65rem] font-semibold text-slate-800">
                    Manage SIP
                  </p>
                  <div className="mt-2 space-y-1.5 text-[0.62rem]">
                    <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2 py-1.5 text-slate-500">
                      <span>Account settings</span>
                      <span aria-hidden="true">›</span>
                    </div>
                    <div className="ml-2 flex items-center justify-between rounded-lg bg-slate-50 px-2 py-1.5 text-slate-500">
                      <span>SIP settings</span>
                      <span aria-hidden="true">›</span>
                    </div>
                    <div className="ml-4 flex items-center justify-between rounded-lg bg-slate-50 px-2 py-1.5 text-slate-500">
                      <span>Mandate options</span>
                      <span aria-hidden="true">›</span>
                    </div>
                    <div className="ml-6 flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 px-2 py-1.5 text-amber-900">
                      <span className="font-semibold">Skip installment</span>
                      <span className="text-[0.52rem] font-bold uppercase tracking-wide">
                        4 taps
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3">
                  <p className="text-[0.65rem] font-semibold text-rose-800">
                    ₹500 bank NACH bounce
                  </p>
                  <p className="mt-0.5 text-[0.58rem] leading-snug text-rose-700">
                    Auto-debit missed · penalty + mandate at risk
                  </p>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-3">
                  <div>
                    <p className="text-[0.65rem] font-semibold text-slate-900">
                      Panic at -5.8% XIRR
                    </p>
                    <p className="text-[0.58rem] text-slate-500">
                      No drawdown context
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[0.6rem] font-semibold text-white">
                    Cancel SIP
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="mt-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[0.58rem] font-semibold text-white">
                    <Check className="h-3 w-3" />
                    T-3 Liquidity Shield
                  </span>
                  <p className="mt-2 text-[0.68rem] font-semibold leading-snug text-slate-800">
                    Tight this month? Skip 1 installment or Step-Down to ₹500.
                  </p>
                  <div className="mt-2 space-y-1.5">
                    <div className="rounded-lg bg-emerald-600 px-2.5 py-2 text-center text-[0.62rem] font-semibold text-white shadow-sm">
                      Skip This Month (₹0 fee)
                    </div>
                    <div className="rounded-lg border border-emerald-300 bg-white px-2.5 py-2 text-center text-[0.62rem] font-semibold text-emerald-800">
                      Step-Down to ₹500
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3">
                  <p className="text-[0.65rem] font-semibold text-amber-950">
                    Red-Drawdown Interceptor
                  </p>
                  <p className="mt-1 text-[0.58rem] leading-snug text-amber-900/80">
                    Red-day SIPs buy more units at lower NAV.
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    <div className="rounded-lg border border-amber-200 bg-white/80 px-2 py-1.5">
                      <p className="text-[0.52rem] uppercase tracking-wide text-amber-700">
                        Exit Load
                      </p>
                      <p className="text-[0.68rem] font-bold text-slate-900">
                        ₹185
                      </p>
                    </div>
                    <div className="rounded-lg border border-amber-200 bg-white/80 px-2 py-1.5">
                      <p className="text-[0.52rem] uppercase tracking-wide text-amber-700">
                        STCG Tax
                      </p>
                      <p className="text-[0.68rem] font-bold text-slate-900">
                        ₹0
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 rounded-lg bg-slate-900 px-2.5 py-2 text-center text-[0.6rem] font-semibold leading-tight text-white">
                    Pause 2 Months (Keep Mandate Active)
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SipShieldSimulator() {
  const [mode, setMode] = useState<SipMode>("current");
  const current = mode === "current";
  const copy = SIP_COPY[mode];

  return (
    <div className="grid items-center gap-6 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:gap-8">
      <SipPhone mode={mode} />

      <div className="min-w-0">
        <div
          role="group"
          aria-label="SIP shield simulation mode"
          className="grid gap-1 rounded-xl border border-ink/10 bg-black/35 p-1 sm:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => setMode("current")}
            aria-pressed={current}
            className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-center text-[0.7rem] font-semibold leading-tight transition-colors sm:text-sm ${
              current
                ? "bg-rose-500/20 text-rose-100 shadow-sm ring-1 ring-rose-400/40"
                : "text-ink/60 hover:text-ink"
            }`}
          >
            <Cross className="h-3.5 w-3.5 shrink-0" /> Current Groww Flow
          </button>
          <button
            type="button"
            onClick={() => setMode("shield")}
            aria-pressed={!current}
            className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-center text-[0.7rem] font-semibold leading-tight transition-colors sm:text-sm ${
              !current
                ? "bg-emerald-500/20 text-emerald-100 shadow-sm ring-1 ring-emerald-400/40"
                : "text-ink/60 hover:text-ink"
            }`}
          >
            <Check className="h-3.5 w-3.5 shrink-0" /> T-3 Shield + Drawdown
            Pause
          </button>
        </div>

        <div key={mode} className="reveal" aria-live="polite">
          <p
            className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${
              current ? "text-rose-200" : "text-emerald-200"
            }`}
          >
            {current ? (
              <Cross className="h-4 w-4" />
            ) : (
              <Check className="h-4 w-4" />
            )}
            {copy.title}
          </p>
          <p className="mt-1.5 text-sm leading-6 text-ink/70">
            {copy.description}
          </p>

          <ol className="mt-4 space-y-2">
            {copy.steps.map((step, index) => (
              <li
                key={step}
                className="flex gap-2.5 text-sm leading-6 text-ink/70"
              >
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
            className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium leading-snug ${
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
              {copy.outcome}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function McpPreview() {
  const [promptId, setPromptId] = useState<PromptId>("overlap");
  const prompt =
    MCP_PROMPTS.find((item) => item.id === promptId) ?? MCP_PROMPTS[0];

  return (
    <div>
      <div className="flex items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/15 text-emerald-200">
          <Shield className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-emerald-100 sm:text-xs">
            READ-ONLY MCP · ORDER EXECUTION DISABLED · HUMAN OAUTH ONLY
          </p>
          <p className="mt-1 text-xs leading-5 text-emerald-50/65">
            Hard-locked read scopes only — no order endpoints, no write scopes,
            human-approved OAuth session.
          </p>
        </div>
      </div>

      <div
        role="group"
        aria-label="Choose an MCP sample prompt"
        className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap"
      >
        {MCP_PROMPTS.map((item) => {
          const selected = item.id === promptId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setPromptId(item.id)}
              aria-pressed={selected}
              className={`rounded-full border px-3.5 py-2 text-left text-xs font-medium leading-snug transition-colors sm:text-[0.78rem] ${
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
        key={prompt.id}
        className="reveal mt-4 overflow-hidden rounded-2xl border border-ink/10 bg-black/40 shadow-lg"
        aria-live="polite"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 bg-white/[0.04] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-rose-400/70" />
              <span className="h-2 w-2 rounded-full bg-amber-300/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
            </span>
            <span className="text-xs font-semibold text-ink/80">
              AI client · Claude / Cursor MCP
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-ink/10 bg-black/30 px-2.5 py-1 text-[0.6rem] font-semibold text-ink/60">
            <Shield className="h-3 w-3" /> read-only session
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="rounded-xl border border-ink/10 bg-black/25 p-3.5">
            <p className="text-[0.62rem] font-semibold uppercase tracking-wider text-muted">
              You
            </p>
            <p className="mt-1.5 text-sm leading-6 text-ink/85">
              {prompt.label}
            </p>
          </div>

          <div className="mt-3 rounded-xl border border-cobalt/20 bg-cobalt/[0.06] p-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cobalt/20 bg-cobalt/15 px-2.5 py-1 font-mono text-[0.68rem] font-semibold text-cobalt">
                <Sparkle className="h-3 w-3" /> {prompt.tool}
              </span>
              <span className="text-[0.62rem] text-muted">
                tool call · read scope verified
              </span>
            </div>
            <div className="mt-2.5 overflow-x-auto rounded-lg border border-ink/10 bg-black/45 p-2.5 sm:p-3">
              <pre className="whitespace-pre text-[0.54rem] leading-[1.1rem] text-ink/75 sm:text-[0.68rem] sm:leading-5">
                <code>{JSON.stringify(prompt.response, null, 2)}</code>
              </pre>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-3.5">
            <p className="text-[0.62rem] font-semibold uppercase tracking-wider text-emerald-200">
              Plain-English insight
            </p>
            <p className="mt-1.5 text-sm leading-6 text-ink/80">
              {prompt.insight}
            </p>
          </div>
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

export function GrowwArtifact() {
  const [tab, setTab] = useState<Tab>("sip");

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
          INTERACTIVE CONCEPT · NOT A LIVE GROWW SCREEN
        </p>
        <div
          role="tablist"
          aria-label="Interactive concept views"
          className="grid gap-1 rounded-xl border border-ink/10 bg-black/30 p-1 sm:inline-flex sm:flex-wrap sm:justify-self-start"
        >
          <button
            type="button"
            role="tab"
            id="groww-tab-sip"
            aria-selected={tab === "sip"}
            aria-controls="groww-panel-sip"
            onClick={() => setTab("sip")}
            className={tabClass(tab === "sip")}
          >
            Early Leak — SIP Shield Simulator
          </button>
          <button
            type="button"
            role="tab"
            id="groww-tab-mcp"
            aria-selected={tab === "mcp"}
            aria-controls="groww-panel-mcp"
            onClick={() => setTab("mcp")}
            className={tabClass(tab === "mcp")}
          >
            Graduation Leak — Read-Only Groww MCP Preview
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {tab === "sip" ? (
          <div
            role="tabpanel"
            id="groww-panel-sip"
            aria-labelledby="groww-tab-sip"
          >
            <SipShieldSimulator />
          </div>
        ) : (
          <div
            role="tabpanel"
            id="groww-panel-mcp"
            aria-labelledby="groww-tab-mcp"
          >
            <McpPreview />
          </div>
        )}
      </div>
    </section>
  );
}
