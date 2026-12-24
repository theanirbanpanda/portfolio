"use client";

import { useState } from "react";
import { Check, Copy } from "./icons";

export function CopyEmail({
  email,
  className = "",
  label = "Copy email",
}: {
  email: string;
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const area = document.createElement("textarea");
      area.value = email;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
      } catch {
        // Nothing else to do; the address is visible beside the button.
      }
      document.body.removeChild(area);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-surface px-5 py-3 text-sm font-medium text-ink shadow-sm transition-all hover:scale-105 hover:bg-surface-2 ${
        copied ? "text-cobalt" : ""
      } ${className}`}
      aria-live="polite"
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {copied ? "Copied" : label}
    </button>
  );
}
