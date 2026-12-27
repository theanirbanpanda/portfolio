import Link from "next/link";
import { questionsAsked } from "@/lib/site";
import { ArrowDown, ArrowUpRight, Plus } from "./icons";

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

export function FaqSection() {
  return (
    <section id="questions" className="mb-20 w-full max-w-[48rem] scroll-mt-28">
      <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-surface p-5 shadow-lg sm:p-8">
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-0 opacity-[0.18] [mask-image:linear-gradient(to_bottom,black,transparent_58%)]"
        />
        <div
          aria-hidden="true"
          className="glow-orb pointer-events-none absolute -right-16 -top-24 h-56 w-56 rounded-full"
        />

        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="mono-label text-cobalt">Before you reach out</p>
              <h2 className="mt-2 text-3xl font-medium capitalize text-ink">
                Questions I get asked
              </h2>
            </div>
            <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-black/20 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-cobalt"
              />
              5 answers
            </span>
          </div>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            The short version first — with receipts where they help — so we can
            skip the warm-up and get to the interesting part.
          </p>

          <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
            {questionsAsked.map((item, index) => (
              <details key={item.question} className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-start gap-3 px-1 py-4 transition-colors hover:text-white sm:gap-4 sm:px-2">
                  <span className="mt-0.5 shrink-0 text-xs font-semibold tracking-wider text-cobalt">
                    Q{String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-medium leading-snug text-ink sm:text-base">
                      {item.question}
                    </span>
                    <span className="mt-1 block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-muted">
                      {item.tag}
                    </span>
                  </span>
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-black/20 text-muted transition-all duration-300 group-hover:border-cobalt/30 group-hover:text-cobalt group-open:rotate-45 group-open:border-cobalt/40 group-open:text-cobalt">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </summary>

                <div className="pb-5 pl-9 pr-1 sm:pl-11 sm:pr-10">
                  <p className="text-[15px] leading-7 text-ink/75">
                    {item.answer}
                  </p>
                  {item.links?.length ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.links.map((link) =>
                        isExternal(link.href) ? (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-black/20 px-3 py-1.5 text-xs font-medium text-ink/80 transition-colors hover:border-cobalt/40 hover:text-ink"
                          >
                            {link.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ) : (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-black/20 px-3 py-1.5 text-xs font-medium text-ink/80 transition-colors hover:border-cobalt/40 hover:text-ink"
                          >
                            {link.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        ),
                      )}
                    </div>
                  ) : null}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="text-muted">
              Got a question that isn&apos;t here?
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-cobalt hover:decoration-cobalt"
            >
              Ask me directly
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
