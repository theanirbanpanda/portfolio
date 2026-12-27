import type { CSSProperties } from "react";
import { pad } from "@/lib/format";
import type { SkillPillar } from "@/lib/site";

export function SkillCard({
  pillar,
  index,
}: {
  pillar: SkillPillar;
  index: number;
}) {
  return (
    <article
      className="flex h-full flex-col rounded-xl border border-ink/10 bg-surface p-5 shadow-lg"
      data-reveal="block"
      style={{ "--reveal-delay": `${(index - 1) * 70}ms` } as CSSProperties}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
        <span className="text-muted/70">{pad(index)}</span>
        <span className="mx-1.5 text-muted/50">·</span>
        {pillar.eyebrow}
      </p>

      <h3 className="mt-3 text-xl font-semibold leading-snug text-ink">
        {pillar.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/70">
        {pillar.description}
      </p>

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {pillar.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-black/70 px-3 py-1 text-[0.65rem] uppercase tracking-wider text-white/70"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
