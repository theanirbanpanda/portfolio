export function SiteFooter() {
  return (
    <footer className="relative mb-6 mt-8 px-4 text-center text-muted">
      <small className="mb-2 block text-xs">
        © 2026 Anirban Panda. All rights reserved.
      </small>
      <p className="mx-auto max-w-2xl text-xs leading-relaxed">
        <span className="font-semibold text-ink/80">About this website:</span>{" "}
        Built with React, Next.js, TypeScript, Tailwind CSS, MDX and Netlify
        hosting.
      </p>
    </footer>
  );
}
