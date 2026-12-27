import type { CSSProperties, ReactNode } from "react";

export type RevealPart = {
  text: string;
  className?: string;
};

/**
 * Splits copy into word masks so headings can rise line-by-line.
 * `immediate` plays on mount (above-the-fold hero/page titles); otherwise the
 * parent word mask waits for the shared IntersectionObserver in SiteMotion.
 */
export function RevealText({
  text,
  parts,
  className = "",
  delay = 0,
  immediate = false,
}: {
  text?: string;
  parts?: RevealPart[];
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const source = parts?.length ? parts : [{ text: text ?? "" }];
  const nodes: ReactNode[] = [];
  let wordIndex = 0;

  source.forEach((part, partIndex) => {
    const words = part.text.trim().split(/\s+/).filter(Boolean);
    if (!words.length) return;
    if (wordIndex > 0) nodes.push(" ");
    words.forEach((word, wordPosition) => {
      if (wordPosition > 0) nodes.push(" ");
      const index = wordIndex++;
      nodes.push(
        <span key={`${partIndex}-${wordPosition}`} className="reveal-word">
          <span
            className={`reveal-word-inner ${part.className ?? ""}`.trim()}
            style={{ "--i": index } as CSSProperties}
          >
            {word}
          </span>
        </span>,
      );
    });
  });

  const step = Math.min(34, Math.max(14, Math.round(420 / Math.max(1, wordIndex))));

  return (
    <span
      className={`reveal-text ${immediate ? "reveal-now" : ""} ${className}`.trim()}
      data-reveal={immediate ? undefined : "text"}
      style={
        {
          "--reveal-delay": `${delay}ms`,
          "--reveal-step": `${step}ms`,
        } as CSSProperties
      }
    >
      {nodes}
    </span>
  );
}
