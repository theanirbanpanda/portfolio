import Image from "next/image";
import type { CompanyLogoData } from "@/lib/logos";

const sizes = {
  md: { badge: "h-10 w-10 rounded-xl p-1.5", text: "text-sm" },
  lg: { badge: "h-14 w-14 rounded-2xl p-2", text: "text-lg" },
} as const;

export function CompanyLogo({
  name,
  initials,
  src,
  size = "md",
}: CompanyLogoData & { size?: keyof typeof sizes }) {
  const { badge, text } = sizes[size];

  return (
    <span
      className={`flex shrink-0 items-center justify-center bg-white/95 shadow-sm ${badge}`}
    >
      {src ? (
        <Image
          src={src}
          alt={`${name} logo`}
          width={size === "lg" ? 56 : 40}
          height={size === "lg" ? 56 : 40}
          className="h-full w-full object-contain"
        />
      ) : (
        <>
          <span
            aria-hidden="true"
            className={`font-bold leading-none tracking-tight text-slate-900 ${text}`}
          >
            {initials}
          </span>
          <span className="sr-only">{name} logo</span>
        </>
      )}
    </span>
  );
}
