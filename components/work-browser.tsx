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
    <div className="w-full">
      <div className="flex flex-col items-center gap-4">
        <div
          className="flex flex-wrap items-center justify-center gap-2"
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
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                  selected
                    ? "border-ink/20 bg-ink/15 text-ink shadow-sm"
                    : "border-ink/10 bg-surface text-muted shadow-sm hover:text-ink"
                }`}
              >
                {filter}
                <span className={selected ? "opacity-70" : "opacity-50"}>
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-muted">
          Showing {String(visible.length).padStart(2, "0")} of{" "}
          {String(studies.length).padStart(2, "0")}
        </p>
      </div>

      <div className="mt-8" aria-live="polite">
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
