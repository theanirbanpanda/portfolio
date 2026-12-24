"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { LiveProduct } from "@/lib/products";
import { ArrowRight, ArrowUpRight } from "./icons";
import { LiveDot } from "./ui";

export function HeroProofDeck({ products }: { products: LiveProduct[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const product = products[active] ?? products[0];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      setActive((index) => (index + 1) % products.length);
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [active, paused, products.length]);

  if (!product) return null;

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Live shipped products"
    >
      {/* floating accents */}
      <div
        aria-hidden="true"
        className="float-slow pointer-events-none absolute -left-5 -top-5 z-10 hidden items-center gap-2 border border-lime/50 bg-lime px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#07090b] shadow-[0_18px_40px_-18px_rgba(215,255,63,0.7)] sm:flex"
      >
        <LiveDot /> Shipped · not mocked
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-7 -right-4 z-10 hidden rotate-2 border border-ink/15 bg-paper px-3.5 py-3 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)] sm:block"
      >
        <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45">
          Recruiter short-cut
        </div>
        <div className="mt-1 font-display text-lg font-extrabold leading-none tracking-[-0.03em] text-ink">
          1 min. 4 products.
        </div>
        <div className="mt-1.5 font-mono text-[10px] text-cobalt">
          Click a tab · no scrolling needed
        </div>
      </div>

      <div className="overflow-hidden border border-ink/15 bg-surface/85 shadow-[0_40px_120px_-50px_var(--cobalt)] backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4 border-b border-ink/10 px-4 py-3">
          <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-ink/20" />
              <span className="h-2 w-2 rounded-full bg-ink/20" />
              <span className="h-2 w-2 rounded-full bg-lime" />
            </span>
            <span className="text-ink/75">Live proof deck</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cobalt">
            {String(active + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
          </span>
        </div>

        <div className="p-3.5 sm:p-4">
          <div
            id={`hero-panel-${product.slug}`}
            role="tabpanel"
            aria-labelledby={`hero-tab-${product.slug}`}
            className="relative overflow-hidden border border-ink/10 bg-deep"
          >
            <div className="relative aspect-[16/10] w-full sm:aspect-[16/9.6]">
              <Image
                key={product.shot}
                src={product.shot}
                alt={product.alt}
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep via-deep/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-lime">
                      {product.category}
                    </div>
                    <div className="mt-1 font-display text-2xl font-extrabold leading-none tracking-[-0.035em] text-on-deep sm:text-[1.85rem]">
                      {product.name}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {product.metrics.slice(0, 2).map((metric) => (
                      <span
                        key={metric.label}
                        className="border border-white/15 bg-deep/75 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-on-deep/85 backdrop-blur-sm"
                      >
                        <strong className="font-semibold text-lime">{metric.value}</strong>{" "}
                        {metric.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 min-h-[3.25rem] text-sm leading-relaxed text-ink/70 sm:text-[15px]">
            {product.line}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2" role="tablist" aria-label="Choose a product">
            {products.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.slug}
                  id={`hero-tab-${item.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`hero-panel-${item.slug}`}
                  onClick={() => setActive(index)}
                  className={`group flex items-center justify-between gap-2 border px-3 py-2.5 text-left transition-all duration-200 ${
                    selected
                      ? "border-cobalt bg-cobalt/10 text-ink"
                      : "border-ink/12 text-ink/60 hover:border-ink/30 hover:text-ink"
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-ink/35">
                      0{index + 1} · {item.category.split(" · ")[0]}
                    </span>
                    <span className="mt-0.5 block truncate font-display text-[15px] font-bold tracking-[-0.01em]">
                      {item.name}
                    </span>
                  </span>
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      selected ? "animate-pulse bg-lime" : "bg-ink/20"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
            <a
              href={product.href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
            >
              {product.cta} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href={`/work/${product.slug}`}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-cobalt transition-colors hover:text-lime"
            >
              Read the case study <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
