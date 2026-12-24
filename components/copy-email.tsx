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
      className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
        copied
          ? "border-lime bg-lime text-[#07090b]"
          : "border-white/30 text-white hover:border-lime hover:text-lime"
      } ${className}`}
      aria-live="polite"
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied" : label}
    </button>
  );
}
