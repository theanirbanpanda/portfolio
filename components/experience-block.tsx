import type { CSSProperties } from "react";
import { cognizant, proofMetrics } from "@/lib/site";
import { Check } from "./icons";

export function ExperienceBlock({ showProof = true }: { showProof?: boolean }) {
  return (
    <div className="w-full space-y-6">
      <div
        className="rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm sm:p-8"
        data-reveal="block"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
          <span className="font-medium text-cobalt">{cognizant.period}</span>
          <span className="text-muted">
            {cognizant.org} · {cognizant.location}
          </span>
        </div>
        <h3 className="mt-3 text-xl font-semibold leading-tight text-ink sm:text-2xl">
          {cognizant.role}
        </h3>
        <ul className="mt-5 space-y-3">
          {cognizant.impacts.map((impact) => (
            <li
              key={impact}
              className="flex gap-3 text-[15px] leading-relaxed text-ink/80"
            >
              <Check className="mt-1 h-4 w-4 shrink-0 text-cobalt" />
              <span>{impact}</span>
            </li>
          ))}
        </ul>
      </div>

      {showProof ? (
        <div>
          <p className="mono-label text-center text-muted">
            Proof, in numbers
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {proofMetrics.map((metric, index) => (
              <div
                key={metric.label}
                className="rounded-xl border border-ink/10 bg-surface p-4 text-center shadow-sm"
                data-reveal="block"
                style={
                  {
                    "--reveal-delay": `${80 + index * 60}ms`,
                  } as CSSProperties
                }
              >
                <div className="text-2xl font-semibold leading-none text-ink">
                  {metric.value}
                </div>
                <div className="mt-2 text-sm font-medium leading-snug text-ink/80">
                  {metric.label}
                </div>
                <div className="mt-1 text-xs leading-snug text-muted">
                  {metric.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
