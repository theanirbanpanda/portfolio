"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/work", label: "CaseStudies" },
  { href: "/teardowns", label: "Product Improvement" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="relative z-[999]">
      <div className="fixed inset-x-0 top-0 z-[999] flex justify-center sm:top-6">
        <div className="nav-pill relative w-full rounded-none sm:w-auto sm:rounded-full">
          <nav
            aria-label="Primary"
            className="relative flex items-center justify-center px-1 py-1.5"
          >
            <ul className="flex flex-wrap items-center justify-center gap-0.5 text-[0.8rem] font-medium text-muted sm:flex-nowrap sm:gap-1 sm:px-1 sm:text-[0.9rem]">
              {nav.map((item) => {
                const section = item.href.includes("#");
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : !section &&
                      (pathname === item.href ||
                        pathname.startsWith(`${item.href}/`));
                return (
                  <li
                    key={item.href}
                    className="relative flex items-center justify-center"
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex items-center justify-center whitespace-nowrap rounded-full px-2.5 py-2.5 transition-colors hover:text-ink sm:px-3.5 ${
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
        </div>
      </div>
    </header>
  );
}
