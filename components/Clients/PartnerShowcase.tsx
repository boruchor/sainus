"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./PartnerShowcase.module.css";
import { useLanguage } from "@/components/LanguageProvider";

type Partner = { name: string; logo?: string };

function PartnerRow({ partners }: { partners: Partner[] }) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rowRef = useRef<HTMLUListElement>(null);
  const playing = visible && !hovered && !focused && !reducedMotion && partners.length > 1;

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(row);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
    };
  }, []);

  return (
    <ul
      ref={rowRef}
      className={styles.row}
      data-playing={playing}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      {partners.map((partner, i) => (
        <li key={partner.name} className={styles.panel} data-active={active === i}>
          <button type="button" className={styles.card} aria-expanded={active === i} onClick={() => setActive(i)}>
            <span className={styles.logo}>
              {partner.logo ? <img src={partner.logo} alt="" loading="lazy" /> : <span>{partner.name}</span>}
            </span>
            <span className={styles.name}>{partner.name}</span>
            {active === i && partners.length > 1 && (
              <span className={styles.progress} aria-hidden="true" onAnimationEnd={() => setActive((n) => (n + 1) % partners.length)} />
            )}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function PartnerShowcase({ partners }: { partners: Partner[] }) {
  const { language } = useLanguage();
  const rows = Array.from({ length: Math.ceil(partners.length / 6) }, (_, i) => partners.slice(i * 6, i * 6 + 6));
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 key={language}>
          <span>{language === "en" ? "Trusted" : "Хамтран ажилладаг"}</span>{" "}
          <strong>{language === "en" ? "suppliers" : "байгууллагууд"}</strong>
        </h2>
        <div className={styles.rows}>
          {rows.map((row, i) => <PartnerRow key={i} partners={row} />)}
        </div>
      </div>
    </section>
  );
}
