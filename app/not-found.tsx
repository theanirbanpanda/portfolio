import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { RevealText } from "@/components/reveal-text";

export default function NotFound() {
  return (
    <section className="flex max-w-[45rem] flex-col items-center justify-center py-16 text-center">
      <p className="reveal text-sm font-medium uppercase tracking-wider text-cobalt">
        Error 404
      </p>
      <h1 className="mt-3 text-3xl font-medium capitalize sm:text-4xl">
        <RevealText text="This page shipped without a spec." immediate delay={80} />
      </h1>
      <p className="mt-4 max-w-xl leading-7 text-muted">
        The link you followed doesn&apos;t exist. The work does.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-6 py-3 text-sm font-medium text-white shadow-lg shadow-black/25 transition-all hover:scale-105 hover:bg-[#030712]"
        >
          Back home <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface px-6 py-3 text-sm font-medium text-ink shadow-sm transition-all hover:scale-105 hover:bg-surface-2"
        >
          See the case studies <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
