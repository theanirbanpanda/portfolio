type DiagramVariant = "groww" | "cred" | "swiggy";

const backgrounds: Record<DiagramVariant, string> = {
  groww: "from-[#0a1730] via-surface to-[#0c2420]",
  cred: "from-[#1a1030] via-surface to-[#2a0e18]",
  swiggy: "from-[#241305] via-surface to-[#0b1a17]",
};

function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-[196px] rounded-[22px] border border-white/15 bg-[#06080b] p-2.5 text-[#f2f4ef] shadow-[0_30px_70px_-28px_rgba(0,0,0,0.95)] sm:w-[214px]">
      <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-white/20" />
      <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#0b0f15]">
        {children}
      </div>
    </div>
  );
}

function GrowwVisual() {
  return (
    <PhoneShell>
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2.5">
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/45">
          Portfolio X-ray
        </span>
        <span className="rounded-full bg-[#6c7cff]/20 px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-[#9aa5ff]">
          Concept
        </span>
      </div>
      <div className="px-3 py-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
            style={{
              background:
                "conic-gradient(#d7ff3f 0deg 259deg, rgba(255,255,255,0.12) 259deg 360deg)",
            }}
          >
            <div className="flex h-10 w-10 flex-col items-center justify-center rounded-full bg-[#0b0f15]">
              <span className="font-display text-sm font-extrabold leading-none text-[#d7ff3f]">
                72
              </span>
              <span className="text-[6px] uppercase tracking-wider text-white/40">score</span>
            </div>
          </div>
          <div className="min-w-0">
            <div className="font-display text-[13px] font-bold leading-tight">
              Portfolio health
            </div>
            <div className="mt-1 text-[8px] leading-snug text-white/45">
              Deterministic risk check, no tips.
            </div>
          </div>
        </div>

        <div className="mt-3 space-y-2">
          {[
            ["Concentration", "68%", "68%"],
            ["Sector overlap", "54%", "54%"],
            ["Tax-loss window", "3 flags", "40%"],
          ].map(([label, value, width]) => (
            <div key={label}>
              <div className="flex items-center justify-between text-[8px] text-white/60">
                <span>{label}</span>
                <span className="font-mono text-white/85">{value}</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#6c7cff] to-[#d7ff3f]"
                  style={{ width }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-lg border border-[#d7ff3f]/30 bg-[#d7ff3f]/10 p-2">
          <div className="font-mono text-[7px] uppercase tracking-[0.12em] text-[#d7ff3f]">
            Next best action
          </div>
          <div className="mt-1 text-[9px] leading-snug text-white/80">
            IT + Financials are 54% of your portfolio.
          </div>
          <div className="mt-2 inline-flex rounded-md bg-[#d7ff3f] px-2 py-1 font-mono text-[7px] font-semibold uppercase tracking-wider text-[#07090b]">
            See 3 rebalance options
          </div>
        </div>
      </div>
    </PhoneShell>
  );
}

function CredVisual() {
  return (
    <PhoneShell>
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2.5">
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/45">
          Rewards worth using
        </span>
        <span className="rounded-full bg-[#d7ff3f]/15 px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-[#d7ff3f]">
          Concept
        </span>
      </div>
      <div className="px-3 py-3">
        <div className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/40">
          Matched to you · this month
        </div>
        <div className="mt-1 flex items-end gap-1">
          <span className="font-display text-2xl font-extrabold leading-none tracking-tight text-[#d7ff3f]">
            92%
          </span>
          <span className="pb-0.5 text-[8px] leading-tight text-white/50">
            reward relevance
          </span>
        </div>

        <div className="mt-3 space-y-2">
          {[
            ["Swiggy One", "Use tonight", "94%", true],
            ["Cult.fit pass", "Expires in 4d", "81%", true],
            ["Lifestyle voucher", "Unused · 2 mo", "24%", false],
          ].map(([name, meta, match, relevant]) => (
            <div
              key={name as string}
              className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 ${
                relevant
                  ? "border-white/12 bg-white/[0.04]"
                  : "border-white/6 bg-transparent opacity-55"
              }`}
            >
              <div className="min-w-0">
                <div className="truncate text-[9px] font-medium">{name}</div>
                <div className="text-[7px] text-white/40">{meta}</div>
              </div>
              <span
                className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[7px] ${
                  relevant
                    ? "bg-[#d7ff3f]/15 text-[#d7ff3f]"
                    : "bg-white/10 text-white/45"
                }`}
              >
                {match}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-lg border border-white/10 bg-white/[0.03] p-2">
          <div className="flex items-center justify-between text-[8px] text-white/55">
            <span>8-month streak</span>
            <span className="text-[#d7ff3f]">kept</span>
          </div>
          <div className="mt-2 flex gap-1">
            {Array.from({ length: 8 }).map((_, index) => (
              <span
                key={index}
                className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-[#6c7cff] to-[#d7ff3f]"
              />
            ))}
          </div>
        </div>
      </div>
    </PhoneShell>
  );
}

function SwiggyVisual() {
  return (
    <PhoneShell>
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2.5">
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/45">
          Delay recovery
        </span>
        <span className="rounded-full bg-[#ff7a3d]/15 px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-[#ffb08a]">
          Concept
        </span>
      </div>
      <div className="px-3 py-3">
        <div className="rounded-xl border border-[#ff7a3d]/30 bg-[#ff7a3d]/10 p-2.5">
          <div className="font-mono text-[7px] uppercase tracking-[0.12em] text-[#ffb08a]">
            Running 12 min late
          </div>
          <div className="mt-1 font-display text-[13px] font-bold leading-tight">
            Rain in your zone.
            <br />
            Here&apos;s what we&apos;re doing.
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[8px] text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d7ff3f]" />
            New ETA 8:42 pm · Rahul is 1.2 km away
          </div>
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {["Keep it", "Switch", "Cancel"].map((option, index) => (
            <div
              key={option}
              className={`rounded-lg px-1.5 py-2 text-center text-[8px] font-medium ${
                index === 0
                  ? "bg-[#d7ff3f] text-[#07090b]"
                  : "border border-white/12 bg-white/[0.03] text-white/75"
              }`}
            >
              {option}
            </div>
          ))}
        </div>

        <div className="mt-2.5 rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
          <div className="flex items-center justify-between text-[8px]">
            <span className="text-white/45">Goodwill credit</span>
            <span className="font-mono text-[#d7ff3f]">₹75 auto-applied</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#ff7a3d] to-[#d7ff3f]" />
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-[6.5px] uppercase tracking-wider text-white/35">
            <span>Ordered</span>
            <span>Preparing</span>
            <span>At risk</span>
            <span>Delivered</span>
          </div>
        </div>
      </div>
    </PhoneShell>
  );
}

export function TeardownDiagram({
  variant,
  compact = false,
  className = "",
}: {
  variant: DiagramVariant;
  compact?: boolean;
  className?: string;
}) {
  const visuals = {
    groww: <GrowwVisual />,
    cred: <CredVisual />,
    swiggy: <SwiggyVisual />,
  };
  const chips: Record<DiagramVariant, [string, string]> = {
    groww: ["Why this wedge", "Turns a dashboard into a decision"],
    cred: ["Why this wedge", "Relevance beats more rewards"],
    swiggy: ["Why this wedge", "Recovery is the product"],
  };

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden border border-ink/12 bg-gradient-to-br ${backgrounds[variant]} ${
        compact ? "min-h-[270px] p-5" : "min-h-[400px] p-6 sm:p-8"
      } ${className}`}
      role="img"
      aria-label={`Illustrative concept interface for the proposed ${variant} teardown wedge`}
    >
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-25" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-cobalt/25 blur-[70px]"
      />

      <div className="relative">
        <div className="absolute -left-4 -top-3 z-10 rotate-[-4deg] border border-white/15 bg-[#06080b]/90 px-2.5 py-1.5 shadow-xl backdrop-blur-sm sm:-left-10">
          <div className="font-mono text-[7px] uppercase tracking-[0.14em] text-[#d7ff3f]">
            {chips[variant][0]}
          </div>
          <div className="mt-0.5 max-w-[150px] text-[9px] font-medium leading-snug text-white/85">
            {chips[variant][1]}
          </div>
        </div>
        {visuals[variant]}
        <div className="absolute -bottom-4 -right-3 z-10 hidden rotate-[3deg] items-center gap-2 border border-white/15 bg-[#06080b]/90 px-2.5 py-2 shadow-xl backdrop-blur-sm sm:flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d7ff3f]" />
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/70">
            Concept UI · not a product screenshot
          </span>
        </div>
      </div>
    </div>
  );
}
