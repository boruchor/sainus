"use client";

import { useEffect, useRef, useState } from "react";
import Liquid from "@/components/Liquid/Liquid";
import styles from "./Services.module.css";
import { useLanguage } from "@/components/LanguageProvider";

const SERVICES = [
  {
    key: "well",
    description: "Гүний худгийн хайгуул, өрөмдлөгөөс эхлэн насос болон ус татах тоног төхөөрөмжийн нийлүүлэлт, угсралт, автомат удирдлагын систем, худгийн барилга байгууламжийн ажлыг нэгдсэн шийдлээр гүйцэтгэнэ.",
    title: "Гүний худаг бүтээн байгуулалт",
    subs: [
      { t: "Гүний худгийн хайгуул, өрөмдлөг", icon: "drill" },
      { t: "Худгийн тоног төхөөрөмж угсралт", icon: "pump" },
      { t: "Худгийн барилга байгууламж", icon: "wellhouse" },
      { t: "Ухаалаг худгийн хяналтын систем", icon: "smart" },
    ],
  },
  {
    key: "tank",
    description: "Айл өрх, албан байгууллага, үйлдвэр, уул уурхай, барилга байгууламжийн ус хангамжийн хэрэгцээнд зориулан усны нөөцийн савыг багтаамж, материал, ашиглалтын орчин болон техникийн шаардлагад нийцүүлэн сонгож, нийлүүлж, угсарч суурилуулна.",
    title: "Усны нөөцийн сав угсралт",
    subs: [
      { t: "FRP усны нөөцийн савны нийлүүлэлт, угсралт", icon: "frp" },
      { t: "GRP усны нөөцийн савны нийлүүлэлт, угсралт", icon: "grp" },
      { t: "Зэвэрдэггүй ган усны нөөцийн савны нийлүүлэлт, угсралт", icon: "steel" },
      { t: "Савны нэмэлт тоноглол, дагалдах системийн угсралт", icon: "pump" },
    ],
  },
  {
    key: "filter",
    description: "Усны эх үүсвэр, химийн найрлага, бохирдлын үзүүлэлт болон хэрэглээний шаардлагад үндэслэн механик, нүүрсэн, зөөлрүүлэх, мембран шүүлтүүр зэрэг технологийг хослуулсан ус цэвэршүүлэх системийг төлөвлөж, нийлүүлж, угсарна. Ингэснээр усан дахь элс, зэв, тунадас, хлор, хатуулаг болон бусад бохирдуулагчийн хэмжээг тохирох технологийн тусламжтайгаар бууруулна.",
    title: "Усны шүүлтүүрийн систем",
    subs: [
      { t: "Өрхийн хэрэглээний шүүлтүүр (3-аас 6 шүүлтүүртэй)", icon: "home" },
      { t: "Албан байгууллагын хэрэглээнд зориулсан томоохон шүүлтүүрийн цогц систем", icon: "plant" },
    ],
  },
  {
    key: "clean",
    description: "Усны нөөцийн савны доторх лаг, тунадас болон бохирдлыг зориулалтын тоног төхөөрөмжөөр цэвэрлэж, батлагдсан технологийн зааврын дагуу халдваргүйтгэл хийнэ. Савны хийцээс хамааран халуун уур, хэт ягаан туяа болон зориулалтын халдваргүйжүүлэх технологийг ашиглаж, цэвэрлэгээ, ариутгалын ажлын чанарыг хянана.",
    title: "Ариутгал халдваргүйтгэл",
    subs: [
      { t: "Усны нөөцийн сав цэвэрлэгээ ариутгал", icon: "wash" },
      { t: "Хортон шавж устгах", icon: "bug" },
    ],
  },
];

const TITLE = ["Бидний", "үйлчилгээ"];
const TOTAL = SERVICES.reduce((a, s) => a + s.subs.length, 0);

