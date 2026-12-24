import Image from "next/image";

export function BrowserFrame({
  src,
  alt,
  url,
  priority = false,
  className = "",
  sizes = "(min-width: 1024px) 640px, 100vw",
  aspect = "10 / 7",
}: {
  src: string;
  alt: string;
  url: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  aspect?: string;
}) {
  return (
    <div
      className={`overflow-hidden border border-ink/15 bg-surface shadow-[0_24px_80px_-48px_rgba(0,0,0,0.9)] ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-ink/10 bg-surface-2 px-3 py-2.5">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-ink/20" />
          <span className="h-2 w-2 rounded-full bg-ink/20" />
          <span className="h-2 w-2 rounded-full bg-lime" />
        </span>
        <span className="ml-1.5 min-w-0 flex-1 truncate border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[10px] tracking-[0.02em] text-ink/55">
          {url}
        </span>
      </div>
      <div className="relative w-full overflow-hidden bg-deep" style={{ aspectRatio: aspect }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.025]"
        />
      </div>
    </div>
  );
}
