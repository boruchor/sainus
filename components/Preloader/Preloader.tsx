"use client";

import { useEffect, useRef, useState } from "react";
import BrandMark from "@/components/Brand/BrandMark";
import styles from "./Preloader.module.css";

const DURATION = 1900;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function Preloader() {
  const [phase, setPhase] = useState<"loading" | "leaving" | "done">("loading");
  const fillRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      root.dataset.ready = "true";
      setPhase("done");
      return;
    }

    root.style.overflow = "hidden";
    let raf = 0;
    const t0 = performance.now();

    const tick = (now: number) => {
      const elapsed = now - t0;
      const p = Math.min(elapsed / DURATION, 1);
      const level = 100 - ease(p) * 112; // water line, percent from top
      const pts: string[] = [];
      const steps = 28;
      const amp = 4 * (1 - p * 0.6);
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * 100;
        const y = level + Math.sin(i * 0.9 + elapsed * 0.008) * amp;
        pts.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
      }
      if (fillRef.current) {
        fillRef.current.style.clipPath = `polygon(${pts.join(",")},100% 100%,0 100%)`;
      }
      if (countRef.current) {
        countRef.current.textContent = String(Math.round(ease(p) * 100)).padStart(2, "0");
      }
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          root.dataset.ready = "true";
          setPhase("leaving");
          window.setTimeout(() => {
            root.style.overflow = "";
            setPhase("done");
          }, 1250);
        }, 260);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      root.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={styles.root}
      data-preloader=""
      data-phase={phase}
      aria-hidden="true"
    >
      <div className={`${styles.panel} ${styles.top}`} />
      <div className={`${styles.panel} ${styles.bottom}`} />

      <div className={styles.center}>
        <div className={styles.lockup}>
          <BrandMark className={styles.brandMark} />
          <div className={styles.word}>
            <span className={styles.outline}><span>Sain</span><span className={styles.accent}>us</span><span className={styles.domain}>.mn</span></span>
            <span className={styles.fill} ref={fillRef}>
              <span>Sain</span><span className={styles.accent}>us</span><span className={styles.domain}>.mn</span>
            </span>
          </div>
        </div>
      </div>

      <div className={styles.count}>
        <span ref={countRef}>00</span>
        <i>%</i>
      </div>
    </div>
  );
}
