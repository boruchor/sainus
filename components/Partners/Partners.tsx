"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Liquid from "@/components/Liquid/Liquid";
import WaterCanvas, { type WaterHandle } from "@/components/Hero/WaterCanvas";
import styles from "./Partners.module.css";
import { useLanguage } from "@/components/LanguageProvider";

/*
  Logo files go in /public (rename them to match `src`, or edit `src` here).

  zoom:  scales a logo that has a lot of empty white margin inside its image file.
  fix:   brightens a logo whose image has a grey background so it turns white
         (only Ewater needs this). A transparent PNG makes both unnecessary.
  k:     relative size of the disc, o: how far it floats below or above the line,
  depth: how strongly it drifts with the pointer, dur: seconds per float cycle.
*/
const PARTNERS = [
  {
    key: "vontron",
    src: "/vontron.jpg",
    name: "Vontron",
    tag: "Шүүлтүүр",
    zoom: 1.5,
    fix: 1,
    k: 1,
    o: 0.14,
    depth: 30,
    dur: 7.4,
  },
  {
    key: "ewater",
    src: "/ewater.PNG",
    name: "Ewater",
    tag: "Бараа бүтээгдэхүүн",
    zoom: 1,
    fix: 1.18,
    k: 0.86,
    o: -0.12,
    depth: 52,
    dur: 6.2,
  },
  {
    key: "hidrotek",
    src: "/hidrotek.png",
    name: "Hidrotek",
    tag: "Бараа бүтээгдэхүүн",
    zoom: 1,
    fix: 1,
    k: 1.1,
    o: 0.08,
    depth: 22,
    dur: 8.2,
  },
  {
    key: "aoli",
    src: "/aoli.PNG",
    name: "Aoli",
    tag: "Усны насос",
    zoom: 1.25,
    fix: 1,
    k: 0.9,
    o: -0.14,
    depth: 46,
    dur: 6.8,
  },
  {
    key: "doori",
    src: "/doori.jpg",
    name: "Doori",
    tag: "Нөөцийн сав",
    zoom: 1.6,
    fix: 1,
    k: 1,
    o: 0.12,
    depth: 34,
    dur: 7.8,
  },
];

const TITLE = ["Бидний", "түншүүд"];
const WAVE =
  "M0 46Q150 6 300 46T600 46T900 46T1200 46T1500 46T1800 46T2100 46T2400 46V80H0Z";

