import fs from "node:fs";
import path from "node:path";

export type CompanyLogoData = {
  name: string;
  initials: string;
  src: string | null;
};

/**
 * Logo slots for the four case study companies.
 * Drop a PNG at the file path (relative to `public/`) and it is picked up on
 * the next build. Until then, `CompanyLogo` renders a clean initial fallback.
 */
const LOGOS: Record<string, { name: string; initials: string; file: string }> = {
  meesho: { name: "Meesho", initials: "M", file: "images/logos/meesho.png" },
  "urban-company": {
    name: "Urban Company",
    initials: "UC",
    file: "images/logos/urban-company.png",
  },
  zepto: { name: "Zepto", initials: "Z", file: "images/logos/zepto.png" },
  zerodha: { name: "Zerodha", initials: "Z", file: "images/logos/zerodha.png" },
};

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export function getCompanyLogo(
  slug: string,
  fallbackName: string,
): CompanyLogoData {
  const logo = LOGOS[slug];
  const name = logo?.name ?? fallbackName;
  const initials = logo?.initials ?? initialsOf(fallbackName);

  if (!logo) return { name, initials, src: null };

  const fullPath = path.join(process.cwd(), "public", logo.file);
  return {
    name,
    initials,
    src: fs.existsSync(fullPath) ? `/${logo.file}` : null,
  };
}
