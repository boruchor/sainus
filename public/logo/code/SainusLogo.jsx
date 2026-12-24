// Sainus.mn logo as a React component.
// Usage:
//   <SainusLogo />                              horizontal, for dark backgrounds (default)
//   <SainusLogo theme="light" />                for white / light backgrounds
//   <SainusLogo theme="white" />                one colour, white
//   <SainusLogo layout="stacked" size={80} />   mark above the name
//   <SainusMark size={32} />                    the circle mark alone
//
// The wordmark uses the Manrope font (weight 800). Load it once in your page:
//   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@800&display=swap">

import { useId } from "react";

const THEMES = {
  dark:  { name: "#FFFFFF", accent: "#3BA6EC", markWhite: false },
  light: { name: "#141B7E", accent: "#2F6FE0", markWhite: false },
  white: { name: "#FFFFFF", accent: "#FFFFFF", markWhite: true },
};

const BAND_COLOURS = ["#2F6FE0", "#3BA6EC", "#6FCBF7", "#8BEFF7"];
const WHITE_OPACITY = [0.5, 0.66, 0.84, 1];

export function SainusMark({ size = 40, white = false, title = "Sainus" }) {
  const id = useId().replace(/:/g, "");
  const fill = (i) => (white ? "#FFFFFF" : BAND_COLOURS[i]);
  const opacity = (i) => (white ? WHITE_OPACITY[i] : 1);
  return (
    <svg viewBox="0 10 100 100" width={size} height={size} role="img" aria-label={title} style={{ flexShrink: 0, display: "block" }}>
      <defs>
        <mask id={`sainus-${id}`} maskUnits="userSpaceOnUse" x="0" y="10" width="100" height="100">
          <path d="M50 14A46 46 0 1 0 50 106A46 46 0 1 0 50 14Z" fill="#fff" />
          <g fill="none" stroke="#000" strokeWidth="4.5" strokeLinecap="round">
            <path d="M-2 44C28 22 58 60 102 34" />
            <path d="M-2 66C32 42 62 86 102 56" />
            <path d="M-2 88C34 64 66 108 102 78" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#sainus-${id})`}>
        <rect x="-2" y="0" width="104" height="120" fill={fill(0)} fillOpacity={opacity(0)} />
        <path d="M-2 0H102V78C66 108 34 64 -2 88Z" fill={fill(1)} fillOpacity={opacity(1)} />
        <path d="M-2 0H102V56C62 86 32 42 -2 66Z" fill={fill(2)} fillOpacity={opacity(2)} />
        <path d="M-2 0H102V34C58 60 28 22 -2 44Z" fill={fill(3)} fillOpacity={opacity(3)} />
      </g>
    </svg>
  );
}

// size = height of the circle mark in px; the text scales with it.
export default function SainusLogo({ theme = "dark", layout = "horizontal", size = 40, href }) {
  const t = THEMES[theme] ?? THEMES.dark;
  const stacked = layout === "stacked";
  const fontSize = stacked ? size * 0.55 : size * 0.82;

  const content = (
    <span
      style={{
        display: "inline-flex",
        flexDirection: stacked ? "column" : "row",
        alignItems: "center",
        gap: stacked ? size * 0.18 : size * 0.32,
        textDecoration: "none",
      }}
    >
      <SainusMark size={size} white={t.markWhite} title="" />
      <span
        style={{
          fontFamily: "Manrope, system-ui, sans-serif",
          fontWeight: 800,
          fontSize,
          letterSpacing: "-0.035em",
          lineHeight: 1,
          color: t.name,
          whiteSpace: "nowrap",
        }}
      >
        Sain<span style={{ color: t.accent }}>us.mn</span>
      </span>
    </span>
  );

  return href ? (
    <a href={href} aria-label="Sainus.mn home" style={{ textDecoration: "none" }}>{content}</a>
  ) : (
    content
  );
}
