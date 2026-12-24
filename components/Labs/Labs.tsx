"use client";

import Image from "next/image";
import styles from "./Labs.module.css";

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
  return (
    <section id="labs" className={styles.section}>
      <div className={styles.top}>
        <h2 className={styles.heading}>
          <span>{TITLE[0]}</span> <strong>{TITLE[1]}</strong>
        </h2>
        <p className={styles.lead}>
          Нүдэнд тунгалаг харагдах ус ч шинжилгээ шаарддаг. Бид ундны усны
          чанарыг итгэмжлэгдсэн лабораториудаар шинжлүүлдэг.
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
