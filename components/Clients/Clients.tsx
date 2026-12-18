"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Liquid from "@/components/Liquid/Liquid";
import styles from "./Clients.module.css";

type Service = "install" | "clean" | "tank";

const SERVICES: Record<Service, string> = {
  install: "Нөөцийн сав угсралт",
  clean: "Нөөцийн сав цэвэрлэгээ",
  tank: "Нөөцийн сав",
};

/* brand: glow colour, inset: breathing room around the logo on its white tile */
const CLIENTS: { name: string; src: string; brand: string; inset: string; services: Service[] }[] = [
  { name: "Арвин Булаг Констракшн", src: "/arvin.jpg", brand: "#1c9b68", inset: "5%", services: ["install", "clean"] },
  { name: "Макс Групп", src: "/maks.png", brand: "#5663c4", inset: "6%", services: ["tank"] },
  { name: "Khan Altai Resource", src: "/khanaltai.png", brand: "#f26522", inset: "10%", services: ["install"] },
  { name: "Teso Group", src: "/teso.png", brand: "#1490d8", inset: "9%", services: ["clean"] },
  { name: "Монголын Алт (МАК)", src: "/mak.png", brand: "#e2804f", inset: "4%", services: ["install", "clean"] },
  { name: "MCS", src: "/mcs.jpg", brand: "#c0185a", inset: "0%", services: ["clean"] },
  { name: "Emart", src: "/emart.png", brand: "#fdb515", inset: "5%", services: ["clean"] },
];

const FILTERS = [
  { key: "all", label: "Бүгд" },
  { key: "install", label: "Угсралт" },
  { key: "clean", label: "Цэвэрлэгээ" },
] as const;
type Filter = (typeof FILTERS)[number]["key"];

const TITLE = ["Үйлчилгээ үзүүлдэг", "байгууллагууд"];
const match = (i: number, f: Filter) => f === "all" || CLIENTS[i].services.includes(f);

export default function Clients({ contactHref = "#contact" }: { contactHref?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(0);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting) setShown(true);
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const next = () =>
    setActive((a) => {
      for (let s = 1; s <= CLIENTS.length; s++) {
        const i = (a + s) % CLIENTS.length;
        if (match(i, filter)) return i;
      }
      return a;
    });

  const pickFilter = (f: Filter) => {
    setFilter(f);
    if (!match(active, f)) setActive(CLIENTS.findIndex((_, i) => match(i, f)));
  };

  const pick = (i: number) => {
    if (!match(i, filter)) setFilter("all");
    setActive(i);
  };

  let n = 0;

  return (
    <section id="clients" ref={ref} className={styles.section} data-in={shown}>
      <div className={styles.top}>
        <h2 className={styles.heading} aria-label={TITLE.join(" ")}>
          {TITLE.map((line, li) => (
            <span key={li} className={li === 0 ? styles.lineA : styles.lineB} aria-hidden="true">
              {line.split(" ").map((word) => (
                <span key={word} className={styles.word}>
                  {Array.from(word).map((ch, ci) => (
                    <span key={ci} className={styles.char} style={{ "--i": n++ } as React.CSSProperties}>
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </span>
          ))}
        </h2>

        <div className={styles.filters} role="group" aria-label="Үйлчилгээгээр шүүх">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" className={styles.filter} aria-pressed={filter === f.key} onClick={() => pickFilter(f.key)}>
              {f.label}
              <span>{CLIENTS.filter((_, i) => match(i, f.key)).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.wrap}>
        <ul className={styles.row} data-run={inView}>
          {CLIENTS.map((c, i) => {
            const on = active === i;
            const logo = <Image src={c.src} alt="" fill unoptimized sizes="400px" className={styles.img} />;
            return (
              <li
                key={c.src}
                className={styles.panel}
                data-on={on}
                data-dim={!match(i, filter)}
                style={{ "--c": i, "--brand": c.brand, "--inset": c.inset } as React.CSSProperties}
              >
                <div className={styles.water} aria-hidden="true" />

                <button type="button" className={styles.peek} aria-expanded={on} onClick={() => pick(i)}>
                  <span className={styles.thumb} aria-hidden="true">
                    <span>{logo}</span>
                  </span>
                  <span className={styles.peekName}>{c.name}</span>
                </button>

                <div className={styles.open} aria-hidden={!on}>
                  <div className={styles.inner}>
                    <div className={styles.plate}>
                      <span>{logo}</span>
                    </div>
                    <div className={styles.info}>
                      <h3 className={styles.name}>{c.name}</h3>
                      <ul className={styles.services}>
                        {c.services.map((s) => (
                          <li key={s}>{SERVICES[s]}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {on && <span key={filter} className={styles.progress} onAnimationEnd={next} aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      </div>

      <a href={contactHref} className={styles.cta} data-liquid="">
        <Liquid />
        <span>Танай байгууллагын усны савыг бид хариуцъя</span>
        <strong>Үнийн санал авах</strong>
      </a>
    </section>
  );
}