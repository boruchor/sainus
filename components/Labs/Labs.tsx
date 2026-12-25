"use client";

import Image from "next/image";
import styles from "./Labs.module.css";
import { useLanguage } from "@/components/LanguageProvider";

const LABS = [
  { src: "/erdem.jpg", name: "Шинжлэх ухааны академи", sub: "Монгол Улс" },
  {
    src: "/media/brands/water-utility.png",
    name: "Усны төв лаборатори",
    sub: "Ус сувгийн удирдах газар, Улаанбаатар",
  },
];

const TITLE = ["Усны шинжилгээ", "хийлгэдэг байгууллага"];

export default function Labs() {
  const { language } = useLanguage();
  return (
    <section id="labs" className={styles.section}>
      <div className={styles.top}>
        <h2 className={styles.heading}>
          <span>{language === "en" ? "Water testing" : TITLE[0]}</span>{" "}
          <strong>{language === "en" ? "laboratories" : TITLE[1]}</strong>
        </h2>
        <p className={styles.lead}>
          {language === "en"
            ? "Even clear looking water needs testing. We have drinking water quality analyzed by accredited laboratories."
            : "Нүдэнд тунгалаг харагдах ус ч шинжилгээ шаарддаг. Бид ундны усны чанарыг итгэмжлэгдсэн лабораториудаар шинжлүүлдэг."}
        </p>
      </div>

      <div
        className={styles.stage}
      >
        <div className={styles.labs}>
          {LABS.map((l) => (
            <figure key={l.src} className={styles.seal}>
              <div className={styles.disc}>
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

      </div>
    </section>
  );
}
