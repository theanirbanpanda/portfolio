import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowDown, ArrowUpRight } from "./icons";
import { Container, LiveDot } from "./ui";

const explore = [
  { href: "/work", label: "Work" },
  { href: "/thinking", label: "Thinking" },
  { href: "/about", label: "About" },
];

const elsewhere = [
  { href: site.linkedin, label: "LinkedIn" },
  { href: site.github, label: "GitHub" },
  { href: `mailto:${site.email}`, label: "Email" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <Container className="py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-lime font-display text-xl font-extrabold text-ink">
                A
              </span>
              <span className="font-display text-2xl font-bold tracking-[-0.02em] text-paper">
                Anirban Panda
              </span>
            </Link>
            <p className="mt-5 max-w-md leading-relaxed text-paper/60">
              Product manager with a computer science background. I work in the
              problem — and ship the solution.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-lime">
              <LiveDot /> {site.availability}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            <div>
              <p className="mono-label text-paper/40">Explore</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {explore.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-paper/75 transition-colors hover:text-lime"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono-label text-paper/40">Elsewhere</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {elsewhere.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        item.href.startsWith("http")
                          ? "noreferrer noopener"
                          : undefined
                      }
                      className="inline-flex items-center gap-1.5 text-paper/75 transition-colors hover:text-lime"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono-label text-paper/40">Take it with you</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={site.resume}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-paper/75 transition-colors hover:text-lime"
                  >
                    Résumé PDF <ArrowDown className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={site.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-paper/75 transition-colors hover:text-lime"
                  >
                    Site source <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="break-all text-paper/75 transition-colors hover:text-lime"
                  >
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/15 pt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Anirban Panda · {site.location}</span>
          <span>Built with Next.js · Content in version control</span>
        </div>
      </Container>
    </footer>
  );
}
