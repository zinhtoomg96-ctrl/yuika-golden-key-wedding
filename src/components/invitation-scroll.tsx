"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ChandelierDust } from "@/components/gold-dust";
import { PhotoGallery } from "@/components/photo-gallery";
import { WEDDING_AT, MAPS_URL, copy, type Language } from "@/lib/copy";
import { MonogramCrest } from "@/components/stationery-frame";
import { HERO_PORTRAIT } from "@/lib/photos";

const unfoldEase = [0.22, 1, 0.36, 1] as const;

const GOOGLE_SHEET_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbxO6V9HvE70qLEHNgVs8SlESMh-hBw042Y2hrgJFUCtFTJiZ7nv5eqRl7esjnTmazjcnQ/exec";

const RSVP_DEADLINE_AT = "2027-03-07T23:59:59+09:00";
const RSVP_SENT_KEY = "yuika_rsvp_submitted_v2";

const DEADLINE_CLOSED_MESSAGE = {
  my: "မင်္ဂလာပွဲ တက်ရောက် မရောက် ဖြည့်သည့်ဖောင်သည် သတ်မှတ်ထားသည့်ရက်ကျော်သွားသည့်အတွက်ကြောင့် တက်ရောက်မည်ဆိုပါက သတို့သား၊ သတို့သမီးအားတိုက်ရိုက် အကြောင်းကြားပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည် ခင်ဗျာ/ရှင်",
  ja: "ご出欠回答の受付期限を過ぎておりますため、ご出席をご希望される場合は、新郎新婦へ直接ご連絡くださいますようお願い申し上げます。",
  en: "The deadline for submitting the RSVP form has passed. If you wish to attend the wedding, we kindly ask that you notify the bride and groom directly.",
} as const;

const THANK_YOU_MESSAGE = {
  my: "မင်္ဂလာပွဲ ဖိတ်ကြားမှုကို အချိန်ပေးပြီး အကြောင်းပြန်ပေးတဲ့အတွက် အထူးပင်ကျေးဇူးတင်ရှိပါတယ်။\nကျွန်တော်/ကျွန်မတို့ရဲ့ အမှတ်တရနေ့လေးမှာ အတူတကွ ပျော်ရွှင်စွာ ဆင်နွှဲနိုင်ဖို့ မျှော်လင့်နေပါတယ်",
  ja: "このたびはご多用の中、ご出欠のお返事をいただき誠にありがとうございます。\n大切な記念の一日を皆様と共に楽しく過ごせますことを、心より楽しみにしております。",
  en: "Thank you very much for taking the time to RSVP to our wedding invitation.\nWe look forward to celebrating this memorable day joyfully together with you.",
} as const;

const DUPLICATE_MESSAGE = {
  my: "လူကြီးမင်း၏ အမည်/ဖုန်းနံပါတ်ဖြင့် စာရင်းသွင်းပြီး ဖြစ်ပါသည်။ အထူးကျေးဇူးတင်ရှိပါသည်။",
  ja: "すでにご回答が登録されております。誠にありがとうございます。",
  en: "Your RSVP has already been recorded. Thank you very much.",
} as const;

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

