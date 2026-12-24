import { Sparkle } from "./icons";

export function Marquee({
  items,
  reverse = false,
  slow = false,
  className = "",
  tone = "default",
}: {
  items: string[];
  reverse?: boolean;
  slow?: boolean;
  className?: string;
  tone?: "default" | "deep" | "lime";
}) {
  const tones = {
    default: "border-ink/12 bg-surface/50 text-ink/70",
    deep: "border-on-deep/12 bg-deep text-on-deep/70",
    lime: "border-lime/20 bg-lime text-[#07090b]",
  };
  const iconTone = {
    default: "text-cobalt",
    deep: "text-lime",
    lime: "text-[#07090b]/60",
  };

  return (
    <div className={`marquee border-y py-4 ${tones[tone]} ${className}`}>
      <div
        className={`marquee-track ${slow ? "marquee-track--slow" : ""} ${
          reverse ? "marquee-track--reverse" : ""
        }`}
      >
        {[0, 1].map((group) => (
          <div
            key={group}
            aria-hidden={group === 1 ? "true" : undefined}
            className="flex shrink-0 items-center"
          >
            {items.map((item, index) => (
              <span
                key={`${group}-${item}`}
                className="flex shrink-0 items-center gap-5 px-5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] md:gap-7 md:px-7 md:text-xs"
              >
                <span>{item}</span>
                <Sparkle className={`h-3.5 w-3.5 ${iconTone[tone]}`} />
                {index === items.length - 1 ? (
                  <span className="sr-only">—</span>
                ) : null}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
