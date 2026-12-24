import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowDown, ArrowUpRight } from "./icons";
import { Container, LiveDot } from "./ui";

const explore = [
  { href: "/work", label: "Work" },
  { href: "/teardowns", label: "Product teardowns" },
  { href: "/thinking", label: "Thinking" },
  { href: "/about", label: "About" },
];

const shipped = [
  { href: "/work/niveshlens", label: "NiveshLens" },
  { href: "/work/margsutra", label: "Margsutra" },
  { href: "/work/jobloop", label: "JobLoop" },
  { href: "/work/subsplit", label: "SubSplit" },
  { href: "/work/enterprise-automation", label: "Enterprise automation" },
];

const elsewhere = [
  { href: site.linkedin, label: "LinkedIn", external: true },
  { href: site.github, label: "GitHub", external: true },
  { href: `mailto:${site.email}`, label: "Email", external: false },
  { href: site.resume, label: "Résumé PDF", external: true },
  { href: site.repo, label: "Site source", external: true },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-deep text-on-deep">
      <div aria-hidden="true" className="blueprint-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-cobalt/20 blur-[130px]"
      />
      <Container className="relative py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-lime font-display text-xl font-extrabold text-[#07090b]">
                A
              </span>
              <span className="font-display text-2xl font-bold tracking-[-0.02em] text-on-deep">
                Anirban Panda
              </span>
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-on-deep/60">
              Product manager with a computer science background. I work in the
              problem — and ship the solution.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-lime">
              <LiveDot /> {site.availability}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 block font-mono text-[11px] tracking-[0.04em] text-on-deep/70 transition-colors hover:text-lime"
            >
              {site.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="mono-label text-on-deep/35">Explore</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {explore.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-on-deep/70 transition-colors hover:text-lime"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono-label text-on-deep/35">Shipped</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {shipped.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-on-deep/70 transition-colors hover:text-lime"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono-label text-on-deep/35">Elsewhere</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {elsewhere.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer noopener" : undefined}
                      className="inline-flex items-center gap-1.5 text-on-deep/70 transition-colors hover:text-lime"
                    >
                      {item.label}
                      {item.label.includes("Résumé") ? (
                        <ArrowDown className="h-3.5 w-3.5" />
                      ) : item.external ? (
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-on-deep/12 pt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-on-deep/35 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Anirban Panda · {site.location}</span>
          <span>Built with Next.js · Static export · Content in version control</span>
        </div>
      </Container>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap px-4 text-center font-display text-[clamp(4.5rem,16.5vw,15rem)] font-extrabold leading-[0.72] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(242,244,239,0.12)]"
      >
        ANIRBAN PANDA
      </div>
    </footer>
  );
}
