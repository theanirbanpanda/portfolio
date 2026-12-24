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
      className={`blueprint-grid relative flex h-full flex-col overflow-hidden border border-on-deep/12 bg-deep text-on-deep ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cobalt/25 blur-[80px]"
      />
      <div className="relative flex items-center justify-between gap-3 border-b border-on-deep/12 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-on-deep/50">
        <span>Programme outcomes</span>
        <span className="flex items-center gap-2 text-lime">
          <LiveDot />
          Anonymised
        </span>
      </div>

      <div className="relative grid flex-1 grid-cols-2 gap-px bg-on-deep/10">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="group flex flex-col justify-center bg-deep/90 px-4 py-5 transition-colors hover:bg-deep sm:px-5 sm:py-6 lg:px-6 lg:py-7"
          >
            <div className="whitespace-nowrap font-display text-[clamp(1.7rem,3vw,2.9rem)] font-extrabold leading-none tracking-[-0.04em] text-lime">
              {tile.value}
            </div>
            <div className="mt-3 text-sm font-medium leading-snug text-on-deep">
              {tile.label}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-on-deep/45">
              {tile.note}
            </div>
          </div>
        ))}
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-on-deep/12 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-on-deep/50">
        <span>Access control · Master data · GenAI agents</span>
        <span className="text-on-deep/75">Fortune 50 CPG</span>
      </div>
    </div>
  );
}
