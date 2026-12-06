// The only place the logo is defined (mark: a dhoop cone shaped like an A, a globe inside, smoke rising into a sprout).
// Colours come from CSS variables, so it works on light and dark backgrounds. Fixed-colour files: public/brand/.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 240" aria-hidden="true" className={className}>
      <MarkPaths />
    </svg>
  );
}

export function MarkPaths() {
  return (
    <>
      <path d="M96 44 C84 24 64 17 47 23 C57 41 80 49 96 44 Z" fill="var(--logo-glow)" />
      <path d="M104 44 C112 22 131 11 153 13 C147 34 125 48 104 44 Z" fill="var(--logo-glow)" />
      <path d="M100 106 C113 94 113 80 100 72 C87 64 85 54 96 44 M100 106 C87 94 87 80 100 72 C113 64 115 54 104 44" fill="none" stroke="var(--logo-glow)" strokeWidth="8" strokeLinecap="round" />
      <path d="M100 121 C104 121 106 125 108 130 L146 222 C148 228 145 232 139 232 L61 232 C55 232 52 228 54 222 L92 130 C94 125 96 121 100 121 Z" fill="var(--logo-ink)" />
      <g fill="none" stroke="var(--bg)" strokeWidth="6">
        <circle cx="100" cy="201" r="24" />
        <ellipse cx="100" cy="201" rx="10" ry="24" />
        <line x1="50" y1="201" x2="150" y2="201" />
      </g>
      <circle cx="100" cy="116" r="14" fill="var(--logo-glow)" opacity="0.22" />
      <circle cx="100" cy="116" r="7.5" fill="var(--logo-glow)" />
    </>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 232 64" role="img" aria-label="Ankur Worldwide" className={className} direction="ltr">
      <g transform="scale(0.2667)">
        <MarkPaths />
      </g>
      <text x="66" y="40" fontSize="35" textLength="164" lengthAdjust="spacing" fill="var(--logo-ink)" className="logo-word">
        ANKUR
      </text>
      <text x="67" y="58" fontSize="10.5" fontWeight="600" textLength="162" lengthAdjust="spacing" fill="var(--accent)" className="font-body">
        WORLDWIDE
      </text>
    </svg>
  );
}
