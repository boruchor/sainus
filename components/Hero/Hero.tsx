"use client";

import { useEffect, useRef, useState } from "react";
import Roll from "@/components/Roll/Roll";
import Liquid from "@/components/Liquid/Liquid";
import WaterCanvas, { type WaterHandle } from "./WaterCanvas";
import styles from "./Hero.module.css";

const LINES = [
  ["Цэвэр", "усны"],
  ["бүрэн", "шийдэл"],
];

const SERVICES = [
  {
    title: "Гүний худаг",
    subs: ["Гүний өрөмдлөг", "Худгын төхөөрөмж угсралт", "Худгын барилга", "Ухаалаг худгын систем"],
  },
  {
    title: "Усны нөөцийн сав",
    subs: ["FRP нөөцийн сав", "GRP нөөцийн сав", "Нержин сав"],
  },
  {
    title: "Усны шүүлтүүр",
    subs: ["Өрхийн хэрэглээний шүүлтүүр", "Албан байгууллагын цогц систем"],
  },
  {
    title: "Ариутгал халдваргүйтгэл",
    subs: ["Усны савны цэвэрлэгээ", "Хортон шавж устгах"],
  },
];

const BUBBLES = [
  { left: 58, size: 46, depth: 38, dur: 17, delay: 0 },
  { left: 66, size: 18, depth: 70, dur: 12, delay: 2.5 },
  { left: 74, size: 84, depth: 22, dur: 24, delay: 1 },
  { left: 82, size: 28, depth: 56, dur: 15, delay: 6 },
  { left: 90, size: 56, depth: 30, dur: 20, delay: 3.5 },
  { left: 48, size: 14, depth: 80, dur: 11, delay: 8 },
  { left: 95, size: 22, depth: 64, dur: 14, delay: 9 },
  { left: 70, size: 34, depth: 44, dur: 18, delay: 11 },
];