const FILTER_DOTS = [
  { x: 33, d: 0 },
  { x: 45, d: 0.5 },
  { x: 57, d: 1.1 },
  { x: 39, d: 1.6 },
  { x: 51, d: 2.1 },
];
const FILTER_DOTS_B = [
  { x: 108, d: 0.3 },
  { x: 120, d: 1.4 },
];

const ICONS: Record<string, () => React.ReactElement> = {
  drill: () => (
    <svg className={styles.ic} viewBox="0 0 32 32">
      <path d="M3 11H12M20 11H29" />
      <g className={styles.icBit}>
        <path d="M16 3V19" />
        <path d="M12 14L20 11M12 18L20 15" />
        <path d="M12 19H20L16 28Z" />
      </g>
    </svg>
  ),
  pump: () => (
    <svg className={styles.ic} viewBox="0 0 32 32">
      <path d="M16 3V9" />
      <rect x="10" y="9" width="12" height="15" rx="4" />
      <path className={styles.icFlow} d="M13 14H19M13 19H19" />
      <path d="M16 24V29" />
    </svg>
  ),
  wellhouse: () => (
    <svg className={styles.ic} viewBox="0 0 32 32">
      <path d="M5 11L16 4L27 11Z" />
      <path d="M8 11V24M24 11V24" />
      <path d="M6 24H26M7 24V28H25V24" />
      <g className={styles.icBob}>
        <path d="M16 11V16" />
        <path d="M13 16H19V21H13Z" />
      </g>
    </svg>
  ),
  smart: () => (
    <svg className={styles.ic} viewBox="0 0 32 32">
      <path d="M11 28c-3.9 0-6.5-2.6-6.5-6.2C4.5 18 11 10 11 10s6.5 8 6.5 11.8c0 3.6-2.6 6.2-6.5 6.2Z" />
      <circle className={styles.icFill} cx="22" cy="17" r="1.5" />
      <path className={styles.icPulse} style={{ "--d": "0s" } as React.CSSProperties} d="M22 12.5a4.5 4.5 0 0 1 4.5 4.5" />
      <path className={styles.icPulse} style={{ "--d": "0.25s" } as React.CSSProperties} d="M22 8a9 9 0 0 1 9 9" />
    </svg>
  ),
  frp: () => (
    <svg className={styles.ic} viewBox="0 0 32 32">
      <rect className={styles.icLevel} x="5" y="11" width="22" height="10" rx="5" />
      <rect x="3" y="9" width="26" height="14" rx="7" />
      <path d="M11 9V23M21 9V23" />
      <path d="M8 23V28M24 23V28" />
      <path d="M14 9V6H18V9" />
    </svg>
  ),
  grp: () => (
    <svg className={styles.ic} viewBox="0 0 32 32">
      <rect className={styles.icLevel} x="6" y="8" width="20" height="16" />
      <rect x="5" y="7" width="22" height="18" rx="2" />
      <path d="M5 13H27M5 19H27M12.3 7V25M19.7 7V25" />
      <path d="M8 25V29M24 25V29" />
    </svg>
  ),
  steel: () => (
    <svg className={styles.ic} viewBox="0 0 32 32">
      <ellipse cx="16" cy="9" rx="9" ry="3.5" />
      <path d="M7 9V24C7 26 11 27.5 16 27.5S25 26 25 24V9" />
      <path className={styles.icSheen} d="M11.5 13V23" />
    </svg>
  ),
  home: () => (
    <svg className={styles.ic} viewBox="0 0 32 32">
      <rect x="4" y="7" width="6" height="15" rx="3" />
      <rect x="13" y="7" width="6" height="15" rx="3" />
      <rect x="22" y="7" width="6" height="15" rx="3" />
      <path d="M7 22V26H25V22M16 26V29" />
      <circle className={`${styles.icFill} ${styles.icDrop}`} cx="7" cy="11" r="1.2" />
    </svg>
  ),
  plant: () => (
    <svg className={styles.ic} viewBox="0 0 32 32">
      <rect x="3" y="7" width="10" height="19" rx="4" />
      <rect x="19" y="7" width="10" height="19" rx="4" />
      <path d="M13 13H19M13 20H19" />
      <path d="M8 26V29M24 26V29" />
      <circle cx="16" cy="6" r="2.6" />
      <path className={styles.icNeedle} d="M16 6L17.6 4.6" />
    </svg>
  ),
  wash: () => (
    <svg className={styles.ic} viewBox="0 0 32 32">
      <rect x="4" y="11" width="18" height="17" rx="3" />
      <path d="M4 18q4.5-3 9 0t9 0" />
      <circle className={`${styles.icFill} ${styles.icRise}`} cx="10" cy="24" r="1.2" />
      <circle className={`${styles.icFill} ${styles.icRise}`} cx="16" cy="23" r="1.2" style={{ "--d": "0.4s" } as React.CSSProperties} />
      <path className={`${styles.icFill} ${styles.icSpark}`} d="M26 3q.6 3.9 4.5 4.5q-3.9.6-4.5 4.5q-.6-3.9-4.5-4.5q3.9-.6 4.5-4.5Z" />
    </svg>
  ),
  bug: () => (
    <svg className={styles.ic} viewBox="0 0 32 32">
      <g className={styles.icBug}>
        <ellipse cx="16" cy="19" rx="5" ry="7.5" />
        <circle cx="16" cy="10" r="2.8" />
        <path d="M11 16L5 13M11 20H4M11 24L5 27M21 16L27 13M21 20H28M21 24L27 27M14 8L12 4M18 8L20 4" />
      </g>
      <path d="M4 4L28 28" />
    </svg>
  ),
};