function accompanyingCount(value: string) {
  return value
    .split(/,|၊|&|နှင့်|\n/)
    .map((name) => name.trim())
    .filter((name) => name.length > 0).length;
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
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [deadlineClosed, setDeadlineClosed] = useState(false);
  const [sending, setSending] = useState(false);
  const [company, setCompany] = useState("");
  const [hasChildren, setHasChildren] = useState(false);
  const [childDetails, setChildDetails] = useState("");
  const guestTotal = 1 + accompanyingCount(company);
  const labelClass = `field-label text-xs font-medium leading-relaxed text-[#7A6236] ${script}`;
  const inputClass = "field text-xs leading-relaxed sm:text-sm placeholder:text-xs placeholder:text-[#8C7B6B]/70";
  const choiceClass = `choice !px-3 !py-2 !text-[12px] leading-normal font-normal ${script}`;
  const showClosedNotice = deadlineClosed && !isSubmitted && !isDuplicate;
  const noticeCardClass = `mt-8 whitespace-pre-line bg-[#FBF6EC]/90 border border-[#C5A059] rounded-2xl p-6 text-center leading-relaxed text-[#5C4018] shadow-sm ${script}`;

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(RSVP_SENT_KEY);
      if (stored === "duplicate") setIsDuplicate(true);
      else if (stored === "success" || stored === "1") setIsSubmitted(true);
    } catch {
      // Private browsing can block storage. The in-session reply still stands.
    }
    setDeadlineClosed(Date.now() > new Date(RSVP_DEADLINE_AT).getTime());
  }, []);

  async function onReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const side = String(data.get("side") ?? "");
    const attendance = String(data.get("attendance") ?? "");
    const accompanyingGuests = company.trim();
    const totalGuests = guestTotal;
    const hasChildrenValue = hasChildren ? "yes" : "no";
    const childDetailsValue = hasChildren ? childDetails.trim() : "";
    const dietary = String(data.get("diet") ?? "").trim();

    setSending(true);

    try {
      const response = await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name,
          phone,
          email,
          side,
          attendance,
          accompanyingGuests,
          totalGuests,
          hasChildren: hasChildrenValue,
          childDetails: childDetailsValue,
          dietary,
        }),
      });
      const result = (await response.json()) as { status?: string };
      if (result.status === "duplicate") {
        try {
          window.localStorage.setItem(RSVP_SENT_KEY, "duplicate");
        } catch {
          // Private browsing can block storage. The in-session reply still stands.
        }
        setIsDuplicate(true);
      } else if (result.status === "success") {
        try {
          window.localStorage.setItem(RSVP_SENT_KEY, "success");
        } catch {
          // Private browsing can block storage. The in-session reply still stands.
        }
        setIsSubmitted(true);
      }
    } catch {
      // Leave the form open when the sheet cannot be read.
    } finally {
      setSending(false);
    }
  }

  return (
    <article className="mx-auto w-full max-w-[540px] overflow-x-clip text-[#3e342b]">
      <section className="relative flex min-h-svh flex-col justify-end overflow-hidden pt-20" aria-label="KO and CHIT">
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
          <p className={`text-xs leading-relaxed tracking-[0.28em] text-[#6E5019] uppercase ${language === "en" ? "font-cinzel" : script}`}>
            {text.kicker}
          </p>
          <MonogramCrest />
          <div className="portrait-locket mt-5">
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
          <p className={`mt-5 text-[15px] leading-loose text-[#3D2E1E] ${script}`}>
            {text.dateLine}
            <span className="mx-2 text-[#6E5019]">•</span>
            <span className={`text-xs tracking-[0.22em] text-[#6E5019] uppercase ${language === "en" ? "font-cinzel" : script}`}>
              {text.placeLine}
            </span>
          </p>
          <button
            type="button"
            className={`pointer-events-auto mt-6 inline-flex items-center gap-2 text-xs leading-relaxed text-[#6E5019] ${language === "en" ? "font-cinzel tracking-[0.22em] uppercase" : script}`}
            onClick={() => document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" })}
          >
            {text.scroll}
            <ChevronDown className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </section>

      <section id="invitation" className="px-5 py-16">
        <Unfold>
          <LaceFrame reduce={reduce}>
            <h2 className={`text-center text-xl leading-relaxed text-[#2f281f] sm:text-2xl ${script}`}>{text.formalTitle}</h2>
            <LetterLines
              text={text.formal}
              reduce={reduce}
              className={`mt-6 text-center text-[15px] leading-loose text-[#3e342b] ${script}`}
            />
          </LaceFrame>
        </Unfold>
      </section>

      <section id="venue" className="px-6 pb-16">
        <Unfold>
        <h2 className={`text-center text-xl leading-relaxed text-[#2f281f] sm:text-2xl ${script}`}>{text.venueTitle}</h2>
        <p className={`mx-auto mt-4 max-w-xs text-center text-[15px] leading-loose text-[#6d5c4a] ${script}`}>{text.schedule}</p>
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
              <p className={`text-xs leading-relaxed text-[#a88848] ${language === "en" ? "font-cinzel tracking-[0.16em] uppercase" : script}`}>
                {beat.time}
              </p>
              <p className={`text-[15px] leading-loose text-[#2f281f] ${script}`}>{beat.title}</p>
              <p className={`text-[15px] leading-loose text-[#6d5c4a] ${script}`}>{beat.detail}</p>
            </motion.li>
          ))}
        </ol>
        <div className="mt-8 text-center">
          <p className={`text-xs leading-relaxed text-[#a88848] ${language === "en" ? "font-cinzel tracking-[0.16em] uppercase" : script}`}>
            {text.addressLabel}
          </p>
          <p className={`mt-2 whitespace-pre-line text-[15px] leading-loose ${script}`}>{text.address}</p>
          <motion.a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className={`gold-shimmer mt-4 inline-flex items-center gap-2 rounded-full border border-[#C5A059]/70 bg-[#fffaf2] px-4 py-2 text-[15px] leading-loose text-[#8c6a2f] ${script}`}
          >
            <MapPin className="h-4 w-4" aria-hidden />
            {text.maps}
          </motion.a>
        </div>
        </Unfold>
      </section>

      <PhotoGallery language={language} />

      <section id="countdown" className="relative w-full overflow-x-clip bg-[#FAF6F0] px-3 pt-2 pb-16 text-center" aria-label="Countdown">
        <CountdownFlourish />
        <dl className="mx-auto mt-5 flex items-start justify-center">
          {(parts ?? [0, 0, 0, 0]).map((value, index) => (
            <div key={UNIT_GLOSS[index]} className="flex items-start">
              {index > 0 ? (
                <span className="px-1 pt-2 text-xs leading-none text-[#C5A059] sm:px-3 sm:pt-3" aria-hidden>
                  ✦
                </span>
              ) : null}
              <div className="flex flex-col items-center">
                <dd className={`countdown-figure font-serif text-3xl text-[#8C6823] tabular-nums sm:text-4xl ${reduce ? "" : "countdown-breathe"}`}>
                  {parts ? String(value).padStart(2, "0") : "—"}
                </dd>
                <dt className="m-0 mt-2 text-[#C5A059]">
                  <span className={`block text-xs leading-relaxed whitespace-nowrap ${language === "en" ? "font-cinzel tracking-[0.16em] uppercase" : script}`}>
                    {text.units[index]}
                  </span>
                  {language === "my" ? (
                    <span className="mt-1 block font-cinzel text-xs leading-relaxed tracking-[0.16em]">({UNIT_GLOSS[index]})</span>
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

      <section id="rsvp" className="px-6 pb-20">
        <Unfold>
        {isSubmitted || isDuplicate || deadlineClosed ? null : (
          <p className="mb-4 flex justify-center">
            <span
              className={`inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-[#C5A059] bg-[#F5EAD2]/80 px-4 py-1.5 text-center text-xs font-medium leading-relaxed text-[#6E4D14] shadow-[0_2px_10px_rgba(197,160,89,0.18)] sm:text-[13px] ${script}`}
            >
              <span className="shrink-0 text-[#C5A059]" aria-hidden>
                ✦
              </span>
              <span className="min-w-0">{text.rsvpDeadline}</span>
              <span className="shrink-0 text-[#C5A059]" aria-hidden>
                ✦
              </span>
            </span>
          </p>
        )}
        <h2 className={`text-center text-xl leading-relaxed text-[#2f281f] sm:text-2xl ${script}`}>{text.rsvpTitle}</h2>
        {isSubmitted ? (
          <p className={noticeCardClass}>{THANK_YOU_MESSAGE[language]}</p>
        ) : isDuplicate ? (
          <p className={noticeCardClass}>{DUPLICATE_MESSAGE[language]}</p>
        ) : showClosedNotice ? (
          <p className={noticeCardClass}>{DEADLINE_CLOSED_MESSAGE[language]}</p>
        ) : (
          <form className="letter mt-8 space-y-3" onSubmit={onReply}>
            <p className={`pb-2 text-center text-[15px] leading-loose text-[#6d5c4a] ${script}`}>{text.rsvpLead}</p>
            <label className="block">
              <span className={labelClass}>{text.fullName}</span>
              <input className={inputClass} name="name" required autoComplete="name" />
            </label>
            <label className="block">
              <span className={labelClass}>{text.phone}</span>
              <input className={inputClass} name="phone" required placeholder={text.phoneHint} autoComplete="tel" />
            </label>
            <label className="block">
              <span className={labelClass}>{text.email}</span>
              <input
                className={inputClass}
                type="email"
                name="email"
                inputMode="email"
                autoComplete="email"
                placeholder={text.emailHint}
              />
            </label>
            <fieldset className="grid grid-cols-2 gap-2">
              <legend className="sr-only">Side</legend>
              <label className={choiceClass}>
                <input className="h-3 w-3 shrink-0" type="radio" name="side" value="groom" required />
                {text.groom}
              </label>
              <label className={choiceClass}>
                <input className="h-3 w-3 shrink-0" type="radio" name="side" value="bride" />
                {text.bride}
              </label>
            </fieldset>
            <fieldset className="grid gap-2">
              <legend className="sr-only">Attendance</legend>
              <label className={choiceClass}>
                <input className="h-3 w-3 shrink-0" type="radio" name="attendance" value="accept" required />
                {text.accept}
              </label>
              <label className={choiceClass}>
                <input className="h-3 w-3 shrink-0" type="radio" name="attendance" value="decline" />
                {text.decline}
              </label>
            </fieldset>
            <label className="block">
              <span className={labelClass}>{text.accompanying}</span>
              <textarea
                className={`${inputClass} min-h-16 resize-y`}
                name="accompanying"
                placeholder={text.accompanyingHint}
                value={company}
                onChange={(event) => setCompany(event.target.value)}
              />
            </label>
            <fieldset>
              <legend className={labelClass}>{text.children}</legend>
              <div className="grid grid-cols-2 gap-2">
                <label className={choiceClass}>
                  <input
                    className="h-3 w-3 shrink-0"
                    type="radio"
                    name="hasChildren"
                    value="no"
                    checked={!hasChildren}
                    onChange={() => {
                      setHasChildren(false);
                      setChildDetails("");
                    }}
                  />
                  {text.childrenNo}
                </label>
                <label className={choiceClass}>
                  <input
                    className="h-3 w-3 shrink-0"
                    type="radio"
                    name="hasChildren"
                    value="yes"
                    checked={hasChildren}
                    onChange={() => setHasChildren(true)}
                  />
                  {text.childrenYes}
                </label>
              </div>
            </fieldset>
            <AnimatePresence initial={false}>
              {hasChildren ? (
                <motion.div
                  key="child-details"
                  className="overflow-hidden"
                  initial={reduce ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: reduce ? 0 : 0.35, ease: unfoldEase }}
                >
                  <label className="block">
                    <span className={labelClass}>{text.childDetails}</span>
                    <input
                      className={inputClass}
                      name="childDetails"
                      required
                      placeholder={text.childDetailsHint}
                      value={childDetails}
                      autoComplete="off"
                      onChange={(event) => setChildDetails(event.target.value)}
                    />
                  </label>
                </motion.div>
              ) : null}
            </AnimatePresence>
            <label className="block">
              <span className={labelClass}>{text.guestCount}</span>
              <input className={`${inputClass} tabular-nums`} name="guests" readOnly value={guestTotal} aria-live="polite" />
            </label>
            <label className="block">
              <span className={labelClass}>{text.diet}</span>
              <input className={inputClass} name="diet" placeholder={text.dietHint} />
            </label>
            <label className="block">
              <span className={labelClass}>{text.wishes}</span>
              <textarea className={`${inputClass} min-h-28 resize-y`} name="wishes" />
            </label>
            <motion.button
              type="submit"
              disabled={sending}
              whileHover={sending ? undefined : { scale: 1.03 }}
              whileTap={sending ? undefined : { scale: 0.97 }}
              className={`gold-button gold-shimmer w-full disabled:opacity-60 ${language === "my" ? "is-my" : language === "ja" ? "is-ja" : ""}`}
            >
              {text.send}
            </motion.button>
          </form>
        )}
        <p className={`mt-6 whitespace-pre-line text-center text-[12px] leading-relaxed text-[#7A6236] ${script}`}>
          {text.arrivalNote}
        </p>
        <p className="mt-14 text-center font-cinzel text-xs tracking-[0.14em] text-[#c5a059]">
          Designed by Yuika-jp-digital invitation
        </p>
        </Unfold>
      </section>
    </article>
  );
}
