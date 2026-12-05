"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AmbientDrift } from "@/components/gold-dust";
import { InvitationScroll } from "@/components/invitation-scroll";
import { KeyholeGate } from "@/components/keyhole-gate";
import { LanguageSwitch } from "@/components/language-switch";
import { copy, type Language } from "@/lib/copy";

type Phase = "locked" | "turning" | "open";

export function Experience() {
  const [phase, setPhase] = useState<Phase>("locked");
  const [language, setLanguage] = useState<Language>("my");
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mutedRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const text = copy[language];

  function music() {
    if (!audioRef.current) {
      const audio = new Audio("/music.mp3");
      audio.loop = true;
      audio.volume = 0.55;
      audio.preload = "auto";
      audioRef.current = audio;
    }
    return audioRef.current;
  }

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    const silence = () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
      mutedRef.current = false;
      setMuted(false);
      setPhase("locked");
      window.scrollTo(0, 0);
    };
    const onVisibility = () => {
      if (document.hidden) silence();
    };
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) window.location.reload();
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", silence);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", silence);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = phase === "open" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  useEffect(() => {
    document.documentElement.lang = language === "my" ? "my" : language === "ja" ? "ja" : "en";
  }, [language]);

  function unlock() {
    if (phase !== "locked") return;
    const audio = music();
    audio.muted = mutedRef.current;
    void audio.play().catch(() => {});
    setPhase("turning");
    timerRef.current = window.setTimeout(() => setPhase("open"), 18000);
  }

  function reveal() {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase("open");
  }

  function toggleMute() {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = next;
    if (!next && phase !== "locked") void audio.play().catch(() => {});
  }

  return (
    <div className="min-h-screen w-full bg-[#FAF6F0]">
      <div inert={phase !== "open"}>
        <InvitationScroll language={language} />
      </div>
      <AmbientDrift />
      <KeyholeGate phase={phase} language={language} onUnlock={unlock} onOpen={reveal} />
      {phase !== "locked" && (
        <div
          className={`pointer-events-none fixed inset-x-0 top-0 z-[70] ${
            phase === "open"
              ? "border-b border-[#C5A059]/30 bg-[#FAF6F0] shadow-[0_8px_24px_rgba(90,70,40,0.06)]"
              : ""
          }`}
        >
          <div className="flex items-center justify-between gap-3 px-4 pt-[max(0.85rem,env(safe-area-inset-top))] pb-3">
            <LanguageSwitch language={language} onChange={setLanguage} />
            <button
              type="button"
              className="mute-button pointer-events-auto"
              onClick={toggleMute}
              aria-pressed={muted}
              aria-label={muted ? text.unmute : text.mute}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