// four crests per 1200 units, drawn twice so shifting by half is seamless
const WAVE = "M0 46Q150 6 300 46" + "T600 46".repeat(1) + "T900 46T1200 46T1500 46T1800 46T2100 46T2400 46" + "V80H0Z";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const water = useRef<WaterHandle>(null);
  const last = useRef({ x: 0, y: 0, t: 0 });
  const [popped, setPopped] = useState<number[]>([]);

  /* pointer: ripples, depth parallax */
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const now = performance.now();
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    const dt = Math.max(now - last.current.t, 8);
    const speed = Math.hypot(dx, dy) / dt; // px per ms
    last.current = { x: e.clientX, y: e.clientY, t: now };

    if (speed > 0.06) {
      water.current?.drop(e.clientX, e.clientY, Math.min(30 + speed * 70, 120), 2);
    }
    const s = sectionRef.current;
    if (s) {
      s.style.setProperty("--px", ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
      s.style.setProperty("--py", ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    water.current?.drop(e.clientX, e.clientY, 520, 4);
  };

  const onPointerLeave = () => {
    const s = sectionRef.current;
    s?.style.setProperty("--px", "0");
    s?.style.setProperty("--py", "0");
  };

  const pop = (i: number, e: React.PointerEvent<HTMLElement>) => {
    e.stopPropagation();
    water.current?.drop(e.clientX, e.clientY, 640, 5);
    setPopped((p) => (p.includes(i) ? p : [...p, i]));
    window.setTimeout(() => setPopped((p) => p.filter((n) => n !== i)), 2600);
  };

  /* scroll: content drifts up slower than the page and fades */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        sectionRef.current?.style.setProperty("--sy", String(Math.min(window.scrollY, 1200)));
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* headline: letters near the cursor lift, sharpen and brighten like a surface being touched */
  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;
    if (window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = Array.from(title.querySelectorAll<HTMLElement>("[data-ch]"));
    const vals = new Float32Array(chars.length);
    let px = -9999;
    let py = -9999;
    let raf = 0;
    let running = false;

    const loop = () => {
      const fs = parseFloat(getComputedStyle(title).fontSize);
      const reach = Math.max(140, fs * 1.8);
      let moving = false;
      for (let i = 0; i < chars.length; i++) {
        const el = chars[i];
        const r = el.getBoundingClientRect();
        // remove the lift we applied ourselves so the measurement does not feed back
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2 + vals[i] * 0.09 * fs;
        const d = Math.hypot(px - cx, py - cy);
        const t = Math.pow(Math.max(0, 1 - d / reach), 2);
        vals[i] += (t - vals[i]) * 0.13;
        if (Math.abs(t - vals[i]) > 0.002 || vals[i] > 0.002) moving = true;
        el.style.setProperty("--p", vals[i].toFixed(3));
      }
      if (moving) raf = requestAnimationFrame(loop);
      else running = false;
    };

    const kick = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      kick();
    };
    const onOut = () => {
      px = -9999;
      py = -9999;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onOut);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onOut);
    };
  }, []);

  const scrollDown = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: window.innerHeight * 0.96, behavior: "smooth" });
  };

  let n = 0;

  return (
    <section
      id="top"
      ref={sectionRef}
      className={styles.hero}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerLeave={onPointerLeave}
    >
      <WaterCanvas ref={water} />
      <div className={styles.shade} aria-hidden="true" />

      <div className={styles.bubbles} aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <div
            key={i}
            className={styles.bubbleDepth}
            style={
              {
                left: `${b.left}%`,
                width: b.size,
                height: b.size,
                "--depth": b.depth,
                "--dur": `${b.dur}s`,
                "--delay": `${b.delay}s`,
              } as React.CSSProperties
            }
          >
            <div className={styles.bubbleRise}>
              <button
                type="button"
                tabIndex={-1}
                className={styles.bubble}
                data-popped={popped.includes(i)}
                onPointerDown={(e) => pop(i, e)}
              />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.content}>
        <h1 ref={titleRef} className={styles.title} aria-label={LINES.map((l) => l.join(" ")).join(" ")}>
          {LINES.map((words, li) => (
            <span key={li} className={`${styles.line} ${li === 0 ? styles.lineA : styles.lineB}`} aria-hidden="true">
              {words.map((word, wi) => (
                <span key={wi}>
                  <span className={styles.word}>
                    {Array.from(word).map((ch, ci) => {
                      const idx = n++;
                      return (
                        <span key={ci} className={styles.char} data-ch="">
                          <span className={styles.charIn} style={{ "--i": idx } as React.CSSProperties}>
                            <span className={styles.charBob} style={{ "--i": idx } as React.CSSProperties}>
                              {ch}
                            </span>
                          </span>
                        </span>
                      );
                    })}
                  </span>
                  {wi < words.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className={styles.row}>
          <div className={styles.subWrap}>
            <span className={styles.live} aria-hidden="true" />
            <p className={styles.sub}>
              <span>Худгаас цорго хүртэл</span>
            </p>
          </div>

          <div className={styles.ctas}>
            <a href="#contact" className={styles.primary} data-liquid="">
              <Liquid />
              <span className={styles.primaryLabel}>Үнийн санал авах</span>
              <span className={styles.primaryIcon} aria-hidden="true">
                <svg className={styles.arrowOut} viewBox="0 0 24 24">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
                <svg className={styles.arrowIn} viewBox="0 0 24 24">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>

            <a href="#services" className={styles.ghost} data-roll="">
              <Roll text="Үйлчилгээ үзэх" />
            </a>
          </div>
        </div>
      </div>

      <a href="#services" className={styles.cue} data-liquid="" aria-label="Доош" onClick={scrollDown}>
        <Liquid />
        <span className={styles.cueIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </span>
      </a>

      <ul className={styles.services}>
        {SERVICES.map((s, i) => (
          <li key={s.title} className={styles.service} style={{ "--i": i } as React.CSSProperties}>
            <a
              href="#services"
              className={styles.card}
              data-liquid=""
              onPointerEnter={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                water.current?.drop(e.clientX || r.left + r.width / 2, r.top + 12, 420, 4);
              }}
            >
              <Liquid className={styles.cardLiquid} />
              <span className={styles.cardTop}>
                <span className={styles.num}>0{i + 1}</span>
                <span className={styles.arrow} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </span>
              <span className={styles.cardTitle}>{s.title}</span>
              <span className={styles.subsWrap}>
                <span className={styles.subs}>
                  {s.subs.map((t, k) => (
                    <span key={t} className={styles.subItem} style={{ "--k": k } as React.CSSProperties}>
                      {t}
                    </span>
                  ))}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className={styles.waves} aria-hidden="true">
        <svg className={`${styles.wave} ${styles.waveBack}`} viewBox="0 0 2400 80" preserveAspectRatio="none">
          <path d={WAVE} />
        </svg>
        <svg className={`${styles.wave} ${styles.waveFront}`} viewBox="0 0 2400 80" preserveAspectRatio="none">
          <path d={WAVE} />
        </svg>
      </div>
    </section>
  );
}