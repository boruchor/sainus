"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Liquid from "@/components/Liquid/Liquid";
import Roll from "@/components/Roll/Roll";
import styles from "./ServicesHero.module.css";
import { useLanguage } from "@/components/LanguageProvider";

const LINES = [["Худгаас"], ["цорго", "хүртэл"]];
const PILLS = [
  { href: "#svc-well", label: "Гүний худаг" },
  { href: "#svc-tank", label: "Усны нөөцийн сав" },
  { href: "#svc-filter", label: "Усны шүүлтүүр" },
  { href: "#svc-clean", label: "Ариутгал халдваргүйтгэл" },
];
const BUBBLES = [
  { left: 56, size: 44, dur: 17, delay: 0 },
  { left: 64, size: 16, dur: 12, delay: 2.5 },
  { left: 72, size: 82, dur: 24, delay: 1 },
  { left: 80, size: 26, dur: 15, delay: 6 },
  { left: 88, size: 54, dur: 20, delay: 3.5 },
  { left: 46, size: 14, dur: 11, delay: 8 },
  { left: 94, size: 22, dur: 14, delay: 9 },
];
const WAVE = "M0 46Q150 6 300 46T600 46T900 46T1200 46T1500 46T1800 46T2100 46T2400 46V80H0Z";

export default function ServicesHero({ contactHref = "/#contact" }: { contactHref?: string }) {
  const { language } = useLanguage();
  const lines = language === "en" ? [["From", "well"], ["to", "tap"]] : LINES;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  let n = 0;

  return (
    <section className={styles.hero} data-in={ready}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.pattern} aria-hidden="true" />
      <div className={styles.bubbles} aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className={styles.bubble}
            style={{
              left: `${b.left}%`,
              width: b.size,
              height: b.size,
              "--dur": `${b.dur}s`,
              "--delay": `${b.delay}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div className={styles.content}>
        <nav className={styles.crumbs} aria-label="Зам">
          <Link href="/">Нүүр</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Үйлчилгээ</span>
        </nav>

        <h1 className={styles.title} aria-label={lines.map((l) => l.join(" ")).join(" ")}>
          {lines.map((words, li) => (
            <span key={li} className={`${styles.line} ${li === 0 ? styles.lineA : styles.lineB}`} aria-hidden="true">
              {words.map((word, wi) => (
                <span key={wi}>
                  <span className={styles.word}>
                    {Array.from(word).map((ch) => {
                      const idx = n++;
                      return (
                        <span key={idx} className={styles.char} style={{ "--i": idx } as React.CSSProperties}>
                          {ch}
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

        <p className={styles.lead}>Гүний худгаас эхлээд нөөцийн сав, шүүлтүүр, ариутгал хүртэл усны бүх шийдэл нэг дор.</p>
        <ul className={styles.pills}>
          {PILLS.map((p, i) => (
            <li key={p.href} style={{ "--i": i } as React.CSSProperties}>
              <a href={p.href} className={styles.pill}>
                <span className={styles.pillNum}>0{i + 1}</span>
                <span>{p.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.ctas}>
          <a href={contactHref} className={styles.primary} data-liquid="">
            <Liquid />
            <span className={styles.primaryLabel}>Үнийн санал авах</span>
            <span className={styles.primaryIcon} aria-hidden="true">
              <svg className={styles.arrowOut} viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              <svg className={styles.arrowIn} viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </a>
          <a href="#gallery" className={styles.ghost} data-roll="">
            <Roll text="Зураг үзэх" />
          </a>
        </div>
      </div>

      <div className={styles.waves} aria-hidden="true">
        <svg className={`${styles.wave} ${styles.waveBack}`} viewBox="0 0 2400 80" preserveAspectRatio="none"><path d={WAVE} /></svg>
        <svg className={`${styles.wave} ${styles.waveFront}`} viewBox="0 0 2400 80" preserveAspectRatio="none"><path d={WAVE} /></svg>
      </div>
    </section>
  );
}
