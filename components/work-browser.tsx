"use client";

import { useMemo, useState } from "react";
import type { WorkCardData } from "@/lib/content";
import { WorkCard } from "./work-card";

export function WorkBrowser({ studies }: { studies: WorkCardData[] }) {
  const filters = useMemo(() => {
    const themes = studies.flatMap((study) => study.themes);
    return ["All", ...Array.from(new Set(themes))];
  }, [studies]);

  const [active, setActive] = useState("All");

  const visible =
    active === "All"
      ? studies
      : studies.filter((study) => study.themes.includes(active));

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter case studies by theme"
      >
        {filters.map((filter) => {
          const count =
            filter === "All"
              ? studies.length
              : studies.filter((study) => study.themes.includes(filter)).length;
          const selected = active === filter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(filter)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                selected
                  ? "bg-ink text-paper"
                  : "border border-ink/20 text-ink/65 hover:border-ink hover:text-ink"
              }`}
            >
              {filter}
              <span className={selected ? "text-lime" : "text-ink/40"}>
                {String(count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6" aria-live="polite">
        {visible.map((study) => (
          <WorkCard
            key={study.slug}
            work={study}
            index={studies.indexOf(study) + 1}
          />
        ))}
      </div>
    </div>
  );
}
