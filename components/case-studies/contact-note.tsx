"use client";

import { useState } from "react";

export function ContactNote({
  email,
  linkedin,
}: {
  email: string;
  linkedin: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const linkClass =
    "font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-cobalt hover:decoration-ink";

  return (
    <p className="text-xs leading-relaxed text-muted">
      Open to discussing this teardown or APM roles —{" "}
      <button
        type="button"
        onClick={copyEmail}
        className={linkClass}
        aria-live="polite"
      >
        {copied ? "email copied" : "copy email"}
      </button>{" "}
      /{" "}
      <a
        href={linkedin}
        target="_blank"
        rel="noreferrer noopener"
        className={linkClass}
      >
        LinkedIn
      </a>
      .
    </p>
  );
}
