"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { ArrowDown, ArrowUpRight, Cross, MenuIcon } from "./icons";
import { ScrollProgress } from "./scroll-progress";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/teardowns", label: "Teardowns" },
  { href: "/thinking", label: "Thinking" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <ScrollProgress />
      <header className="glass sticky top-0 z-50 border-b border-ink/10">
        <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[72px] lg:px-10">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3"
            aria-label="Anirban Panda — home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden bg-lime font-display text-lg font-extrabold text-[#07090b] transition-colors duration-200 group-hover:bg-cobalt-deep group-hover:text-white">
              A
              <span className="absolute bottom-0 right-0 h-1.5 w-1.5 bg-cobalt-deep transition-colors group-hover:bg-lime" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-[1.05rem] font-bold tracking-[-0.02em] text-ink">
                Anirban Panda
              </span>
              <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-ink/45 sm:block">
                Product Manager
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {nav.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.15em] transition-colors ${
                    active ? "text-ink" : "text-ink/55 hover:text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-3.5 -bottom-[1px] h-[2px] origin-left bg-cobalt transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={site.resume}
              target="_blank"
              rel="noreferrer noopener"
              className="hidden items-center gap-2 bg-ink px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-paper transition-all hover:bg-lime hover:text-[#07090b] sm:inline-flex"
            >
              Résumé <ArrowDown className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center border border-ink/15 text-ink transition-colors hover:border-cobalt hover:text-cobalt md:hidden"
            >
              {open ? <Cross className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open ? (
          <div
            id="mobile-nav"
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-ink/10 bg-paper md:hidden"
          >
            <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-70" />
            <nav
              className="relative mx-auto flex w-full max-w-[1320px] flex-col px-5 py-6 sm:px-8"
              aria-label="Mobile"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/40">
                Navigate
              </p>
              <div className="mt-4 border-t border-ink/15">
                {nav.map((item, index) => {
                  const active =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center justify-between border-b border-ink/12 py-5"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[10px] tracking-[0.14em] text-cobalt">
                          0{index + 1}
                        </span>
                        <span
                          className={`font-display text-[2.2rem] font-extrabold leading-none tracking-[-0.035em] ${
                            active ? "text-cobalt" : "text-ink"
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-ink/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt" />
                    </Link>
                  );
                })}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="col-span-2 inline-flex items-center justify-between bg-lime px-4 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#07090b]"
                >
                  Download résumé <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center justify-between border border-ink/20 px-4 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink"
                >
                  Email <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center justify-between border border-ink/20 px-4 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <p className="mt-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
                {site.availability} · {site.location}
              </p>
            </nav>
          </div>
        ) : null}
      </header>
    </>
  );
}
