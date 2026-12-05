import type { Ref } from "react";

function BaroqueCorner() {
  return (
    <svg viewBox="0 0 140 140" className="h-full w-full" fill="none" aria-hidden>
      <path d="M10 130V52C10 26 28 10 56 10H130" stroke="#C5A059" strokeWidth="1.05" />
      <path d="M18 130V58C18 34 36 20 62 20H130" stroke="#E8D7A8" strokeWidth="0.7" />
      <path d="M56 10c2 18-12 26-2 42 14-12 18-28 8-42" stroke="#C5A059" strokeWidth="0.95" />
      <path d="M34 42c14 3 18 14 12 26-14-2-20-12-12-26z" stroke="#B8924A" strokeWidth="0.85" fill="#C5A059" fillOpacity="0.12" />
      <path d="M42 34c10 8 8 18 0 26" stroke="#C5A059" strokeWidth="0.75" />
      <path d="M70 22c12 8 14 18 6 28" stroke="#C5A059" strokeWidth="0.8" />
      <path d="M88 14c8 10 4 18-4 26" stroke="#E4C77A" strokeWidth="0.7" />
      <path d="M24 72c8 12 5 22-3 30" stroke="#C5A059" strokeWidth="0.75" />
      <path d="M16 92c10 7 9 16 2 24" stroke="#C5A059" strokeWidth="0.7" />
      <path d="M46 24c-8 10-6 16 2 20" stroke="#C5A059" strokeWidth="0.65" />
      <path d="M30 58c8 4 10 12 4 18" stroke="#E4C77A" strokeWidth="0.65" />
      <circle cx="56" cy="12" r="2.15" fill="#E7C878" />
      <circle cx="32" cy="40" r="1.55" fill="#C5A059" />
      <circle cx="74" cy="26" r="1.35" fill="#F6E4B4" />
      <circle cx="20" cy="78" r="1.25" fill="#E7C878" />
      <circle cx="96" cy="18" r="1.15" fill="#C5A059" />
    </svg>
  );
}

function SideSpray() {
  return (
    <svg viewBox="0 0 36 220" className="h-56 w-8" fill="none" aria-hidden>
      <path d="M18 8v204" stroke="#C5A059" strokeWidth="0.7" />
      <path d="M18 28c10 6 12 16 2 22-8-6-10-14-2-22z" stroke="#C5A059" strokeWidth="0.7" fill="#C5A059" fillOpacity="0.12" />
      <path d="M18 58c-10 6-12 16-2 22 8-6 10-14 2-22z" stroke="#C5A059" strokeWidth="0.7" fill="#C5A059" fillOpacity="0.12" />
      <path d="M18 92c10 6 12 16 2 22-8-6-10-14-2-22z" stroke="#C5A059" strokeWidth="0.7" fill="#C5A059" fillOpacity="0.1" />
      <path d="M18 124c-10 6-12 16-2 22 8-6 10-14 2-22z" stroke="#C5A059" strokeWidth="0.7" fill="#C5A059" fillOpacity="0.1" />
      <path d="M18 158c10 6 12 16 2 22-8-6-10-14-2-22z" stroke="#C5A059" strokeWidth="0.7" fill="#C5A059" fillOpacity="0.12" />
      <circle cx="18" cy="110" r="1.6" fill="#E7C878" />
      <circle cx="18" cy="14" r="1.2" fill="#C5A059" />
      <circle cx="18" cy="206" r="1.2" fill="#C5A059" />
    </svg>
  );
}

