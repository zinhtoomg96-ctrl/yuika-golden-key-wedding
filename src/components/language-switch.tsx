"use client";

import type { Language } from "@/lib/copy";

const LANGS = [
  { code: "my", label: "မြန်မာ", face: "font-padauk" },
  { code: "ja", label: "日本語", face: "font-mincho" },
  { code: "en", label: "English", face: "font-cinzel tracking-[0.08em]" },
] as const;

export function LanguageSwitch({
  language,
  onChange,
}: {
  language: Language;
  onChange: (language: Language) => void;
}) {
  return (
    <div className="lang-pill pointer-events-auto" role="group" aria-label="Language">
      {LANGS.map((item) => (
        <button
          key={item.code}
          type="button"
          onClick={() => onChange(item.code)}
          className={item.face}
          aria-pressed={language === item.code}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
