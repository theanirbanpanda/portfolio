import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { ProjectCardData } from "@/lib/content";
import { pad } from "@/lib/format";
import { ArrowUpRight } from "./icons";

export function ProjectCard({
  project,
  index,
}: {
  project: ProjectCardData;
  index: number;
}) {
  const cover = project.cover ?? `/images/projects/${project.slug}.webp`;

  return (
    <Link
      href={`/projects/${project.slug}`}
      aria-label={`${project.title} — view project`}
      data-reveal="block"
      style={{ "--reveal-delay": `${(index - 1) * 70}ms` } as CSSProperties}
      className="card-lift group flex h-full flex-col overflow-hidden rounded-xl border border-ink/10 bg-surface shadow-lg transition-colors hover:bg-surface-2"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-ink/10 bg-surface-2">
        <Image
          src={cover}
          alt={project.coverAlt ?? project.title}
          fill
          sizes="(min-width: 640px) 340px, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3 text-xs text-muted">
          <span className="truncate">
            {pad(index)} · {project.kicker}
          </span>
          <span className="shrink-0">{project.status}</span>
        </div>

        <div className="mt-2 flex items-start justify-between gap-2">
          <h3 className="text-xl font-semibold leading-snug text-ink">
            {project.title}
          </h3>
          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
        </div>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/70">
          {project.oneLiner}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-black/70 px-3 py-1 text-[0.65rem] uppercase tracking-wider text-white/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