function WellArt() {
  return (
    <svg className={styles.art} viewBox="0 0 320 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="svc-dirt" width="30" height="26" patternUnits="userSpaceOnUse">
          <ellipse className={styles.wPebble} cx="6" cy="6" rx="3" ry="2" />
          <ellipse className={styles.wPebble} cx="21" cy="15" rx="2.2" ry="1.6" />
          <path className={styles.wSpeck} d="M12 22l3-1M25 4l2 1" />
        </pattern>
        <pattern id="svc-sand" width="14" height="12" patternUnits="userSpaceOnUse">
          <circle className={styles.wGrain} cx="3" cy="3" r="1" />
          <circle className={styles.wGrain} cx="10" cy="7" r="1.1" />
          <circle className={styles.wGrain} cx="6" cy="10.5" r="0.8" />
        </pattern>
      </defs>

      <path className={styles.wDirtA} d="M0 150H320V440H0Z" />
      <path fill="url(#svc-dirt)" d="M0 150H320V440H0Z" />
      <path className={styles.wDirtB} d="M0 216Q40 206 80 216T160 216T240 216T320 216V440H0Z" />
      <path fill="url(#svc-dirt)" d="M0 216Q40 206 80 216T160 216T240 216T320 216V440H0Z" />
      <ellipse className={styles.wStone} cx="62" cy="242" rx="10" ry="6.5" />
      <ellipse className={styles.wStone} cx="252" cy="236" rx="8" ry="5.5" />
      <ellipse className={styles.wStone} cx="226" cy="258" rx="5.5" ry="4" />
      <path className={styles.wSandL} d="M0 274Q40 264 80 274T160 274T240 274T320 274V440H0Z" />
      <path fill="url(#svc-sand)" d="M0 274Q40 264 80 274T160 274T240 274T320 274V440H0Z" />
      <path className={styles.wBed} d="M0 296Q50 290 100 296T200 296T300 296M0 318Q50 312 100 318T200 318T300 318" />

      <path className={styles.wAquiferB} d="M0 350Q40 338 80 350T160 350T240 350T320 350T400 350T480 350T560 350T640 350V440H0Z" />
      <path className={styles.wAquifer} d="M0 338Q40 326 80 338T160 338T240 338T320 338T400 338T480 338T560 338T640 338V440H0Z" />

      <path
        className={styles.wTicks}
        d="M70 170h12M70 190h7M70 210h12M70 230h7M70 250h12M70 270h7M70 290h12M70 310h7M70 330h12M70 350h7M70 370h12M70 390h7M70 410h12"
      />

      <rect className={styles.wPipe} x="152" y="150" width="16" height="186" rx="3" />
      <rect className={styles.wFill} x="155" y="153" width="10" height="180" rx="3" />
      {[0, 1.1, 2.2].map((d, i) => (
        <circle key={i} className={styles.wRise} cx="160" cy="330" r="2.6" style={{ "--d": `${d}s` } as React.CSSProperties} />
      ))}
      <rect className={styles.wPump} x="146" y="336" width="28" height="34" rx="9" />
      <path className={styles.wPumpLines} d="M152 346H168M152 353H168M152 360H168" />
      <path className={styles.wBit} d="M150 370H170L160 394Z" />
      <path className={styles.wBitLine} d="M154 377H166M157 384H163" />

      <path className={styles.wGround} d="M0 150H320" />
      <path className={styles.wGrass} d="M18 150l-3-9M24 150l1-11M30 150l4-8M266 150l-3-9M274 150l1-11M282 150l4-8M296 150l-2-7" />

      <rect className={styles.wWalls} x="96" y="96" width="128" height="54" />
      <rect className={styles.wWindow} x="108" y="106" width="24" height="22" rx="3" />
      <path className={styles.wWindowLines} d="M120 106V128M108 117H132" />
      <path className={styles.wHousePipe} d="M160 150V114H190V122" />
      <path className={styles.wHousePipeIn} d="M160 150V114H190V122" />
      <path className={styles.wHouseFlow} d="M160 150V114H190V122" />
      <path className={styles.wStream} d="M190 126V138" />
      <path className={styles.wBucket} d="M176 136h28l-3 14h-22Z" />
      <rect className={styles.wBucketWater} x="179" y="140" width="22" height="9" />
      <path className={styles.wRoof} d="M80 98L160 42L240 98Z" />
    </svg>
  );
}

