"use client";

import Link from "next/link";
import { useState } from "react";
import type { LiveProduct } from "@/lib/products";
import { BrowserFrame } from "./browser-frame";
import { ArrowRight, ArrowUpRight } from "./icons";
import { LiveDot } from "./ui";

export function ProductShowcase({ products }: { products: LiveProduct[] }) {
  const [active, setActive] = useState(0);
  const product = products[active] ?? products[0];
  if (!product) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div
        className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:pb-0"
        role="tablist"
        aria-label="Shipped products"
      >
        {products.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.slug}
              id={`showcase-tab-${item.slug}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`showcase-panel-${item.slug}`}
              onClick={() => setActive(index)}
              className={`group relative min-w-[220px] shrink-0 border p-4 text-left transition-all duration-300 lg:min-w-0 lg:p-5 ${
                selected
                  ? "border-cobalt/60 bg-surface shadow-[0_0_50px_-26px_var(--cobalt)]"
                  : "border-ink/12 bg-surface/40 hover:border-ink/30 hover:bg-surface/70"
              }`}
            >
              <span
                className={`absolute inset-y-0 left-0 w-[2px] transition-colors ${
                  selected ? "bg-lime" : "bg-transparent"
                }`}
              />
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em]">
                    <span className={selected ? "text-lime" : "text-cobalt"}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-ink/30">/</span>
                    <span className="truncate text-ink/45">{item.category}</span>
                  </div>
                  <div
                    className={`mt-2 font-display text-2xl font-extrabold leading-none tracking-[-0.03em] transition-colors ${
                      selected ? "text-ink" : "text-ink/70 group-hover:text-ink"
                    }`}
                  >
                    {item.name}
                  </div>
                </div>
                <ArrowUpRight
                  className={`mt-1 h-4 w-4 shrink-0 transition-all ${
                    selected
                      ? "text-lime"
                      : "text-ink/30 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt"
                  }`}
                />
              </div>
              <p className="mt-3 hidden text-sm leading-relaxed text-ink/55 lg:block">
                {item.proof}
              </p>
              {selected ? (
                <span className="mt-3 hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-lime lg:inline-flex">
                  <LiveDot /> Showing now
                </span>
              ) : null}
            </button>
          );
        })}
        <div className="hidden border border-dashed border-ink/15 p-4 lg:block">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/40">
            + 01 enterprise programme
          </p>
          <Link
            href="/work/enterprise-automation"
            className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-cobalt transition-colors hover:text-lime"
          >
            Read anonymised case <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      <div
        id={`showcase-panel-${product.slug}`}
        role="tabpanel"
        aria-labelledby={`showcase-tab-${product.slug}`}
        className="lg:col-span-8"
      >
        <div key={product.slug} className="reveal">
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-full bg-cobalt/15 blur-3xl"
            />
            <BrowserFrame
              src={product.shot}
              alt={product.alt}
              url={product.url}
              sizes="(min-width: 1024px) 780px, 100vw"
              aspect="16 / 10"
            />
            <div className="absolute right-3 top-[46px] hidden items-center gap-2 border border-lime/40 bg-deep/85 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-lime backdrop-blur-sm sm:flex">
              <LiveDot /> Shipped &amp; inspectable
            </div>
          </div>

          <div className="mt-6 grid gap-6 border border-ink/12 bg-surface/60 p-5 md:grid-cols-12 md:p-6">
            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-cobalt">
                <span>{product.category}</span>
                <span className="text-ink/25">/</span>
                <span className="text-ink/45">{product.proof}</span>
              </div>
              <p className="mt-3 text-lg leading-relaxed text-ink/80 md:text-xl">
                {product.line}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={product.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-paper transition-colors hover:bg-lime hover:text-[#07090b]"
                >
                  {product.cta} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href={`/work/${product.slug}`}
                  className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
                >
                  Read case study <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-px self-stretch border border-ink/10 bg-ink/10 md:col-span-5">
              {product.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col justify-center bg-paper px-3 py-3.5">
                  <div className="font-display text-xl font-extrabold leading-none tracking-[-0.03em] text-lime md:text-2xl">
                    {metric.value}
                  </div>
                  <div className="mt-2 font-mono text-[9px] uppercase leading-snug tracking-[0.08em] text-ink/50">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
