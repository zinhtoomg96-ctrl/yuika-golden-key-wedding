"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ChandelierDust, GoldConfetti } from "@/components/gold-dust";
import { PhotoGallery } from "@/components/photo-gallery";
import { PALETTE, WEDDING_AT, MAPS_URL, copy, type Language } from "@/lib/copy";
import { MonogramCrest } from "@/components/stationery-frame";
import { HERO_PORTRAIT } from "@/lib/photos";

const unfoldEase = [0.22, 1, 0.36, 1] as const;

function Unfold({ children }: { children: ReactNode }) {
  return (
    <div style={{ perspective: "1000px" }}>
      <motion.div
        initial={{ opacity: 0, y: 45, rotateX: 12, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.85, ease: unfoldEase }}
        style={{ transformOrigin: "center top" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function useCountdown(target: string) {
  const [parts, setParts] = useState<[number, number, number, number] | null>(null);

  useEffect(() => {
    const tick = () => {
      const distance = Math.max(0, new Date(target).getTime() - Date.now());
      const days = Math.floor(distance / 86400000);
      const hours = Math.floor((distance % 86400000) / 3600000);
      const minutes = Math.floor((distance % 3600000) / 60000);
      const seconds = Math.floor((distance % 60000) / 1000);
      setParts([days, hours, minutes, seconds]);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return parts;
}

function face(language: Language) {
  if (language === "my") return "font-padauk";
  if (language === "ja") return "font-mincho";
  return "font-display";
}

function FiligreeCorner() {
  return (
    <svg viewBox="0 0 86 86" className="h-full w-full" fill="none" aria-hidden>
      <path d="M8 78V30C8 16 18 6 34 6h46" stroke="#C5A059" strokeWidth="1.15" />
      <path d="M14 78V34C14 22 24 14 38 14h36" stroke="#E8D7A8" strokeWidth="0.75" />
      <path d="M34 6c1 14-8 18-2 30 10-8 12-20 6-30" stroke="#C5A059" strokeWidth="1" />
      <path d="M20 24c10 2 14 10 10 18-10-1-16-8-10-18z" stroke="#B8924A" strokeWidth="0.9" />
      <path d="M46 16c8 6 10 14 4 20" stroke="#C5A059" strokeWidth="0.85" />
      <path d="M58 8c5 8 2 14-3 18" stroke="#E4C77A" strokeWidth="0.75" />
      <circle cx="34" cy="8" r="2.1" fill="#E7C878" />
      <circle cx="18" cy="26" r="1.45" fill="#C5A059" />
      <circle cx="50" cy="20" r="1.2" fill="#F6E4B4" />
    </svg>
  );
}

function LaceFrame({ children, reduce }: { children: ReactNode; reduce: boolean | null }) {
  return (
    <motion.div
      className="lace-frame"
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.28 }}
      transition={{ duration: reduce ? 0 : 0.95, ease: unfoldEase }}
    >
      <svg className="lace-arch" viewBox="0 0 320 100" preserveAspectRatio="none" fill="none" aria-hidden>
        <path
          d="M22 100C22 34 66 8 160 8C254 8 298 34 298 100"
          stroke="#C5A059"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M34 100C34 44 76 18 160 18C244 18 286 44 286 100"
          stroke="#E8D7A8"
          strokeWidth="0.8"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg className="lace-fleur" viewBox="0 0 40 28" fill="none" aria-hidden>
        <path d="M20 26C20 16 12 12 8 4c6 2 10 6 12 12 2-6 6-10 12-12-4 8-8 12-12 22z" stroke="#C5A059" strokeWidth="1" />
        <circle cx="20" cy="13" r="1.7" fill="#E7C878" />
      </svg>
      <span className="lace-corner is-tl"><FiligreeCorner /></span>
      <span className="lace-corner is-tr"><FiligreeCorner /></span>
      <span className="lace-corner is-bl"><FiligreeCorner /></span>
      <span className="lace-corner is-br"><FiligreeCorner /></span>
      <div className="lace-hem" aria-hidden />
      <div className="relative z-[1]">{children}</div>
    </motion.div>
  );
}

const UNIT_GLOSS = ["DAYS", "HOURS", "MIN", "SEC"] as const;

function CountdownFlourish({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 340 40"
      className={`mx-auto h-8 w-full max-w-[300px] text-[#C5A059] ${flip ? "-scale-y-100" : ""}`}
      fill="none"
      aria-hidden
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 20h92" strokeWidth="0.6" />
        <path d="M232 20h92" strokeWidth="0.6" />
        <path d="M108 20c10-1 16-7 22-7" strokeWidth="0.6" />
        <path d="M232 20c-10-1-16-7-22-7" strokeWidth="0.6" />
        <path d="M58 20c0-7 8-11 14-7 3 2 4 6 1 8-4 3-10 1-12-2" strokeWidth="0.7" />
        <path d="M282 20c0-7-8-11-14-7-3 2-4 6-1 8 4 3 10 1 12-2" strokeWidth="0.7" />
        <path d="M86 20c4-9 14-12 18-5" strokeWidth="0.7" />
        <path d="M254 20c-4-9-14-12-18-5" strokeWidth="0.7" />
        <path d="M96 20c2 7 10 10 16 4" strokeWidth="0.7" />
        <path d="M244 20c-2 7-10 10-16 4" strokeWidth="0.7" />
        <path d="M170 30c0-7-5-11-9-16 5 2 8 7 9 13 1-6 4-11 9-13-4 5-9 9-9 16z" strokeWidth="0.75" />
        <path d="M161 18c-7 1-11 6-9 10" strokeWidth="0.65" />
        <path d="M179 18c7 1 11 6 9 10" strokeWidth="0.65" />
      </g>
      <circle cx="170" cy="17" r="1.35" fill="currentColor" />
      <path d="M138 20l2.2-2.2 2.2 2.2-2.2 2.2z" fill="currentColor" />
      <path d="M197.6 20l2.2-2.2 2.2 2.2-2.2 2.2z" fill="currentColor" />
    </svg>
  );
}

function LetterLines({ text, className, reduce }: { text: string; className: string; reduce: boolean | null }) {
  return (
    <div className={className}>
      {text.split("\n").map((line, index) =>
        line.trim() === "" ? (
          <span key={index} className="block h-3" />
        ) : (
          <motion.span
            key={index}
            className="block"
            initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.7 }}
            transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : 0.22 + index * 0.07, ease: unfoldEase }}
          >
            {line}
          </motion.span>
        ),
      )}
    </div>
  );
}

export function InvitationScroll({ language }: { language: Language }) {
  const text = copy[language];
  const script = face(language);
  const parts = useCountdown(WEDDING_AT);
  const reduce = useReducedMotion();
  const [shade, setShade] = useState<(typeof PALETTE)[number]["id"]>("gold");
  const [bloom, setBloom] = useState(0);
  const [sent, setSent] = useState(false);
  const chosen = PALETTE.find((color) => color.id === shade) ?? PALETTE[1];

  function chooseShade(id: (typeof PALETTE)[number]["id"]) {
    setShade(id);
    setBloom((count) => count + 1);
  }

  function onReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <article className="mx-auto w-full max-w-[540px] text-[#3e342b]">
      <section className="relative flex min-h-svh flex-col justify-end overflow-hidden" aria-label="KO KO and CHIT CHIT">
        <video
          src="/chandelier-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-label="A crystal chandelier in a cream ballroom"
          className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full object-cover mix-blend-multiply [mask-image:radial-gradient(ellipse_64%_68%_at_center,black_42%,transparent_72%)] [-webkit-mask-image:radial-gradient(ellipse_64%_68%_at_center,black_42%,transparent_72%)]"
        />
        <motion.div
          className="pointer-events-none absolute inset-x-[12%] top-[4%] z-[1] h-[34%] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255, 214, 130, 0.72), rgba(255, 196, 110, 0.18) 46%, transparent 72%)",
          }}
          animate={reduce ? undefined : { opacity: [0.4, 0.85, 0.4], scale: [0.96, 1.05, 0.96] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <ChandelierDust />
        <div className="relative z-20 flex flex-col items-center px-6 pb-10 text-center">
          <MonogramCrest />
          <p className={`text-[0.68rem] tracking-[0.42em] text-[#6E5019] uppercase ${language === "en" ? "font-cinzel" : script}`}>
            {text.kicker}
          </p>
          <h1 className={`mt-2 text-balance text-4xl leading-tight text-[#3D2E1E] sm:text-5xl ${script}`}>
            {text.couple}
          </h1>
          <div className="portrait-locket mt-6">
            <Image
              src={HERO_PORTRAIT}
              alt={text.couple}
              fill
              quality={90}
              className="object-cover object-top"
              sizes="184px"
            />
            <span className="foil-face" aria-hidden />
          </div>
          <p className={`mt-5 text-sm text-[#3D2E1E] ${script}`}>
            {text.dateLine}
            <span className="mx-2 text-[#6E5019]">•</span>
            <span className={`text-xs tracking-[0.22em] text-[#6E5019] uppercase ${language === "en" ? "font-cinzel" : script}`}>
              {text.placeLine}
            </span>
          </p>
          <button
            type="button"
            className={`pointer-events-auto mt-5 inline-flex items-center gap-2 text-[0.68rem] text-[#6E5019] ${language === "en" ? "font-cinzel tracking-[0.22em] uppercase" : script}`}
            onClick={() => document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" })}
          >
            {text.scroll}
            <ChevronDown className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </section>

      <section id="countdown" className="w-full bg-[#FAF6F0] px-3 py-10 text-center sm:px-5" aria-label="Countdown">
        <CountdownFlourish />
        <dl className="mx-auto mt-5 flex items-start justify-center">
          {(parts ?? [0, 0, 0, 0]).map((value, index) => (
            <div key={UNIT_GLOSS[index]} className="flex items-start">
              {index > 0 ? (
                <span className="px-1 pt-2 text-[0.7rem] leading-none text-[#C5A059] sm:px-3 sm:pt-3" aria-hidden>
                  ✦
                </span>
              ) : null}
              <div className="flex min-w-0 flex-col items-center">
                <dd className={`countdown-figure font-serif text-3xl text-[#8C6823] tabular-nums sm:text-4xl ${reduce ? "" : "countdown-breathe"}`}>
                  {parts ? String(value).padStart(2, "0") : "—"}
                </dd>
                <dt className="m-0 mt-2 text-[#C5A059]">
                  <span className={`block text-[0.68rem] leading-none whitespace-nowrap ${language === "en" ? "font-cinzel tracking-[0.16em] uppercase" : script}`}>
                    {text.units[index]}
                  </span>
                  {language === "my" ? (
                    <span className="mt-1 block font-cinzel text-[0.48rem] leading-none tracking-[0.18em]">({UNIT_GLOSS[index]})</span>
                  ) : null}
                </dt>
              </div>
            </div>
          ))}
        </dl>
        <div className="mt-5">
          <CountdownFlourish flip />
        </div>
      </section>

      <section id="invitation" className="px-5 py-16">
        <Unfold>
          <LaceFrame reduce={reduce}>
            <p className={`text-center text-[0.68rem] tracking-[0.34em] text-[#a88848] uppercase ${language === "en" ? "font-cinzel" : script}`}>
              {text.formalEyebrow}
            </p>
            <h2 className={`mt-2 text-center text-4xl text-[#2f281f] ${script}`}>{text.formalTitle}</h2>
            <LetterLines
              text={text.formal}
              reduce={reduce}
              className={`mt-6 text-center text-[1.02rem] leading-8 text-[#3e342b] ${script}`}
            />
          </LaceFrame>
        </Unfold>
      </section>

      <section id="venue" className="px-6 pb-16">
        <Unfold>
        <p className={`text-center text-[0.68rem] tracking-[0.34em] text-[#a88848] uppercase ${language === "en" ? "font-cinzel" : script}`}>
          {text.venueEyebrow}
        </p>
        <h2 className={`mt-2 text-center text-4xl text-[#2f281f] ${script}`}>{text.venueTitle}</h2>
        <p className={`mx-auto mt-4 max-w-xs text-center text-sm leading-6 text-[#6d5c4a] ${script}`}>{text.schedule}</p>
        <div className="venue-medallion relative mx-auto mt-8 w-[78%]">
          <motion.div
            className="relative aspect-[3/4] overflow-hidden rounded-[999px] border-2 border-[#C5A059]/60 bg-[#f4ead8] shadow-inner"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: reduce ? 0 : 1.05, ease: unfoldEase }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: reduce ? 0 : 1.35, ease: unfoldEase }}
            >
              <Image
                src="/venue-watercolor.png"
                alt="A watercolor villa among cherry blossoms"
                fill
                className="object-cover mix-blend-multiply"
                sizes="320px"
              />
            </motion.div>
          </motion.div>
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 300 400" fill="none" aria-hidden>
            <path d="M150 16c-8 12-4 18 0 26 4-8 8-14 0-26z" stroke="#C5A059" strokeWidth="1.2" />
            <path d="M150 384c-8-12-4-18 0-26 4 8 8 14 0 26z" stroke="#C5A059" strokeWidth="1.2" />
            <circle cx="150" cy="22" r="2" fill="#E7C878" />
            <circle cx="150" cy="378" r="2" fill="#E7C878" />
          </svg>
        </div>
        <ol className="timeline mx-auto mt-8 max-w-sm">
          {text.beats.map((beat, index) => (
            <motion.li
              key={beat.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.6 }}
              transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : index * 0.12, ease: unfoldEase }}
            >
              <p className={`text-[0.62rem] text-[#a88848] ${language === "en" ? "font-cinzel tracking-[0.16em] uppercase" : script}`}>
                {beat.time}
              </p>
              <p className={`text-lg text-[#2f281f] ${script}`}>{beat.title}</p>
              <p className={`text-sm text-[#6d5c4a] ${script}`}>{beat.detail}</p>
            </motion.li>
          ))}
        </ol>
        <div className="mt-8 text-center">
          <p className={`text-[0.68rem] text-[#a88848] ${language === "en" ? "font-cinzel tracking-[0.16em] uppercase" : script}`}>
            {text.addressLabel}
          </p>
          <p className={`mt-2 whitespace-pre-line text-sm leading-6 ${script}`}>{text.address}</p>
          <motion.a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className={`gold-shimmer mt-4 inline-flex items-center gap-2 rounded-full border border-[#C5A059]/70 bg-[#fffaf2] px-4 py-2 text-sm text-[#8c6a2f] ${script}`}
          >
            <MapPin className="h-4 w-4" aria-hidden />
            {text.maps}
          </motion.a>
        </div>
        </Unfold>
      </section>

      <PhotoGallery language={language} />

      <section id="dress" className="px-6 pb-16">
        <Unfold>
        <p className={`text-center text-[0.68rem] tracking-[0.34em] text-[#a88848] uppercase ${language === "en" ? "font-cinzel" : script}`}>
          {text.dressEyebrow}
        </p>
        <h2 className={`mt-2 text-center text-4xl text-[#2f281f] ${script}`}>{text.dressTitle}</h2>
        <p className={`mx-auto mt-4 max-w-xs text-center text-sm leading-6 text-[#6d5c4a] ${script}`}>{text.dressLead}</p>
        <div className="mt-6 flex items-center justify-center gap-4" role="group" aria-label={text.dressTitle}>
          {PALETTE.map((color) => (
            <motion.button
              key={color.id}
              type="button"
              aria-pressed={shade === color.id}
              aria-label={color[language]}
              onHoverStart={() => chooseShade(color.id)}
              onClick={() => chooseShade(color.id)}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              className="palette-swatch"
              style={{ background: color.hex }}
            >
              {shade === color.id && (
                <motion.span
                  key={bloom}
                  className="pointer-events-none absolute -inset-2 rounded-full border-2 border-[#f6e3a8]"
                  initial={{ scale: 0.82, opacity: 0.95 }}
                  animate={{ scale: 1.55, opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              )}
            </motion.button>
          ))}
        </div>
        <p className={`mt-3 text-center text-sm text-[#8c6a2f] ${script}`}>
          {text.dressChosen}:{" "}
          <motion.span
            key={chosen.id}
            className="inline-block px-1"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: unfoldEase }}
            style={{ color: "#3e342b", boxShadow: `inset 0 -0.4em 0 ${chosen.hex}` }}
          >
            {chosen[language]}
          </motion.span>
        </p>
        <motion.div
          key={bloom}
          className="mt-4"
          initial={false}
          animate={
            bloom === 0
              ? { scale: 1 }
              : { scale: [1, 1.045, 1], filter: ["brightness(1)", "brightness(1.12)", "brightness(1)"] }
          }
          transition={{ duration: 0.85, ease: unfoldEase }}
        >
          <Image
            src="/dresscode-watercolor.png"
            alt="Watercolor guests in champagne, gold, slate blue, and sage"
            width={960}
            height={1200}
            className="h-auto w-full mix-blend-multiply"
          />
        </motion.div>
        </Unfold>
      </section>

      <section id="rsvp" className="px-6 pb-20">
        <Unfold>
        <p className={`text-center text-[0.68rem] tracking-[0.34em] text-[#a88848] uppercase ${language === "en" ? "font-cinzel" : script}`}>
          {text.rsvpEyebrow}
        </p>
        <h2 className={`mt-2 text-center text-4xl text-[#2f281f] ${script}`}>{text.rsvpTitle}</h2>
        {sent ? (
          <div className="letter mt-8 text-center">
            <GoldConfetti />
            <p className={`text-2xl text-[#2f281f] ${script}`}>{text.thanks}</p>
            <p className={`mt-3 text-sm text-[#6d5c4a] ${script}`}>{text.thanksLead}</p>
          </div>
        ) : (
          <form className="letter mt-8 space-y-3" onSubmit={onReply}>
            <p className={`pb-2 text-center text-sm leading-6 text-[#6d5c4a] ${script}`}>{text.rsvpLead}</p>
            <label className="block">
              <span className={`field-label ${script}`}>{text.fullName}</span>
              <input className="field" name="name" required autoComplete="name" />
            </label>
            <label className="block">
              <span className={`field-label ${script}`}>{text.phone}</span>
              <input className="field" name="phone" required placeholder={text.phoneHint} autoComplete="tel" />
            </label>
            <fieldset className="grid grid-cols-2 gap-2">
              <legend className="sr-only">Side</legend>
              <label className={`choice ${script}`}>
                <input type="radio" name="side" value="groom" required />
                {text.groom}
              </label>
              <label className={`choice ${script}`}>
                <input type="radio" name="side" value="bride" />
                {text.bride}
              </label>
            </fieldset>
            <fieldset className="grid gap-2">
              <legend className="sr-only">Attendance</legend>
              <label className={`choice ${script}`}>
                <input type="radio" name="attendance" value="accept" required />
                {text.accept}
              </label>
              <label className={`choice ${script}`}>
                <input type="radio" name="attendance" value="decline" />
                {text.decline}
              </label>
            </fieldset>
            <label className="block">
              <span className={`field-label ${script}`}>{text.guestCount}</span>
              <select className="field" name="guests" defaultValue="1">
                {["1", "2", "3", "4", "5"].map((count) => (
                  <option key={count}>{count}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={`field-label ${script}`}>{text.diet}</span>
              <input className="field" name="diet" placeholder={text.dietHint} />
            </label>
            <label className="block">
              <span className={`field-label ${script}`}>{text.wishes}</span>
              <textarea className="field min-h-28 resize-y" name="wishes" />
            </label>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`gold-button gold-shimmer w-full ${language === "my" ? "is-my" : language === "ja" ? "is-ja" : ""}`}
            >
              {text.send}
            </motion.button>
          </form>
        )}
        <p className="mt-14 text-center font-cinzel text-xs tracking-[0.14em] text-[#c5a059]">
          Crafted with love by YUIKA-Floral • Tokyo
        </p>
        </Unfold>
      </section>
    </article>
  );
}
