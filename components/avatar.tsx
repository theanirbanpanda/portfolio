import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

/**
 * Renders the hero portrait. Drop a photo at `public/photo.jpg` (or .jpeg,
 * .png, .webp) and it is picked up on the next build. Until then, a clean
 * monogram stands in so the layout matches the reference design.
 */
const CANDIDATES = [
  "photo.jpg",
  "photo.jpeg",
  "photo.png",
  "photo.webp",
  "avatar.jpg",
  "avatar.png",
  "avatar.webp",
];

function findPhoto(): string | null {
  for (const file of CANDIDATES) {
    const full = path.join(process.cwd(), "public", file);
    if (fs.existsSync(full)) return `/${file}`;
  }
  return null;
}

export function Avatar({ className = "" }: { className?: string }) {
  const photo = findPhoto();

  if (photo) {
    return (
      <Image
        src={photo}
        alt="Anirban Panda portrait"
        width={288}
        height={288}
        priority
        className={`h-36 w-36 rounded-full border-[0.35rem] border-white object-cover shadow-xl ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label="Anirban Panda"
      className={`flex h-36 w-36 items-center justify-center rounded-full border-[0.35rem] border-white bg-gradient-to-br from-[#8fbfff] via-[#b3a9fa] to-[#e9d5ff] shadow-xl ${className}`}
    >
      <span className="text-4xl font-bold tracking-tight text-[#1e1b4b]">
        AP
      </span>
    </div>
  );
}
