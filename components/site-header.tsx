"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { ArrowDown, ArrowUpRight, Cross, MenuIcon } from "./icons";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/thinking", label: "Thinking" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/15 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[72px] lg:px-10">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3"
          aria-label="Anirban Panda — home"
        >
          <span className="flex h-9 w-9 items-center justify-center bg-cobalt font-display text-lg font-extrabold text-white transition-colors group-hover:bg-ink">
            A
          </span>
          <span className="leading-none">
            <span className="block font-display text-[1.05rem] font-bold tracking-[-0.02em] text-ink">
              Anirban Panda
            </span>
            <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-ink/50 sm:block">
              Product Manager
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`font-mono text-[11px] font-medium uppercase tracking-[0.15em] transition-colors ${
                  active
                    ? "text-cobalt underline decoration-cobalt decoration-2 underline-offset-[6px]"
                    : "text-ink/65 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.resume}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden items-center gap-2 bg-ink px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-paper transition-colors hover:bg-cobalt sm:inline-flex"
          >
            Résumé <ArrowDown className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-ink md:hidden"
          >
            {open ? <Cross className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-ink/15 bg-paper md:hidden">
          <nav
            className="mx-auto flex w-full max-w-[1320px] flex-col px-5 py-3 sm:px-8"
            aria-label="Mobile"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between border-b border-ink/10 py-4 font-display text-2xl font-bold tracking-[-0.02em] text-ink"
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4 text-cobalt" />
              </Link>
            ))}
            <a
              href={site.resume}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-flex items-center justify-between bg-ink px-4 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-paper"
            >
              Download résumé <ArrowDown className="h-4 w-4" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
