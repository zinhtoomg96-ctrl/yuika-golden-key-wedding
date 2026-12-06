"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { copy, type Language } from "@/lib/copy";
import { HERO_PORTRAIT } from "@/lib/photos";
import { MonogramCrest } from "@/components/stationery-frame";

type Phase = "locked" | "turning" | "open";

const emergeEase = [0.22, 1, 0.36, 1] as const;
/** Shift the ink up into the blank paper, clear of the gold border. */
const PAPER_LIFT = 88;
const feather =
  "mix-blend-multiply [mask-image:radial-gradient(ellipse_64%_68%_at_center,black_42%,transparent_72%)] [-webkit-mask-image:radial-gradient(ellipse_64%_68%_at_center,black_42%,transparent_72%)]";

const SPARKS = [
  { left: "16%", top: "22%", delay: 0 },
  { left: "78%", top: "18%", delay: 0.18 },
  { left: "10%", top: "48%", delay: 0.32 },
  { left: "86%", top: "46%", delay: 0.12 },
  { left: "28%", top: "70%", delay: 0.4 },
  { left: "72%", top: "68%", delay: 0.26 },
  { left: "48%", top: "14%", delay: 0.5 },
];

function face(language: Language) {
  if (language === "my") return "font-padauk";
  if (language === "ja") return "font-mincho";
  return "font-display";
}

