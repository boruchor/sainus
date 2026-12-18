"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Liquid from "@/components/Liquid/Liquid";
import Roll from "@/components/Roll/Roll";
import styles from "./Navbar.module.css";

const LINKS = [
  { href: "/uilchilgee", label: "Үйлчилгээ" },
  { href: "#projects", label: "Төсөл" },
  { href: "#about", label: "Бидний тухай" },
  { href: "#contact", label: "Холбоо барих" },
];

const BRAND = "Сайн ус";
// five identical periods of 21 units so the loop is seamless when shifted by 21
const WAVE = "M-35 22" + "c3.5-3 7-3 10.5 0s7 3 10.5 0".repeat(5) + "V40H-35Z";

export default function Navbar({ showContact = true }: { showContact?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [dot, setDot] = useState({ x: 0, w: 0, on: false, snap: true });
  const links = showContact ? LINKS : LINKS.filter((link) => link.href !== "#contact");

  const navRef = useRef<HTMLUListElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const firstMenuLink = useRef<HTMLAnchorElement>(null);
  const lastY = useRef(0);

  /* hide on the way down, return on the way up, compact once scrolled */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 48);
        if (y > 220 && y > lastY.current + 4) setHidden(true);
        else if (y < lastY.current - 4 || y < 120) setHidden(false);
        lastY.current = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* menu: lock scroll, close on Escape, move focus in */
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => firstMenuLink.current?.focus({ preventScroll: true }), 450);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open]);

  const toggleMenu = useCallback(() => {
    const btn = menuBtnRef.current;
    if (btn) {
      const r = btn.getBoundingClientRect();
      document.documentElement.style.setProperty("--menu-x", `${r.left + r.width / 2}px`);
      document.documentElement.style.setProperty("--menu-y", `${r.top + r.height / 2}px`);
    }
    setOpen((v) => !v);
  }, []);

  /* the drop that glides under the hovered link */
  const moveDot = (el: HTMLElement) => {
    const list = navRef.current;
    if (!list) return;
    const a = el.getBoundingClientRect();
    const b = list.getBoundingClientRect();
    setDot((d) => ({ x: a.left - b.left + a.width / 2, w: a.width, on: true, snap: !d.on }));
  };

  useEffect(() => {
    if (dot.on && dot.snap) {
      const id = requestAnimationFrame(() => setDot((d) => ({ ...d, snap: false })));
      return () => cancelAnimationFrame(id);
    }
  }, [dot.on, dot.snap]);

  return (
    <>
      <header
        className={styles.header}
        data-scrolled={scrolled}
        data-hidden={hidden && !open}
        data-open={open}
      >
        <div className={styles.bar}>
          <a href="#top" className={styles.logo} aria-label={BRAND} onClick={() => setOpen(false)}>
            <svg className={styles.mark} viewBox="0 0 28 34" aria-hidden="true">
              <defs>
                <clipPath id="drop">
                  <path d="M14 1.5C14 1.5 3.5 13.6 3.5 21a10.5 10.5 0 0 0 21 0C24.5 13.6 14 1.5 14 1.5Z" />
                </clipPath>
              </defs>
              <path
                className={styles.markBody}
                d="M14 1.5C14 1.5 3.5 13.6 3.5 21a10.5 10.5 0 0 0 21 0C24.5 13.6 14 1.5 14 1.5Z"
              />
              <g clipPath="url(#drop)">
                <path
                  className={styles.markWave}
                  d={WAVE}
                />
              </g>
            </svg>
            <span className={styles.word} aria-hidden="true">
              {BRAND.split("").map((ch, i) => (
                <span key={i} className={styles.letter} style={{ "--i": i } as React.CSSProperties}>
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </span>
          </a>

          <nav className={styles.nav} aria-label="Үндсэн цэс">
            <ul
              ref={navRef}
              className={styles.list}
              onPointerLeave={() => setDot((d) => ({ ...d, on: false }))}
            >
              {links.map((l, i) => (
                <li key={l.href} className={styles.item} style={{ "--i": i } as React.CSSProperties}>
                  <a
                    href={l.href}
                    className={styles.link}
                    data-roll=""
                    onPointerEnter={(e) => moveDot(e.currentTarget)}
                    onFocus={(e) => moveDot(e.currentTarget)}
                  >
                    <Roll text={l.label} />
                  </a>
                </li>
              ))}
              <li
                className={styles.dot}
                aria-hidden="true"
                data-on={dot.on}
                data-snap={dot.snap}
                style={{ transform: `translate3d(${dot.x}px,0,0)` }}
              />
            </ul>
          </nav>

          <div className={styles.actions}>
            {showContact && (
              <a href="#contact" className={styles.cta} data-liquid="">
                <Liquid />
                <span className={styles.ctaLabel}>Үнийн санал</span>
              </a>
            )}

            <button
              ref={menuBtnRef}
              type="button"
              className={styles.burger}
              data-liquid=""
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Цэс хаах" : "Цэс нээх"}
              onClick={toggleMenu}
            >
              <Liquid />
              <span className={styles.burgerIcon} aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" className={styles.menu} data-open={open} aria-hidden={!open}>
        <div className={styles.menuInner}>
          <ul className={styles.menuList}>
            {links.map((l, i) => (
              <li
                key={l.href}
                className={styles.menuItem}
                data-side={i % 2 === 0 ? "l" : "r"}
                style={{ "--i": i } as React.CSSProperties}
              >
                <a
                  ref={i === 0 ? firstMenuLink : undefined}
                  href={l.href}
                  className={styles.menuLink}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                >
                  <span className={styles.menuNum}>0{i + 1}</span>
                  <span className={styles.menuText}>{l.label}</span>
                  <svg className={styles.menuArrow} viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 18 18 6M8 6h10v10" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.menuFoot}>
            <span>sainus.mn</span>
            {showContact && <a
              href="#contact"
              className={styles.menuCta}
              data-liquid=""
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <Liquid />
              <span className={styles.menuCtaLabel}>Үнийн санал авах</span>
            </a>}
          </div>
        </div>
      </div>
    </>
  );
}
