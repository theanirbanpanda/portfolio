"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "./icons";
import { TeardownDiagram } from "./teardown-diagram";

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
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-surface shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-4 py-3 md:px-6">
        <span className="text-sm font-medium text-ink">Teardown explorer</span>
        <span className="text-xs text-muted">
          {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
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
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                selected
                  ? "border-ink/20 bg-ink/15 text-ink shadow-sm"
                  : "border-ink/10 bg-surface text-muted hover:text-ink"
              }`}
            >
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
        className="grid gap-0 lg:grid-cols-12"
      >
        <div className="p-4 md:p-6 lg:col-span-5">
          <TeardownDiagram
            variant={item.diagram}
            className="h-full min-h-[300px] rounded-xl"
          />
        </div>

        <div className="flex flex-col border-t border-ink/10 p-5 md:p-7 lg:col-span-7 lg:border-l lg:border-t-0">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span className="font-medium text-cobalt">{item.category}</span>
            <span>{item.tags.join(" · ")}</span>
          </div>

          <h3 className="mt-2 text-3xl font-semibold text-ink">
            {item.product}
          </h3>
          <p className="mt-1 text-base font-medium leading-snug text-ink/80">
            {item.title}
          </p>

          <p className="mt-4 leading-relaxed text-ink/70">{item.verdict}</p>

          <dl className="mt-5 grid gap-2 sm:grid-cols-2">
            {item.snapshot.map((row) => (
              <div
                key={row.label}
                className="rounded-xl border border-ink/10 bg-paper p-3.5"
              >
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                  {row.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium leading-snug text-ink/90">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          {item.opportunities[0] ? (
            <div className="mt-5 border-t border-ink/10 pt-4">
              <p className="text-sm font-semibold text-ink">
                {item.opportunities[0].title}
              </p>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
                {item.opportunities[0].body}
              </p>
            </div>
          ) : null}

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
            <Link
              href={`/teardowns/${item.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-black/25 transition-all hover:scale-105 hover:bg-[#030712]"
            >
              Read the {item.product} teardown
              <ArrowRight className="h-4 w-4" />
            </Link>
            <span className="text-xs text-muted">
              {item.opportunities.length} opportunities
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
