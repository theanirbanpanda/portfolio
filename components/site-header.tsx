"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/skills", label: "Skills" },
  { href: "/about", label: "About" },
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
            <ul className="flex flex-nowrap items-center justify-center gap-0.5 text-[0.6rem] font-medium text-muted min-[360px]:text-[0.65rem] min-[420px]:text-[0.6875rem] sm:gap-1 sm:px-1 sm:text-[0.9rem]">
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
                      className={`relative flex items-center justify-center whitespace-nowrap rounded-full px-1 py-3.5 transition-colors hover:text-ink min-[360px]:px-1.5 min-[420px]:px-2 sm:px-3.5 sm:py-2.5 ${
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
