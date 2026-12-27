"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Restrained site-wide motion layer:
 * - a lagging cursor ring on fine pointers (off for touch + reduced motion)
 * - a hairline scroll progress bar
 * - scroll-triggered reveals for `[data-reveal]` blocks and text masks
 */
export function SiteMotion() {
  return (
    <>
      <ScrollProgress />
      <CursorFollower />
      <ScrollReveal />
    </>
  );
}

function ScrollProgress() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return <div ref={barRef} aria-hidden="true" className="scroll-progress" />;
}

function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const root = document.documentElement;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    root.classList.add("has-custom-cursor");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let dotX = targetX;
    let dotY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let dotScale = 1;
    let ringScale = 1;
    let visible = false;
    let pressed = false;
    let interactive = false;
    let frame = 0;

    const setVisible = (next: boolean) => {
      if (visible === next) return;
      visible = next;
      root.classList.toggle("cursor-visible", next);
    };

    const setInteractive = (next: boolean) => {
      if (interactive === next) return;
      interactive = next;
      root.classList.toggle("cursor-hover", next);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        dotX = ringX = targetX;
        dotY = ringY = targetY;
        setVisible(true);
      }
      const target = event.target instanceof Element ? event.target : null;
      setInteractive(
        Boolean(
          target?.closest(
            "a, button, summary, [role='button'], input, textarea, select, [data-cursor='hover']",
          ),
        ),
      );
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => {
      pressed = true;
    };
    const onUp = () => {
      pressed = false;
    };
    const onBlur = () => {
      pressed = false;
      setVisible(false);
    };

    const tick = () => {
      dotX += (targetX - dotX) * 0.55;
      dotY += (targetY - dotY) * 0.55;
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;

      const desiredRingScale = pressed ? 0.82 : interactive ? 1.7 : 1;
      ringScale += (desiredRingScale - ringScale) * 0.18;
      const desiredDotScale = pressed ? 0.8 : interactive ? 0.55 : 1;
      dotScale += (desiredDotScale - dotScale) * 0.25;

      dot.style.transform = `translate3d(${dotX - 4}px, ${dotY - 4}px, 0) scale(${dotScale})`;
      ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${ringScale})`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    window.addEventListener("blur", onBlur);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("blur", onBlur);
      root.classList.remove("has-custom-cursor", "cursor-visible", "cursor-hover");
    };
  }, []);

  return (
    <>
      <div ref={dotRef} aria-hidden="true" className="cursor-dot" />
      <div ref={ringRef} aria-hidden="true" className="cursor-ring" />
    </>
  );
}

function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const markAllVisible = () => {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach((node) => node.classList.add("is-inview"));
    };

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      markAllVisible();
      return;
    }

    let observer: IntersectionObserver | null = null;
    const setup = () => {
      observer?.disconnect();
      const elements = Array.from(
        document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-inview)"),
      );
      if (!elements.length) return;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-inview");
              observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      elements.forEach((element) => observer?.observe(element));
    };

    setup();
    const frame = requestAnimationFrame(setup);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
