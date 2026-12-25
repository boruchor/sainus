"use client";

import styles from "./Roll.module.css";
import { useLanguage, translateText } from "@/components/LanguageProvider";

/**
 * Text that rolls upward and is replaced by a copy of itself.
 * Put data-roll on any ancestor that should trigger it (link, button).
 */
export default function Roll({ text }: { text: string }) {
  const { language } = useLanguage();
  const label = translateText(text, language);
  return (
    <span className={styles.roll} data-text={label}>
      <span className={styles.in}>{label}</span>
    </span>
  );
}