export function MonogramCrest({ nameRef }: { nameRef?: Ref<HTMLHeadingElement | null> }) {
  return (
    <div className="relative mx-auto w-64 sm:w-72">
      <svg viewBox="0 0 360 156" className="block h-auto w-full" fill="none" aria-hidden>
        <path d="M166 128C108 120 46 94 34 62 52 32 114 16 166 30" stroke="#C5A059" strokeWidth="1.05" />
        <path d="M194 128C252 120 314 94 326 62 308 32 246 16 194 30" stroke="#C5A059" strokeWidth="1.05" />
        <path d="M160 120C112 110 64 88 54 64 68 40 122 26 160 38" stroke="#E8D7A8" strokeWidth="0.7" />
        <path d="M200 120C248 110 296 88 306 64 292 40 238 26 200 38" stroke="#E8D7A8" strokeWidth="0.7" />
        <path d="M44 68c12 1 16 9 9 14-10-1-14-8-9-14z" stroke="#C5A059" strokeWidth="0.7" fill="#C5A059" fillOpacity="0.16" />
        <path d="M56 46c10 3 12 11 5 15-9-1-13-8-5-15z" stroke="#C5A059" strokeWidth="0.65" fill="#C5A059" fillOpacity="0.14" />
        <path d="M78 30c9 4 10 12 3 15-8-2-11-9-3-15z" stroke="#C5A059" strokeWidth="0.6" fill="#C5A059" fillOpacity="0.12" />
        <path d="M58 90c9 4 10 12 3 16-8-2-11-9-3-16z" stroke="#C5A059" strokeWidth="0.65" fill="#C5A059" fillOpacity="0.14" />
        <path d="M84 108c8 4 9 11 2 14-7-2-9-8-2-14z" stroke="#E4C77A" strokeWidth="0.6" fill="#C5A059" fillOpacity="0.1" />
        <path d="M316 68c-12 1-16 9-9 14 10-1 14-8 9-14z" stroke="#C5A059" strokeWidth="0.7" fill="#C5A059" fillOpacity="0.16" />
        <path d="M304 46c-10 3-12 11-5 15 9-1 13-8 5-15z" stroke="#C5A059" strokeWidth="0.65" fill="#C5A059" fillOpacity="0.14" />
        <path d="M282 30c-9 4-10 12-3 15 8-2 11-9 3-15z" stroke="#C5A059" strokeWidth="0.6" fill="#C5A059" fillOpacity="0.12" />
        <path d="M302 90c-9 4-10 12-3 16 8-2 11-9 3-16z" stroke="#C5A059" strokeWidth="0.65" fill="#C5A059" fillOpacity="0.14" />
        <path d="M276 108c-8 4-9 11-2 14 7-2 9-8 2-14z" stroke="#E4C77A" strokeWidth="0.6" fill="#C5A059" fillOpacity="0.1" />
        <path d="M148 20h64" stroke="#C5A059" strokeWidth="0.55" />
        <circle cx="180" cy="20" r="1.7" fill="#E7C878" />
        <path d="M148 136h64" stroke="#C5A059" strokeWidth="0.55" />
        <circle cx="180" cy="136" r="1.5" fill="#E7C878" />
      </svg>
      <h1
        ref={nameRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-serif text-lg tracking-[0.2em] text-[#8C6823] sm:text-xl"
      >
        KO & CHIT
      </h1>
    </div>
  );
}

export function StationeryFrame() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[46]" aria-hidden>
      <div className="absolute inset-[0.65rem] border border-[#C5A059]/35 md:inset-6" />
      <div className="absolute inset-[1.05rem] border border-[#C5A059]/35 md:inset-8" />
      <span className="suite-corner is-tl">
        <BaroqueCorner />
      </span>
      <span className="suite-corner is-tr">
        <BaroqueCorner />
      </span>
      <span className="suite-corner is-bl">
        <BaroqueCorner />
      </span>
      <span className="suite-corner is-br">
        <BaroqueCorner />
      </span>
      <span className="absolute top-1/2 left-5 hidden -translate-y-1/2 md:block">
        <SideSpray />
      </span>
      <span className="absolute top-1/2 right-5 hidden -translate-y-1/2 md:block">
        <SideSpray />
      </span>
    </div>
  );
}
