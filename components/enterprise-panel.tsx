import { LiveDot } from "./ui";

const tiles = [
  { value: "80%", label: "Less manual effort", note: "300+ monthly tickets" },
  { value: "5d → 8h", label: "Turnaround time", note: "40+ engineers onboarded" },
  { value: "60%", label: "Fewer manual errors", note: "Up to, across workflows" },
  { value: "100+", label: "Systems covered", note: "Access + master data" },
];

export function EnterprisePanel({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden rounded-xl border border-black/10 bg-deep text-on-deep shadow-lg ${className}`}
    >
      <div className="relative flex items-center justify-between gap-3 border-b border-on-deep/10 px-4 py-2.5 text-[0.7rem] font-medium uppercase tracking-wider text-on-deep/60">
        <span>Programme outcomes</span>
        <span className="flex items-center gap-2 text-on-deep/80">
          <LiveDot />
          Anonymised
        </span>
      </div>

      <div className="relative grid flex-1 grid-cols-2 gap-px bg-on-deep/10">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="flex flex-col justify-center bg-deep px-4 py-5"
          >
            <div className="whitespace-nowrap text-[clamp(1.5rem,2.6vw,2.3rem)] font-bold leading-none text-on-deep">
              {tile.value}
            </div>
            <div className="mt-2.5 text-sm font-medium leading-snug text-on-deep">
              {tile.label}
            </div>
            <div className="mt-1 text-xs text-on-deep/55">{tile.note}</div>
          </div>
        ))}
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-on-deep/10 px-4 py-3 text-[0.7rem] text-on-deep/55">
        <span>Access control · Master data · GenAI agents</span>
        <span className="text-on-deep/80">Fortune 50 CPG</span>
      </div>
    </div>
  );
}
