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
    <div className={`overflow-hidden border border-ink bg-white ${className}`}>
      <div className="flex items-center gap-2 border-b border-ink/10 bg-paper px-3 py-2.5">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full border border-ink/25" />
          <span className="h-2 w-2 rounded-full border border-ink/25" />
          <span className="h-2 w-2 rounded-full bg-cobalt" />
        </span>
        <span className="ml-1.5 min-w-0 flex-1 truncate bg-white px-2.5 py-1 font-mono text-[10px] tracking-[0.02em] text-ink/55 ring-1 ring-ink/10">
          {url}
        </span>
      </div>
      <div className="relative w-full bg-[#0b0f17]" style={{ aspectRatio: aspect }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
