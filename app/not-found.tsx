import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="hero-grid relative overflow-hidden border-b border-ink/15">
      <div
        aria-hidden="true"
        className="glow-orb pointer-events-none absolute -right-32 -top-32 h-[440px] w-[440px] opacity-50"
      />
      <Container className="relative flex min-h-[62vh] flex-col justify-center py-20">
        <p className="mono-label text-cobalt">Error 404</p>
        <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.6rem,6.5vw,5.6rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink">
          This page shipped without a spec.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/70">
          The link you followed doesn&apos;t exist. The work does.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-cobalt-deep px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white shadow-[0_0_36px_-14px_var(--cobalt)] transition-colors hover:bg-lime hover:text-[#07090b]"
          >
            Back home <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
          >
            See the case studies <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Container>
    </div>
  );
}
