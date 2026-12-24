"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "./icons";
import { TeardownDiagram } from "./teardown-diagram";
import { LiveDot } from "./ui";

export type ExplorerTeardown = {
  slug: string;
  product: string;
  category: string;
  title: string;
  verdict: string;
  diagram: "groww" | "cred" | "swiggy";
  tags: string[];
  snapshot: { label: string; value: string }[];
  opportunities: { n: string; title: string; body: string; signal: string }[];
};

export function TeardownExplorer({ items }: { items: ExplorerTeardown[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = items[active] ?? items[0];
  if (!item) return null;

  function move(delta: number) {
    const next = (active + delta + items.length) % items.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="overflow-hidden border border-ink/12 bg-surface/50 shadow-[0_40px_120px_-70px_var(--cobalt)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-4 py-3 md:px-6">
        <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-ink/20" />
            <span className="h-2 w-2 rounded-full bg-ink/20" />
            <span className="h-2 w-2 rounded-full bg-lime" />
          </span>
          <span className="text-ink/75">Teardown explorer</span>
        </div>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cobalt">
          <LiveDot /> {String(active + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Choose a teardown"
        className="flex gap-2 overflow-x-auto border-b border-ink/10 px-4 py-3 md:px-6"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
        }}
      >
        {items.map((entry, index) => {
          const selected = index === active;
          return (
            <button
              key={entry.slug}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`explorer-tab-${entry.slug}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`explorer-panel-${entry.slug}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={`group flex shrink-0 items-center gap-2.5 border px-3.5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-all ${
                selected
                  ? "border-cobalt bg-cobalt-deep text-white shadow-[0_0_34px_-14px_var(--cobalt)]"
                  : "border-ink/15 text-ink/60 hover:border-cobalt/50 hover:text-ink"
              }`}
            >
              <span className={selected ? "text-lime" : "text-ink/35"}>
                0{index + 1}
              </span>
              {entry.product}
            </button>
          );
        })}
      </div>

      <div
        key={item.slug}
        id={`explorer-panel-${item.slug}`}
        role="tabpanel"
        aria-labelledby={`explorer-tab-${item.slug}`}
        className="reveal grid gap-0 lg:grid-cols-12"
      >
        <div className="p-4 md:p-6 lg:col-span-5">
          <TeardownDiagram
            variant={item.diagram}
            className="h-full min-h-[320px]"
          />
        </div>

        <div className="flex flex-col border-t border-ink/10 p-5 md:p-7 lg:col-span-7 lg:border-l lg:border-t-0">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
            <span className="text-cobalt">{item.category}</span>
            <span className="text-ink/40">{item.tags.join(" · ")}</span>
          </div>

          <h3 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-ink">
            {item.product}
          </h3>
          <p className="mt-2 font-display text-lg font-semibold leading-snug tracking-[-0.015em] text-ink/80 md:text-xl">
            {item.title}
          </p>

          <div className="mt-5 border-l-2 border-lime pl-4">
            <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-lime">
              Verdict
            </div>
            <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-ink/70">
              {item.verdict}
            </p>
          </div>

          <dl className="mt-6 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {item.snapshot.map((row) => (
              <div key={row.label} className="bg-paper p-3.5">
                <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
                  {row.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium leading-snug text-ink/85">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          {item.opportunities[0] ? (
            <div className="mt-5 border-t border-ink/10 pt-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-cobalt">
                  O{item.opportunities[0].n}
                </span>
                <p className="font-display text-base font-bold tracking-[-0.01em] text-ink">
                  {item.opportunities[0].title}
                </p>
              </div>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">
                {item.opportunities[0].body}
              </p>
            </div>
          ) : null}

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
            <Link
              href={`/teardowns/${item.slug}`}
              className="inline-flex items-center gap-2 bg-lime px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#07090b] transition-colors hover:bg-white"
            >
              Read the {item.product} teardown{" "}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/45">
              {item.opportunities.length} opportunities{" "}
              <ArrowUpRight className="h-3.5 w-3.5 text-cobalt" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
