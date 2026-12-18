"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Liquid from "@/components/Liquid/Liquid";
import styles from "./Gallery.module.css";

type Item = {
  key: string;
  src: string;
  title: string;
  tag: string;
  prod?: boolean;
  ghost?: string;
  gs?: string;
  tint?: string;
};

const DIR = "/uilchilgee";
const CLEAN = "Усны нөөцийн сав цэвэрлэгээ ариутгал";

// Order here = order in the lightbox
const ITEMS: Item[] = [
  {
    key: "modular",
    src: `${DIR}/modular_sav.png`,
    title: "Угсармал усны нөөцийн сав",
    tag: "Нөөцийн сав",
  },
  {
    key: "drill",
    src: `${DIR}/guni_hudag.png`,
    title: "Гүний худаг ухах",
    tag: "Гүний худаг",
  },
  {
    key: "grp",
    src: `${DIR}/grp.jpg`,
    title: "GRP усны нөөцийн сав",
    tag: "Нөөцийн сав",
    prod: true,
    ghost: "GRP",
    tint: "var(--mist)",
  },
  {
    key: "nerjin",
    src: `${DIR}/nerjin.jpg`,
    title: "Нержин усны нөөцийн сав",
    tag: "Нөөцийн сав",
    prod: true,
    ghost: "Нержин",
    gs: "6vw",
    tint: "var(--sky)",
  },
  {
    key: "shv5",
    src: `${DIR}/shvvltvr_5.jpg`,
    title: "5 шатлалт шүүлтүүр",
    tag: "Шүүлтүүр",
    prod: true,
    ghost: "5 шат",
    gs: "7vw",
    tint: "var(--mist)",
  },
  {
    key: "usnii",
    src: `${DIR}/usnii_sav.jpg`,
    title: "Усны нөөцийн сав",
    tag: "Нөөцийн сав",
  },
  {
    key: "clean1",
    src: `${DIR}/tseverlegee_1.jpg`,
    title: CLEAN,
    tag: "Ариутгал",
  },
  {
    key: "factory",
    src: `${DIR}/vildveriin.jpg`,
    title: "Үйлдвэрийн ус цэвэршүүлэх шүүлтүүрийн систем",
    tag: "Шүүлтүүр",
  },
  {
    key: "clean2",
    src: `${DIR}/tseverlegee_2.webp`,
    title: CLEAN,
    tag: "Ариутгал",
  },
  {
    key: "frp",
    src: `${DIR}/frp.png`,
    title: "FRP усны нөөцийн сав",
    tag: "Нөөцийн сав",
  },
  {
    key: "shat3",
    src: `${DIR}/shvvltvr_3.jpg`,
    title: "3 шатлалт шүүлтүүрийн систем",
    tag: "Шүүлтүүр",
  },
];

// Each key must have a matching class in Gallery.module.css
const LAYOUT = [
  "modular",
  "drill",
  "grp",
  "nerjin",
  "shv5",
  "usnii",
  "clean1",
  "factory",
  "marquee",
  "clean2",
  "frp",
  "shat3",
  "cta",
];
const WORDS = ["FRP", "GRP", "Нержин", "Шүүлтүүр", "Ариутгал", "Гүний худаг"];
const TITLE = ["Зургийн", "галерей"];
const WAVE =
  "M0 46Q150 6 300 46T600 46T900 46T1200 46T1500 46T1800 46T2100 46T2400 46V80H0Z";

const pad = (v: number) => String(v).padStart(2, "0");

type View = { i: number; x: number; y: number; dir: number; show: boolean };