function TankArt() {
  return (
    <svg className={styles.art} viewBox="0 0 220 220" aria-hidden="true">
      <defs>
        <clipPath id="svc-tank">
          <rect x="46" y="48" width="108" height="144" rx="16" />
        </clipPath>
      </defs>
      <rect className={styles.tBody} x="46" y="48" width="108" height="144" rx="16" />
      <g clipPath="url(#svc-tank)">
        <g className={styles.tLevel}>
          <path className={styles.tWaveBack} d="M-20 0Q10 -9 40 0T100 0T160 0T220 0T280 0T340 0V200H-20Z" />
          <path className={styles.tWave} d="M-20 6Q10 -3 40 6T100 6T160 6T220 6T280 6T340 6V200H-20Z" />
        </g>
      </g>
      <path className={styles.tRibs} d="M46 84H154M46 120H154M46 156H154" />
      <rect className={styles.tLid} x="58" y="38" width="84" height="12" rx="6" />
      <path className={styles.tPipe} d="M206 70H154" />
      <path className={styles.tFlow} d="M206 70H154" />
      <path className={styles.tPipe} d="M100 192V208H206" />
      <path className={styles.tFlow} d="M100 192V208H206" />
      <path className={styles.tLadder} d="M30 62V186M38 62V186M30 76h8M30 92h8M30 108h8M30 124h8M30 140h8M30 156h8M30 172h8" />
    </svg>
  );
}

