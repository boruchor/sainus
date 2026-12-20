import { useId } from "react";

export default function BrandMark({ className }: { className?: string }) {
  const id = useId().replaceAll(":", "");
  const gradientId = `sainus-gradient-${id}`;
  const dropId = `sainus-drop-${id}`;
  const dropPath = "M32 10C27 19 18 27 18 38a14 14 0 0 0 28 0C46 27 37 19 32 10Z";

  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#161e73" />
          <stop offset="58%" stopColor="#3157c9" />
          <stop offset="100%" stopColor="#3ca7e8" />
        </linearGradient>
        <clipPath id={dropId}>
          <path d={dropPath} />
        </clipPath>
      </defs>
      <circle cx="32" cy="32" r="32" fill={`url(#${gradientId})`} />
      <path d={dropPath} fill="#fff" />
      <g clipPath={`url(#${dropId})`} fill="none" stroke="#3157c9" strokeWidth="3.5" strokeLinecap="round">
        <path d="M17 31c5-3 10-3 15 0s10 3 15 0" />
        <path d="M17 39c5-3 10-3 15 0s10 3 15 0" />
      </g>
    </svg>
  );
}
