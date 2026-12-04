export function GoldenKey({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 120" className={`key-svg ${className}`} aria-hidden>
      <defs>
        <linearGradient id="royal-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff6d8" />
          <stop offset="46%" stopColor="#e8c56a" />
          <stop offset="100%" stopColor="#a97828" />
        </linearGradient>
        <linearGradient id="royal-gold-round" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff1c4" />
          <stop offset="50%" stopColor="#d4a84a" />
          <stop offset="100%" stopColor="#8d6418" />
        </linearGradient>
        <linearGradient id="royal-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff8e4" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="url(#royal-gold-round)">
        <path d="M34 48 L6 60 L34 72 Z" />
        <rect x="32" y="50" width="176" height="20" rx="2" />
        <path d="M42 70 H54 V90 H66 V78 H78 V94 H90 V70 Z" />
        <path d="M46 50 H58 V34 H70 V42 H82 V30 H94 V50 Z" />
        <rect x="174" y="44" width="6" height="32" rx="2" />
        <rect x="186" y="44" width="6" height="32" rx="2" />
        <circle cx="248" cy="60" r="50" />
      </g>
      <rect x="34" y="57" width="174" height="5" fill="url(#royal-gold)" />
      <circle cx="248" cy="60" r="22" fill="#e4dad2" />
      <circle cx="248" cy="60" r="11" fill="none" stroke="#e7c878" strokeWidth="2" />
      <rect className="key-sheen" x="0" y="0" width="40" height="120" fill="url(#royal-sheen)" />
    </svg>
  );
}
