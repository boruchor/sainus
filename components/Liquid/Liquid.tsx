import styles from "./Liquid.module.css";

/**
 * A fill that rises with a rippling crest when its host is hovered.
 * The host needs: position relative, overflow hidden, isolation isolate,
 * data-liquid attribute, and optionally --liquid for the colour.
 */
export default function Liquid({ className = "" }: { className?: string }) {
  return <span className={`${styles.liquid} ${className}`} aria-hidden="true" />;
}