export default function Partners({ wave = true }: { wave?: boolean }) {
  const { language } = useLanguage();
  const titleLines = language === "en" ? ["Our", "partners"] : TITLE;
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const water = useRef<WaterHandle>(null);
  const plates = useRef<(HTMLDivElement | null)[]>([]);
  const stageVisible = useRef(false);
  const last = useRef({ x: 0, y: 0, t: 0 });

  const [shown, setShown] = useState(false);
  const [count, setCount] = useState(0);
  const [live, setLive] = useState(-1);

  /* a ring of water spreads from just under a disc */
  const dropUnder = useCallback(
    (i: number, strength: number, radius: number) => {
      const el = plates.current[i];
      if (!el) return;
      const r = el.getBoundingClientRect();
      water.current?.drop(
        r.left + r.width / 2,
        r.bottom + r.height * 0.07,
        strength,
        radius,
      );
    },
    [],
  );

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
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => (stageVisible.current = e.isIntersecting),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!shown) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1400, 1);
      setCount(Math.round(PARTNERS.length * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown]);

  /* each disc lands on the water as it appears, then keeps stirring it softly */
  useEffect(() => {
    if (!shown) return;
    const timers = PARTNERS.map((_, i) =>
      window.setTimeout(() => dropUnder(i, 420, 4), 1000 + i * 150),
    );
    let j = 0;
    const id = window.setInterval(() => {
      if (!stageVisible.current) return;
      dropUnder(j % PARTNERS.length, 150, 3);
      j++;
    }, 1500);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearInterval(id);
    };
  }, [shown, dropUnder]);

  /* touch screens cannot hover, so the tide fills one disc after another */
  useEffect(() => {
    if (!shown) return;
    if (!window.matchMedia("(hover: none)").matches) return;
    let k = 0;
    setLive(0);
    const id = window.setInterval(() => {
      k = (k + 1) % PARTNERS.length;
      setLive(k);
    }, 3200);
    return () => window.clearInterval(id);
  }, [shown]);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const now = performance.now();
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    const dt = Math.max(now - last.current.t, 8);
    const speed = Math.hypot(dx, dy) / dt;
    last.current = { x: e.clientX, y: e.clientY, t: now };
    if (speed > 0.06)
      water.current?.drop(
        e.clientX,
        e.clientY,
        Math.min(30 + speed * 70, 120),
        2,
      );

    const s = stageRef.current;
    if (s) {
      const r = s.getBoundingClientRect();
      s.style.setProperty(
        "--px",
        (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3),
      );
      s.style.setProperty(
        "--py",
        (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3),
      );
    }
  };

  const onPointerLeave = () => {
    stageRef.current?.style.setProperty("--px", "0");
    stageRef.current?.style.setProperty("--py", "0");
  };

  let n = 0;

  return (
    <section
      id="partners"
      ref={sectionRef}
      className={`${styles.section} ${wave ? styles.hasWave : ""}`}
      data-in={shown}
    >
      {wave && (
        <div className={styles.topWave} aria-hidden="true">
          <svg
            className={`${styles.topWaveSvg} ${styles.topWaveBack}`}
            viewBox="0 0 2400 80"
            preserveAspectRatio="none"
          >
            <path d={WAVE} />
          </svg>
          <svg
            className={`${styles.topWaveSvg} ${styles.topWaveFront}`}
            viewBox="0 0 2400 80"
            preserveAspectRatio="none"
          >
            <path d={WAVE} />
          </svg>
        </div>
      )}

      <div className={styles.top}>
        <div className={styles.titleBlock}>
          <h2 key={language} className={styles.heading} aria-label={titleLines.join(" ")}>
            {titleLines.map((word, wi) => (
              <span
                key={wi}
                className={`${styles.line} ${wi === 0 ? styles.lineA : styles.lineB}`}
                aria-hidden="true"
                style={{fontSize:"46px"}}
              >
                {Array.from(word).map((ch, ci) => {
                  const idx = n++;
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
          <p className={styles.lead}>
            {language === "en"
              ? "We source our products from trusted supplier organizations."
              : "Бид бараа бүтээгдэхүүнээ захиалан авдаг итгэмжлэгдсэн нийлүүлэгч байгууллагууд."}
          </p>
        </div>

        <div className={styles.stat}>
          <span className={styles.statNum} style={{fontSize:"42px"}}>{count}</span>
          <span className={styles.statLabel}>байгууллага</span>
        </div>
      </div>

      <div
        ref={stageRef}
        className={styles.stage}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onPointerDown={(e) => water.current?.drop(e.clientX, e.clientY, 520, 4)}
      >
        <WaterCanvas ref={water} />
        <div className={styles.shade} aria-hidden="true" />

        <ul className={styles.row}>
          {PARTNERS.map((p, i) => (
            <li
              key={p.key}
              className={styles.cell}
              style={
                {
                  "--c": i,
                  "--k": p.k,
                  "--o": p.o,
                  "--depth": p.depth,
                  "--dur": `${p.dur}s`,
                  "--z": p.zoom,
                  "--b": p.fix,
                } as React.CSSProperties
              }
            >
              <div className={styles.enter}>
                <div className={styles.depth}>
                  <div className={styles.bob}>
                    <span className={styles.rim} aria-hidden="true" />
                    <div
                      ref={(el) => {
                        plates.current[i] = el;
                      }}
                      className={styles.plate}
                      data-liquid=""
                      data-live={live === i}
                      onPointerEnter={() => dropUnder(i, 360, 4)}
                    >
                      <Liquid className={styles.fill} />
                      <div className={styles.logo}>
                        <Image
                          src={p.src}
                          alt={`${p.name} лого`}
                          fill
                          unoptimized
                          sizes="(max-width: 1100px) 40vw, 20vw"
                          className={styles.img}
                        />
                      </div>
                    </div>
                  </div>
                  <span className={styles.shadow} aria-hidden="true" />
                </div>

                <div className={styles.meta}>
                  <span className={styles.name}>{p.name}</span>
                  <span className={styles.tag}>{p.tag}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
