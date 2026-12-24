"use client";

import { useState } from "react";
import styles from "./CompanyContent.module.css";

const services = [
  "Гүний худаг бүтээн байгуулалт",
  "Усны нөөцийн сав угсралт",
  "Усны шүүлтүүрийн систем",
  "Ариутгал халдваргүйтгэл",
];

export default function RequestForm() {
  const [prepared, setPrepared] = useState(false);

  return (
    <form className={styles.request} onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const body = [
        `Нэр: ${data.get("name")}`,
        `Холбоо барих: ${data.get("phone")}`,
        `Үйлчилгээ: ${data.get("service")}`,
        `Байршил: ${data.get("location")}`,
        `Нэмэлт мэдээлэл: ${data.get("message")}`,
      ].join("\n");
      window.location.href = `mailto:info@irmuunbarmat.mn?subject=${encodeURIComponent("Үнийн санал авах хүсэлт")}&body=${encodeURIComponent(body)}`;
      setPrepared(true);
    }}>
      <h3>Үнийн санал авах хүсэлт</h3>
      <div className={styles.fields}>
        <label>Нэр<input name="name" required autoComplete="name" /></label>
        <label>Холбоо барих утас<input name="phone" required type="tel" autoComplete="tel" /></label>
        <label>Үйлчилгээ<select name="service" required defaultValue="">
          <option value="" disabled>Үйлчилгээ сонгох</option>
          {services.map((service) => <option key={service}>{service}</option>)}
        </select></label>
        <label>Байршил<input name="location" required /></label>
      </div>
      <label>Нэмэлт мэдээлэл<textarea name="message" rows={4} /></label>
      <button type="submit">Имэйлээр хүсэлт бэлтгэх ↗</button>
      {prepared && <p role="status">Имэйл програмд хүсэлтээ нээгээд илгээнэ үү. Мөн info@irmuunbarmat.mn хаягаар шууд холбогдож болно.</p>}
    </form>
  );
}