function FilterArt() {
  return (
    <svg className={styles.art} viewBox="0 0 240 150" aria-hidden="true">
      <rect className={styles.fW1} x="27" y="21" width="38" height="88" rx="9" />
      <rect className={styles.fW2} x="101" y="21" width="38" height="88" rx="9" />
      <rect className={styles.fW3} x="175" y="21" width="38" height="88" rx="9" />
      {FILTER_DOTS.map((p, i) => (
        <circle key={i} className={styles.fPart} cx={p.x} cy="28" r="2.2" style={{ "--d": `${p.d}s` } as React.CSSProperties} />
      ))}
      {FILTER_DOTS_B.map((p, i) => (
        <circle key={i} className={styles.fPart} cx={p.x} cy="28" r="2.2" style={{ "--d": `${p.d}s` } as React.CSSProperties} />
      ))}
      <rect className={styles.fCart} x="24" y="18" width="44" height="94" rx="12" />
      <rect className={styles.fCart} x="98" y="18" width="44" height="94" rx="12" />
      <rect className={styles.fCart} x="172" y="18" width="44" height="94" rx="12" />
      <rect className={styles.fCap} x="34" y="8" width="24" height="10" rx="4" />
      <rect className={styles.fCap} x="108" y="8" width="24" height="10" rx="4" />
      <rect className={styles.fCap} x="182" y="8" width="24" height="10" rx="4" />
      <path className={styles.fPipe} d="M0 136H240M46 112V136M120 112V136M194 112V136" />
      <path className={styles.fFlow} d="M0 136H240" />
    </svg>
  );
}

function CleanArt() {
  return (
    <svg className={styles.art} viewBox="0 0 240 200" aria-hidden="true">
      <defs>
        <clipPath id="svc-clean">
          <rect x="30" y="56" width="100" height="116" rx="14" />
        </clipPath>
      </defs>
      <rect className={styles.cTank} x="30" y="56" width="100" height="116" rx="14" />
      <g clipPath="url(#svc-clean)">
        <g className={styles.cLevel}>
          <path className={styles.cWaveBack} d="M-20 0Q10 -8 40 0T100 0T160 0T220 0T280 0T340 0V200H-20Z" />
          <path className={styles.cWave} d="M-20 5Q10 -3 40 5T100 5T160 5T220 5T280 5T340 5V200H-20Z" />
        </g>
        {[
          { x: 52, r: 2.6, d: 0 },
          { x: 74, r: 2, d: 0.9 },
          { x: 94, r: 3, d: 1.7 },
          { x: 112, r: 2.2, d: 0.4 },
        ].map((b, i) => (
          <circle key={i} className={styles.cBubble} cx={b.x} cy="162" r={b.r} style={{ "--d": `${b.d}s` } as React.CSSProperties} />
        ))}
        <g transform="skewX(-20)">
          <rect className={styles.cSheen} x="0" y="40" width="16" height="150" />
        </g>
      </g>
      <rect className={styles.cLid} x="42" y="46" width="76" height="12" rx="6" />

      <path className={styles.cHose} d="M228 24Q176 22 122 44Q96 54 80 66V82" />
      <path className={styles.cHoseRib} d="M228 24Q176 22 122 44Q96 54 80 66V82" />
      <path className={styles.cNozzle} d="M74 82H86L83 92H77Z" />
      <path className={styles.cSpray} d="M80 96L64 114M80 96V116M80 96L96 114M80 96L71 116M80 96L89 116" />

      <g transform="translate(186 150)">
        <g className={styles.cBug}>
          <ellipse className={styles.cBugBody} cx="0" cy="4" rx="9" ry="12" />
          <circle className={styles.cBugBody} cx="0" cy="-10" r="5" />
          <path className={styles.cBugLegs} d="M-8 -2l-10 -5M-9 5H-19M-8 12l-10 6M8 -2l10 -5M9 5h10M8 12l10 6M-3 -14l-4 -8M3 -14l4 -8" />
        </g>
        <circle className={styles.cBan} r="30" />
        <path className={styles.cBan} d="M-21 -21L21 21" />
      </g>

      <g transform="translate(18 60)">
        <path className={styles.cSpark} d="M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10Z" style={{ "--d": "0s" } as React.CSSProperties} />
      </g>
      <g transform="translate(142 118)">
        <path className={styles.cSpark} d="M0 -8Q1 -1 8 0Q1 1 0 8Q-1 1 -8 0Q-1 -1 0 -8Z" style={{ "--d": "1s" } as React.CSSProperties} />
      </g>
      <g transform="translate(78 32)">
        <path className={styles.cSpark} d="M0 -9Q1 -1 9 0Q1 1 0 9Q-1 1 -9 0Q-1 -1 0 -9Z" style={{ "--d": "1.9s" } as React.CSSProperties} />
      </g>
    </svg>
  );
}

