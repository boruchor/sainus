"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import styles from "./Gallery.module.css";
import { CATALOG } from "./catalog";

type Item = {
  key: string;
  src: string;
  title: string;
  tag: string;
  prod?: boolean;
};

const DIR = "/uilchilgee";
const CLEAN = "Усны нөөцийн сав цэвэрлэгээ ариутгал";

// Order here = order in the lightbox
const ITEMS: Item[] = [
  ...CATALOG,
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
  },
  {
    key: "nerjin",
    src: `${DIR}/nerjin.jpg`,
    title: "Нержин усны нөөцийн сав",
    tag: "Нөөцийн сав",
    prod: true,
  },
  {
    key: "shv5",
    src: `${DIR}/shvvltvr_5.jpg`,
    title: "5 шатлалт шүүлтүүр",
    tag: "Шүүлтүүр",
    prod: true,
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

const GROUPS = [
  {
    title: "Усны нөөцийн сав",
    keys: ["grp", "nerjin", "modular", "frp", "usnii", "product-40"],
  },
  {
    title: "Өрхийн ус цэвэршүүлэгч",
    keys: [
      "shv5",
      "shat3",
      "existing-15",
      "existing-16",
      "product-47",
      "product-48",
    ],
  },
  {
    title: "Төвлөрсөн болон үйлдвэрийн систем",
    keys: ["factory", "product-46", "product-50", "product-51", "product-55"],
  },
  {
    title: "Шүүлтүүр ба мембран",
    keys: ["product-42", "product-44", "product-53", "product-57"],
  },
  {
    title: "Насос, клапан ба дагалдах хэрэгсэл",
    keys: [
      "product-43",
      "product-45",
      "product-49",
      "product-56",
      "product-58",
      "product-59",
      "product-60",
    ],
  },
  { title: "Хэт ягаан туяаны халдваргүйжүүлэлт", keys: ["product-54"] },
  { title: "Худаг ба цэвэрлэгээ", keys: ["drill", "clean1", "clean2"] },
];
const ORDERED_ITEMS = GROUPS.flatMap((group) =>
  group.keys.map((key) => ITEMS.find((item) => item.key === key)!),
);
const pad = (v: number) => String(v).padStart(2, "0");

type View = { i: number; x: number; y: number; dir: number; show: boolean };

export default function Gallery() {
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
      v
        ? {
            ...v,
            i: (v.i + d + ORDERED_ITEMS.length) % ORDERED_ITEMS.length,
            dir: d,
          }
        : v,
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

  let c = 0;
  const active = view ? ORDERED_ITEMS[view.i] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className={styles.section}
      data-in={shown}
    >
      <div className={styles.top}>
        <h2 className={styles.heading} style={{fontSize:"42px"}}>Зургийн галерей</h2>

        <div className={styles.stat}>
          <span className={styles.statNum}>{count}</span>
          <span className={styles.statLabel}>зураг</span>
        </div>
      </div>

      <div className={styles.groups}>
        {GROUPS.map((group) => (
          <section key={group.title} className={styles.group}>
            <h3 className={styles.groupTitle}>{group.title}</h3>
            <div className={styles.grid}>
              {group.keys.map((key) => {
                const index = ORDERED_ITEMS.findIndex(
                  (item) => item.key === key,
                );
                const item = ORDERED_ITEMS[index];
                return (
                  <button
                    key={key}
                    type="button"
                    className={`${styles.tile} ${item.prod ? styles.prod : styles.photo}`}
                    aria-label={item.title}
                    onClick={(e) => openAt(index, e)}
                  >
                    <span className={styles.media}>
                      <Image
                        src={item.src}
                        alt=""
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                        className={styles.img}
                      />
                    </span>
                    <span className={styles.cap}>
                      <span className={styles.tag}>
                        {item.tag === "Бүтээгдэхүүн" ? group.title : item.tag}
                      </span>
                      <span className={styles.capTitle}>{item.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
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