export function KeyholeGate({
  phase,
  language,
  onUnlock,
  onOpen,
}: {
  phase: Phase;
  language: Language;
  onUnlock: () => void;
  onOpen: () => void;
}) {
  const text = copy[language];
  const script = face(language);
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const finished = useRef(false);
  const emerged = useRef(false);
  const emergeTimer = useRef<number | null>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const [shown, setShown] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [emerge, setEmerge] = useState(false);
  const [drop, setDrop] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.preload = "auto";
  }, []);

  useEffect(() => {
    if (phase !== "locked") return;
    if (emergeTimer.current) window.clearTimeout(emergeTimer.current);
    finished.current = false;
    emerged.current = false;
    setShown(false);
    setLeaving(false);
    setEmerge(false);
    setDrop(0);
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  }, [phase]);

  useEffect(() => {
    if (!emerge) return;
    const timer = window.setTimeout(() => {
      const overlayName = nameRef.current;
      const heroName = document.querySelector("article h1");
      if (!overlayName || !heroName) return;
      const delta = heroName.getBoundingClientRect().top - overlayName.getBoundingClientRect().top;
      if (Math.abs(delta) > 1) setDrop(delta);
    }, 860);
    return () => window.clearTimeout(timer);
  }, [emerge]);

  function tap() {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.playbackRate = 1.65;
      video.currentTime = 0;
      void video.play().catch(() => {});
    }
    onUnlock();
  }

  function finish() {
    if (finished.current) return;
    finished.current = true;
    setLeaving(true);
    window.setTimeout(onOpen, 680);
  }

  function beginEmerge() {
    if (emerged.current || reduce) return;
    emerged.current = true;
    setEmerge(true);
    emergeTimer.current = window.setTimeout(finish, 2300);
  }

  function onTime() {
    const video = videoRef.current;
    if (!video || !video.duration || emerged.current || reduce) return;
    if (video.duration - video.currentTime <= 0.8) beginEmerge();
  }

  function onEnded() {
    if (reduce || !emerged.current) {
      if (reduce) finish();
      else beginEmerge();
    }
  }

  if (phase === "open") return null;

  const locked = phase === "locked";
  const placeClass = `text-xs tracking-[0.22em] text-[#6E5019] uppercase ${language === "en" ? "font-cinzel" : script}`;

  return (
    <motion.div
      className={`fixed inset-0 z-40 bg-[#FAF6F0] ${locked ? "cursor-pointer" : ""}`}
      onClick={locked ? tap : undefined}
      initial={false}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: leaving ? 0.7 : 0, ease: "easeInOut" }}
      role="dialog"
      aria-label="Locked invitation"
    >
      <div className="relative h-full w-full">
        {emerge && (
          <motion.video
            src="/chandelier-video.mp4"
            autoPlay
            loop
            muted
            playsInline
            className={`pointer-events-none absolute inset-x-0 top-0 mx-auto h-auto w-full max-w-[540px] object-cover ${feather}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1.2, ease: emergeEase }}
          />
        )}

        <motion.div
          className={`absolute top-1/2 left-1/2 z-20 mx-auto aspect-[3/4] w-full max-w-[540px] ${feather}`}
          initial={false}
          animate={
            emerge
              ? { scale: 1 / 0.92, x: "-50%", y: "-50%", opacity: 0 }
              : { scale: 1, x: "-50%", y: "-50%", opacity: 1 }
          }
          transition={{
            scale: { delay: emerge ? 0.6 : 0, duration: emerge ? 0.9 : 0, ease: emergeEase },
            opacity: { delay: emerge ? 1.15 : 0, duration: emerge ? 0.75 : 0, ease: "easeInOut" },
            x: { duration: 0 },
            y: { duration: 0 },
          }}
          style={{ transformOrigin: "center center" }}
        >
          <Image
            src="/keyhole-cover.png"
            alt=""
            fill
            priority
            sizes="540px"
            className="object-cover"
          />
          <video
            ref={videoRef}
            src="/Key-Unlock-Merged.mp4"
            muted
            playsInline
            preload="auto"
            onPlaying={() => setShown(true)}
            onTimeUpdate={onTime}
            onEnded={onEnded}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${shown ? "opacity-100" : "opacity-0"}`}
          />
        </motion.div>
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-[9.5%] z-30 flex flex-col items-center px-4 text-center font-invite sm:top-[11.5%]"
          initial={false}
          animate={{ opacity: locked ? 1 : 0 }}
          transition={{ duration: locked ? 0 : 0.4, ease: "easeOut" }}
          aria-hidden={locked ? undefined : true}
        >
          <p className="font-cinzel text-[10px] tracking-[0.28em] text-[#9B855B] uppercase sm:text-[11px]">
            YOU ARE INVITED
          </p>
          <p className="mt-1 font-invite text-xs font-normal italic tracking-[0.08em] text-[#9A772F]/90 sm:text-[13px]">
            The wedding of
          </p>
          <p className="mt-0.5 text-3xl font-medium italic tracking-[0.04em] text-[#7D5A18] drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)] sm:text-[38px]">
            Ko <span className="text-[0.68em] font-normal text-[#9A772F]">&</span> Chit
          </p>
        </motion.div>
        {locked && (
          <button
            type="button"
            className="pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 bg-transparent font-cinzel text-[11px] tracking-[0.25em] text-[#9E7B32] uppercase"
            style={{ top: "calc(50% + min(16.2rem, 48vw))" }}
            aria-label="Tap Key to Unlock"
          >
            Tap Key to Unlock
          </button>
        )}

        {emerge && (
          <motion.div
            className="absolute top-1/2 left-1/2 z-30 w-[min(280px,70%)] text-center"
            initial={{ x: "-50%", y: `calc(-50% - ${PAPER_LIFT}px)` }}
            animate={{
              x: "-50%",
              y: drop ? `calc(-50% - ${PAPER_LIFT}px + ${drop}px)` : `calc(-50% - ${PAPER_LIFT}px)`,
            }}
            transition={{ delay: drop ? 0 : 0.86, duration: drop ? 0.85 : 0, ease: emergeEase }}
          >
            <div className="relative flex flex-col items-center">
              <motion.p
                className={`text-[0.68rem] tracking-[0.42em] text-[#6E5019] uppercase ${language === "en" ? "font-cinzel" : script}`}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: emergeEase }}
              >
                {text.kicker}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: emergeEase }}
              >
                <MonogramCrest nameRef={nameRef} />
              </motion.div>
              <motion.div
                className="absolute top-[calc(100%+1.5rem)] left-1/2 -translate-x-1/2"
                initial={{ opacity: 0, scale: 0.94, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ delay: 1.1, duration: 0.8, ease: emergeEase }}
              >
                <div className="portrait-locket">
                  <Image
                    src={HERO_PORTRAIT}
                    alt=""
                    fill
                    quality={90}
                    className="object-cover object-top"
                    sizes="184px"
                  />
                  <span className="foil-face" aria-hidden />
                </div>
              </motion.div>
              <motion.p
                className={`absolute top-[calc(100%+14.2rem)] left-1/2 w-max -translate-x-1/2 text-[15px] leading-loose text-[#3D2E1E] ${script}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.28, duration: 0.62, ease: emergeEase }}
              >
                {text.dateLine}
                <span className="mx-2 text-[#6E5019]">•</span>
                <span className={placeClass}>{text.placeLine}</span>
              </motion.p>
              {SPARKS.map((spark) => (
                <motion.span
                  key={`${spark.left}-${spark.top}`}
                  className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-[#f6e4b4]"
                  style={{
                    left: spark.left,
                    top: spark.top,
                    boxShadow: "0 0 8px 2px rgba(246, 220, 150, 0.9)",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.9, 0.35, 0.85], y: [0, -8, 0, -4] }}
                  transition={{ delay: 1.7 + spark.delay, duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  aria-hidden
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
