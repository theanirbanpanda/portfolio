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
      className={`ink-grid flex h-full flex-col overflow-hidden border border-ink text-paper ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-paper/15 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/50">
        <span>Programme outcomes</span>
        <span className="flex items-center gap-2 text-lime">
          <LiveDot />
          Anonymised
        </span>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-px bg-paper/12">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="flex flex-col justify-center bg-[#0a0a0b] px-4 py-5 sm:px-5 sm:py-6 lg:px-6 lg:py-7"
          >
            <div className="whitespace-nowrap font-display text-[clamp(1.7rem,3vw,2.9rem)] font-extrabold leading-none tracking-[-0.04em] text-lime">
              {tile.value}
            </div>
            <div className="mt-3 text-sm font-medium leading-snug text-paper">
              {tile.label}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-paper/45">
              {tile.note}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-paper/15 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/50">
        <span>Access control · Master data · GenAI agents</span>
        <span className="text-paper/70">Fortune 50 CPG</span>
      </div>
    </div>
  );
}