const ART: Record<string, () => React.ReactElement> = {
  well: WellArt,
  tank: TankArt,
  filter: FilterArt,
  clean: CleanArt,
};

export default function Services({ contactHref = "#contact" }: { contactHref?: string | null }) {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [count, setCount] = useState({ a: 0, b: 0 });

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
    if (!shown) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1600, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setCount({ a: Math.round(SERVICES.length * e), b: Math.round(TOTAL * e) });
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown]);

  const track = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--nx", ((x / r.width - 0.5) * 2).toFixed(3));
    el.style.setProperty("--ny", ((y / r.height - 0.5) * 2).toFixed(3));
  };

  const release = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--nx", "0");
    e.currentTarget.style.setProperty("--ny", "0");
  };

  let n = 0;
  const titleLines = language === "en" ? ["Our", "services"] : TITLE;

  return (
    <section id="services" ref={sectionRef} className={styles.section} data-in={shown}>
      <div className={styles.top}>
        <h2 key={language} className={styles.heading} aria-label={titleLines.join(" ")}>
          {titleLines.map((word, wi) => (
            <span key={wi} className={`${styles.line} ${wi === 0 ? styles.lineA : styles.lineB}`} aria-hidden="true">
              {Array.from(word).map((ch, ci) => {
                const idx = n++;
                return (
                  <span key={ci} className={styles.char} style={{ "--i": idx } as React.CSSProperties}>
                    {ch}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{count.a}</span>
            <span className={styles.statLabel}>чиглэл</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>{count.b}</span>
            <span className={styles.statLabel}>үйлчилгээ</span>
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        {SERVICES.map((s, i) => {
          const Art = ART[s.key];
          return (
            <article
              key={s.key}
              id={`svc-${s.key}`}
              className={`${styles.card} ${styles[s.key]}`}
              style={{ "--c": i } as React.CSSProperties}
              onPointerMove={track}
              onPointerLeave={release}
            >
              <div className={styles.glow} aria-hidden="true" />
              {(s.key === "well" || s.key === "clean") && <div className={styles.pattern} aria-hidden="true" />}
              <Art />

              <header className={styles.head}>
                <span className={styles.num}>0{i + 1}</span>
                <span className={styles.chip}>{s.subs.length} үйлчилгээ</span>
              </header>

              <div className={styles.body}>
                <h3 className={styles.name}>{s.title}</h3>
                <p className={styles.description}>{s.description}</p>
                <ul className={styles.subs}>
                  {s.subs.map((sub, k) => {
                    const Icon = ICONS[sub.icon];
                    return (
                      <li key={sub.t}>
                        <a href={contactHref ?? `/uilchilgee#svc-${s.key}`} className={styles.sub} style={{ "--k": k } as React.CSSProperties}>
                          <span className={styles.subIcon} aria-hidden="true">
                            <Icon />
                          </span>
                          <span className={styles.subNum}>
                            {i + 1}.{k + 1}
                          </span>
                          <span className={styles.subText}>{sub.t}</span>
                          <svg className={styles.subArrow} viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          );
        })}

        <a
          href={contactHref ?? "/uilchilgee"}
          className={`${styles.card} ${styles.cta}`}
          style={{ "--c": SERVICES.length } as React.CSSProperties}
          data-liquid=""
        >
          <Liquid />
          <span className={styles.ctaTop}>Таны төсөлд тохирсон шийдэл</span>
          <span className={styles.ctaMain}>
            <span className={styles.ctaLabel}>{contactHref ? "Үнийн санал авах" : "Үйлчилгээтэй танилцах"}</span>
            <span className={styles.ctaIcon} aria-hidden="true">
              <svg className={styles.arrowOut} viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              <svg className={styles.arrowIn} viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