export default function Gallery({
  contactHref = "#contact",
}: {
  contactHref?: string | null;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const touchX = useRef<number | null>(null);
  const [shown, setShown] = useState(false);
  const [count, setCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<View | null>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.06 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!shown) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1500, 1);
      setCount(Math.round(ITEMS.length * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown]);

  const openAt = (i: number, e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    closing.current = false;
    setView({
      i,
      x: r.left + r.width / 2,
      y: r.top + r.height / 2,
      dir: 1,
      show: false,
    });
  };

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setView((v) => (v ? { ...v, show: false } : v));
    window.setTimeout(() => {
      setView(null);
      closing.current = false;
    }, 950);
  }, []);

  const go = useCallback((d: number) => {
    setView((v) =>
      v ? { ...v, i: (v.i + d + ITEMS.length) % ITEMS.length, dir: d } : v,
    );
  }, []);

  useEffect(() => {
    if (!view || view.show || closing.current) return;
    let b = 0;
    const a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() =>
        setView((v) => (v ? { ...v, show: true } : v)),
      );
    });
    return () => {
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
    };
  }, [view]);

  const isOpen = view !== null;
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(
      () => closeBtn.current?.focus({ preventScroll: true }),
      500,
    );
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [isOpen, close, go]);

  const track = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty(
      "--nx",
      ((e.clientX - r.left) / r.width - 0.5).toFixed(3),
    );
    el.style.setProperty(
      "--ny",
      ((e.clientY - r.top) / r.height - 0.5).toFixed(3),
    );
  };

  const release = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--nx", "0");
    e.currentTarget.style.setProperty("--ny", "0");
  };

  let c = 0;
  const active = view ? ITEMS[view.i] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className={styles.section}
      data-in={shown}
    >
      <div className={styles.wave} aria-hidden="true">
        <svg
          className={`${styles.waveSvg} ${styles.waveBack}`}
          viewBox="0 0 2400 80"
          preserveAspectRatio="none"
        >
          <path d={WAVE} />
        </svg>
        <svg
          className={`${styles.waveSvg} ${styles.waveFront}`}
          viewBox="0 0 2400 80"
          preserveAspectRatio="none"
        >
          <path d={WAVE} />
        </svg>
      </div>

      <div className={styles.top}>
        <h2 className={styles.heading} aria-label={TITLE.join(" ")}>
          {TITLE.map((word, wi) => (
            <span
              key={wi}
              className={`${styles.line} ${wi === 0 ? styles.lineA : styles.lineB}`}
              aria-hidden="true"
            >
              {Array.from(word).map((ch, ci) => {
                const idx = c++;
                return (
                  <span
                    key={ci}
                    className={styles.char}
                    style={{ "--i": idx } as React.CSSProperties}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>

        <div className={styles.stat}>
          <span className={styles.statNum}>{count}</span>
          <span className={styles.statLabel}>зураг</span>
        </div>
      </div>

      <div className={styles.grid}>
        {LAYOUT.map((k, n) => {
          const delay = { "--i": n } as React.CSSProperties;

          if (k === "marquee") {
            return (
              <div
                key={k}
                className={`${styles.tile} ${styles.marquee}`}
                style={delay}
                aria-hidden="true"
              >
                <div className={styles.track}>
                  {[0, 1].map((r) => (
                    <div key={r} className={styles.run}>
                      {WORDS.map((w) => (
                        <span key={w} className={styles.item}>
                          <span className={styles.word}>{w}</span>
                          <i className={styles.sep} />
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          if (k === "cta") {
            return (
              contactHref ? (
                <a
                  key={k}
                  href={contactHref}
                  className={`${styles.tile} ${styles.cta}`}
                  style={delay}
                  data-liquid=""
                >
                  <Liquid />
                  <span className={styles.ctaLabel}>Үнийн санал авах</span>
                  <span className={styles.ctaIcon} aria-hidden="true">
                    <svg className={styles.arrowOut} viewBox="0 0 24 24">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                    <svg className={styles.arrowIn} viewBox="0 0 24 24">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </a>
              ) : (
                <div key={k} className={`${styles.tile} ${styles.cta}`} style={delay}>
                  <span className={styles.ctaLabel}>Сайн ус</span>
                </div>
              )
            );
          }

          const idx = ITEMS.findIndex((x) => x.key === k);
          const it = ITEMS[idx];
          const style = {
            "--i": n,
            ...(it.tint ? { "--tint": it.tint } : {}),
          } as React.CSSProperties;

          return (
            <button
              key={k}
              type="button"
              className={`${styles.tile} ${styles[k]} ${it.prod ? styles.prod : styles.photo}`}
              style={style}
              aria-label={it.title}
              onClick={(e) => openAt(idx, e)}
              onPointerMove={track}
              onPointerLeave={release}
            >
              {it.ghost && (
                <span
                  className={styles.ghost}
                  aria-hidden="true"
                  style={
                    it.gs
                      ? ({ "--gs": it.gs } as React.CSSProperties)
                      : undefined
                  }
                >
                  {it.ghost}
                </span>
              )}
              <span className={styles.media}>
                <Image
                  src={it.src}
                  alt={it.title}
                  fill
                  unoptimized
                  priority={n < 3}
                  sizes="(max-width: 760px) 100vw, 55vw"
                  className={styles.img}
                />
              </span>
              <span className={styles.cap}>
                <span className={styles.tag}>{it.tag}</span>
                <span className={styles.capTitle}>{it.title}</span>
              </span>
              <span className={styles.zoom} aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
          );
        })}
      </div>

      {mounted &&
        view &&
        active &&
        createPortal(
          <div
            className={styles.lb}
            data-show={view.show}
            style={
              {
                "--lx": `${view.x}px`,
                "--ly": `${view.y}px`,
              } as React.CSSProperties
            }
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            onClick={close}
          >
            <div className={styles.lbTop}>
              <span className={styles.lbCount}>
                {pad(view.i + 1)} / {pad(ITEMS.length)}
              </span>
              <button
                ref={closeBtn}
                type="button"
                className={styles.lbBtn}
                aria-label="Хаах"
                onClick={close}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div
              className={styles.lbStage}
              onTouchStart={(e) => {
                touchX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                touchX.current = null;
                if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              }}
            >
              <button
                type="button"
                className={`${styles.lbBtn} ${styles.lbPrev}`}
                aria-label="Өмнөх"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>

              <figure key={view.i} className={styles.lbFig} data-dir={view.dir}>
                <div
                  className={styles.lbImg}
                  data-prod={active.prod ? "true" : "false"}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={active.src}
                    alt={active.title}
                    fill
                    unoptimized
                    sizes="90vw"
                    className={styles.lbImgEl}
                  />
                </div>
                <figcaption className={styles.lbCap}>
                  <span className={styles.tag}>{active.tag}</span>
                  <span className={styles.lbTitle}>{active.title}</span>
                </figcaption>
              </figure>

              <button
                type="button"
                className={`${styles.lbBtn} ${styles.lbNext}`}
                aria-label="Дараах"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
