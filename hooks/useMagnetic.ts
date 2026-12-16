"use client";

import { useEffect, useRef } from "react";

/**
 * Pulls an element toward the cursor when the pointer comes near it.
 * The inner label (data-magnetic-inner) travels further for a layered feel.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35, reach = 90) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const inner = el.querySelector<HTMLElement>("[data-magnetic-inner]");
    let active = false;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const near =
        e.clientX > r.left - reach &&
        e.clientX < r.right + reach &&
        e.clientY > r.top - reach &&
        e.clientY < r.bottom + reach;

      if (near) {
        active = true;
        el.style.setProperty("--mx", `${(dx * strength).toFixed(2)}px`);
        el.style.setProperty("--my", `${(dy * strength).toFixed(2)}px`);
        if (inner) {
          inner.style.setProperty("--ix", `${(dx * strength * 0.5).toFixed(2)}px`);
          inner.style.setProperty("--iy", `${(dy * strength * 0.5).toFixed(2)}px`);
        }
      } else if (active) {
        active = false;
        el.style.setProperty("--mx", "0px");
        el.style.setProperty("--my", "0px");
        inner?.style.setProperty("--ix", "0px");
        inner?.style.setProperty("--iy", "0px");
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [strength, reach]);

  return ref;
}

/** Writes the pointer entry point into --x / --y so a fill can grow from where the cursor arrived. */
export function trackEntry(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}
