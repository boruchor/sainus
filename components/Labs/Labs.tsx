"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Labs.module.css";

const LABS = [
  { src: "/erdem.jpg", name: "Шинжлэх ухааны академи", sub: "Монгол Улс" },
  {
    src: "/us_suvag.png",
    name: "Усны төв лаборатори",
    sub: "Ус сувгийн удирдах газар, Улаанбаатар",
  },
];

const TITLE = ["Усны шинжилгээ", "хийлгэдэг байгууллага"];

const PARTICLES = Array.from({ length: 54 }, (_, i) => ({
  x: (i * 37.7 + 5) % 100,
  y: (i * 61.3 + 9) % 100,
  r: (i * 47) % 360,
  kind: i % 3,
}));

export default function Labs() {
  const stage = useRef<HTMLDivElement>(null);
  const target = useRef<{ x: number; y: number } | null>(null);
  const [shown, setShown] = useState(false);

  const place = (x: number, y: number) => {
    stage.current?.style.setProperty("--mx", `${x}px`);
    stage.current?.style.setProperty("--my", `${y}px`);
  };

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let x = el.clientWidth / 2;
    let y = el.clientHeight / 2;
    const tick = (t: number) => {
      const goal = target.current ?? {
        x: el.clientWidth * (0.5 + 0.4 * Math.sin(t / 2600)),
        y: el.clientHeight * (0.5 + 0.32 * Math.sin(t / 1700)),
      };
      x += (goal.x - x) * 0.09;
      y += (goal.y - y) * 0.09;
      place(x, y);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(raf);
        if (!e.isIntersecting) return;
        setShown(true);
        if (!still) raf = requestAnimationFrame(tick);
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    target.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      place(target.current.x, target.current.y);
  };

  return (
    <section id="labs" className={styles.section} data-in={shown}>
      <div className={styles.top}>
        <h2 className={styles.heading}>
          <span>{TITLE[0]}</span> <strong>{TITLE[1]}</strong>
        </h2>
        <p className={styles.lead}>
          Нүдэнд тунгалаг харагдах ус ч шинжилгээ шаарддаг. Линзийг хөдөлгөж
          ойроос хараарай.
        </p>
      </div>

      <div
        ref={stage}
        className={styles.stage}
        onPointerMove={move}
        onPointerDown={move}
        onPointerLeave={() => (target.current = null)}
      >
        <div className={styles.micro} aria-hidden="true">
          {PARTICLES.map((p, i) => (
            <i
              key={i}
              data-kind={p.kind}
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                rotate: `${p.r}deg`,
                animationDelay: `${-(i % 7)}s`,
              }}
            />
          ))}
        </div>

        <div className={styles.labs}>
          {LABS.map((l) => (
            <figure key={l.src} className={styles.seal}>
              <div className={styles.disc} tabIndex={0}>
                <div className={styles.crop}>
                  <Image
                    src={l.src}
                    alt={`${l.name} лого`}
                    fill
                    unoptimized
                    sizes="300px"
                    className={styles.img}
                  />
                </div>
              </div>
              <figcaption>
                <span className={styles.name}>{l.name}</span>
                <span className={styles.sub}>{l.sub}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className={styles.lens} aria-hidden="true" />
      </div>
    </section>
  );
}
