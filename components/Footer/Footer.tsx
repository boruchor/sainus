"use client";

import { useEffect, useRef } from "react";
import Liquid from "@/components/Liquid/Liquid";
import Roll from "@/components/Roll/Roll";
import styles from "./Footer.module.css";

const MENU = [
  { href: "/uilchilgee", label: "Үйлчилгээ" },
  { href: "#projects", label: "Төсөл" },
  { href: "#about", label: "Бидний тухай" },
  { href: "#contact", label: "Холбоо барих" },
];

const SERVICES = ["Гүний худаг", "Усны нөөцийн сав", "Усны шүүлтүүр", "Ариутгал халдваргүйтгэл"];

// placeholders: replace with the real details
const CONTACT = {
  phone: "+976 7700 0000",
  tel: "+97677000000",
  email: "info@sainus.mn",
  address: "Улаанбаатар хот, Монгол улс",
  hours: "Даваа–Баасан 09:00–18:00",
};

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4Z" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
];

const WORD = "Сайн ус";

// same wave as the hero, drawn twice so shifting by half is seamless
const WAVE = "M0 46Q150 6 300 46T600 46T900 46T1200 46T1500 46T1800 46T2100 46T2400 46V80H0Z";

// water line of the wordmark, in percent from its top edge
const EMPTY = 112;
const REST = 46;
const FULL = -10;

export default function Footer({ showContact = true }: { showContact?: boolean }) {
  const menu = showContact ? MENU : MENU.filter((item) => item.href !== "#contact");
  const footerRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const box = boxRef.current;
    const inner = innerRef.current;
    const fill = fillRef.current;
    if (!footer || !box || !inner || !fill) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* the headline rises once, when the footer first comes into view */
    const reveal = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        footer.dataset.inview = "true";
        reveal.disconnect();
      },
      { threshold: 0.08 },
    );
    reveal.observe(footer);

    /* scale the wordmark so it spans the full width of the page */
    const fit = () => {
      const w = inner.getBoundingClientRect().width;
      if (!w) return;
      const fs = parseFloat(getComputedStyle(inner).fontSize);
      inner.style.fontSize = `${((fs * box.clientWidth) / w) * 0.995}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit);

    /* the wordmark is a tank: water rises when it scrolls into view and floods on hover */
    let level = EMPTY;
    let target = EMPTY;
    let raf = 0;
    let inView = false;
    let hover = false;

    const paint = (now: number) => {
      const amp = 2.4 + Math.min(Math.abs(target - level), 40) * 0.07;
      const pts: string[] = [];
      for (let i = 0; i <= 32; i++) {
        const y = level + Math.sin(i * 0.72 + now * 0.0026) * amp;
        pts.push(`${((i / 32) * 100).toFixed(2)}% ${y.toFixed(2)}%`);
      }
      fill.style.clipPath = `polygon(${pts.join(",")},100% 100%,0 100%)`;
    };

    const loop = (now: number) => {
      level += (target - level) * 0.04;
      paint(now);
      raf = requestAnimationFrame(loop);
    };

    const aim = () => {
      target = !inView ? EMPTY : hover ? FULL : REST;
      if (reduce) {
        level = target;
        paint(0);
      }
    };

    const water = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (!inView) level = EMPTY;
        aim();
        if (reduce) return;
        if (inView) raf = requestAnimationFrame(loop);
        else paint(0);
      },
      { threshold: 0.3 },
    );
    water.observe(box);

    const enter = () => {
      hover = true;
      aim();
    };
    const leave = () => {
      hover = false;
      aim();
    };
    box.addEventListener("pointerenter", enter);
    box.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(raf);
      reveal.disconnect();
      water.disconnect();
      ro.disconnect();
      box.removeEventListener("pointerenter", enter);
      box.removeEventListener("pointerleave", leave);
    };
  }, []);

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer ref={footerRef} id="footer" className={styles.footer}>
      <div className={styles.waves} aria-hidden="true">
        <svg className={`${styles.wave} ${styles.waveBack}`} viewBox="0 0 2400 80" preserveAspectRatio="none">
          <path d={WAVE} />
        </svg>
        <svg className={`${styles.wave} ${styles.waveFront}`} viewBox="0 0 2400 80" preserveAspectRatio="none">
          <path d={WAVE} />
        </svg>
      </div>

      <div className={styles.top}>
        <h2 className={styles.cta}>
          <span className={`${styles.line} ${styles.lineA}`}>
            <span className={styles.lineIn}>Усны төслөө</span>
          </span>
          <span className={`${styles.line} ${styles.lineB}`}>
            <span className={styles.lineIn}>эхлүүлье</span>
          </span>
        </h2>

        <div className={styles.side}>
          <p className={styles.lede}>Худгаас цорго хүртэл — зураг төсөл, угсралт, засвар үйлчилгээг нэг дороос.</p>

          {showContact && <div className={styles.actions}>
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

            <ul className={styles.socials}>
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className={styles.social}
                    data-liquid=""
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                  >
                    <Liquid />
                    <svg className={styles.socialIcon} viewBox="0 0 24 24" aria-hidden="true">
                      {s.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>}
        </div>
      </div>

      <div className={styles.cols} data-contact={showContact}>
        <div>
          <h3 className={styles.colTitle}>Цэс</h3>
          <ul className={styles.list}>
            {menu.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={styles.link} data-roll="">
                  <Roll text={l.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={styles.colTitle}>Үйлчилгээ</h3>
          <ul className={styles.list}>
            {SERVICES.map((s) => (
              <li key={s}>
                <a href="/uilchilgee" className={styles.link} data-roll="">
                  <Roll text={s} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {showContact && <div className={styles.contact}>
          <h3 className={styles.colTitle}>Холбоо барих</h3>
          <ul className={styles.list}>
            <li>
              <a href={`tel:${CONTACT.tel}`} className={styles.link} data-roll="">
                <Roll text={CONTACT.phone} />
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className={styles.link} data-roll="">
                <Roll text={CONTACT.email} />
              </a>
            </li>
            <li className={styles.plain}>{CONTACT.address}</li>
            <li className={styles.plain}>{CONTACT.hours}</li>
          </ul>
        </div>}
      </div>

      <div className={styles.legal}>
        <p className={styles.copy}>© {new Date().getFullYear()} Сайн ус. Бүх эрх хуулиар хамгаалагдсан.</p>
        <button type="button" className={styles.toTop} data-liquid="" aria-label="Дээш буцах" onClick={toTop}>
          <Liquid />
          <span className={styles.toTopIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </span>
        </button>
      </div>

      <div ref={boxRef} className={styles.mark} aria-hidden="true">
        <span ref={innerRef} className={styles.markInner}>
          <span className={styles.outline}>{WORD}</span>
          <span ref={fillRef} className={styles.fill}>
            {WORD}
          </span>
        </span>
      </div>
    </footer>
  );
}
