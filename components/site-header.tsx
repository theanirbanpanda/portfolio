"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/teardowns", label: "Teardowns" },
  { href: "/thinking", label: "Thinking" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="relative z-[999]">
      <div
        aria-hidden="true"
        className="nav-pill fixed left-1/2 top-0 h-12 w-full -translate-x-1/2 rounded-none sm:top-6 sm:h-[3.25rem] sm:w-[27rem] sm:rounded-full"
      />
      <nav
        aria-label="Primary"
        className="fixed left-1/2 top-0 flex h-12 w-full -translate-x-1/2 items-center justify-center sm:top-6 sm:h-[3.25rem] sm:w-[27rem]"
      >
        <ul className="flex flex-wrap items-center justify-center gap-0.5 text-[0.82rem] font-medium text-muted sm:flex-nowrap sm:gap-1 sm:text-[0.9rem]">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
            return (
              <li
                key={item.href}
                className="relative flex h-9 items-center justify-center"
              >
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center justify-center whitespace-nowrap rounded-full px-2.5 py-2.5 transition-colors hover:text-ink sm:px-3 ${
                    active ? "text-ink" : "text-muted"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-ink/10"
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
