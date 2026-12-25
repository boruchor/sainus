"use client";

import { useEffect, useRef } from "react";
import Liquid from "@/components/Liquid/Liquid";
import Roll from "@/components/Roll/Roll";
import BrandMark from "@/components/Brand/BrandMark";
import styles from "./Footer.module.css";
import { useLanguage } from "@/components/LanguageProvider";

const MENU = [
  { href: "/uilchilgee", label: "Үйлчилгээ" },
  { href: "/#projects", label: "Төсөл" },
  { href: "/#about", label: "Бидний тухай" },
  { href: "/#contact", label: "Холбоо барих" },
];

const SERVICES = ["Гүний худаг", "Усны нөөцийн сав", "Усны шүүлтүүр", "Ариутгал халдваргүйтгэл"];
const WAVE = "M0 46Q150 6 300 46T600 46T900 46T1200 46T1500 46T1800 46T2100 46T2400 46V80H0Z";

const CONTACT = {
  phone: "+976 8811 3890",
  tel: "+97688113890",
  email: "info@irmuunbarmat.mn",
  address: "Улаанбаатар хот, Баянзүрх дүүрэг 12 дугаар хороо, Смарт моторс барилгын 301 тоот",
};

export default function Footer({ showContact = true }: { showContact?: boolean }) {
  const { language } = useLanguage();
  const menu = showContact ? MENU : MENU.filter((item) => item.href !== "/#contact");
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const reveal = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        footer.dataset.inview = "true";
        reveal.disconnect();
      },
      { threshold: 0.08 },
    );
    reveal.observe(footer);

    return () => {
      reveal.disconnect();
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
          <p className={styles.lede}>Худгаас цорго хүртэл. Зураг төсөл, угсралт, засвар үйлчилгээг нэг дороос.</p>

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
            <li><a href="tel:+97670087009" className={styles.link}>+976 7008 7009</a></li>
          </ul>
        </div>}
      </div>

      <div className={styles.legal}>
        <p className={styles.copy}>© {new Date().getFullYear()} {language === "en" ? "Sain Us. All rights reserved." : "Сайн ус. Бүх эрх хуулиар хамгаалагдсан."}</p>
        <button type="button" className={styles.toTop} data-liquid="" aria-label="Дээш буцах" onClick={toTop}>
          <Liquid />
          <span className={styles.toTopIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </span>
        </button>
      </div>

      <div className={styles.mark} role="img" aria-label="Sainus.mn">
        <BrandMark className={styles.markIcon} />
        <span className={styles.markWord}><span>Sain</span><span className={styles.markAccent}>us</span><span className={styles.markDomain}>.mn</span></span>
      </div>
    </footer>
  );
}
