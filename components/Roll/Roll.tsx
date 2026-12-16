import styles from "./Roll.module.css";

/**
 * Text that rolls upward and is replaced by a copy of itself.
 * Put data-roll on any ancestor that should trigger it (link, button).
 */
export default function Roll({ text }: { text: string }) {
  return (
    <span className={styles.roll} data-text={text}>
      <span className={styles.in}>{text}</span>
    </span>
  );
}
