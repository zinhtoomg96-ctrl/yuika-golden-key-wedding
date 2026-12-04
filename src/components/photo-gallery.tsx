"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { copy, type Language } from "@/lib/copy";
import { COUPLE_PHOTOS } from "@/lib/photos";

function face(language: Language) {
  if (language === "my") return "font-padauk";
  if (language === "ja") return "font-mincho";
  return "font-cinzel";
}

export function PhotoGallery({ language }: { language: Language }) {
  const text = copy[language];
  const script = face(language);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const photo = COUPLE_PHOTOS[index];

  function step(direction: number) {
    setIndex((current) => (current + direction + COUPLE_PHOTOS.length) % COUPLE_PHOTOS.length);
  }

  useEffect(() => {
    if (reduce || lightbox || paused) return;
    const id = window.setInterval(() => step(1), 4000);
    return () => window.clearInterval(id);
  }, [reduce, lightbox, paused, index]);

  useEffect(() => {
    if (!lightbox) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(false);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  return (
    <section id="gallery" className="px-6 pb-16">
      <div className="pearl-garland" aria-hidden />
      <p className={`text-center text-[0.68rem] tracking-[0.34em] text-[#a88848] uppercase ${script}`}>
        {text.galleryEyebrow}
      </p>
      <h2 className={`mt-2 text-center text-4xl text-[#2f281f] ${language === "en" ? "font-display" : script}`}>
        {text.galleryTitle}
      </h2>
      <div
        className="gallery-frame mx-auto mt-8 aspect-[4/5] max-w-sm"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {COUPLE_PHOTOS.map((src, slide) => (
          <motion.div
            key={src}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: slide === index ? 1 : 0 }}
            transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ scale: reduce || slide !== index ? 1 : 1.06 }}
              transition={{ duration: reduce ? 0 : 4, ease: "linear" }}
            >
              <Image
                src={src}
                alt=""
                fill
                quality={90}
                className="object-cover object-top"
                sizes="(max-width: 448px) 90vw, 384px"
              />
            </motion.div>
          </motion.div>
        ))}
        <button
          type="button"
          className="absolute inset-0 z-10"
          aria-label={`${text.galleryOpen} ${index + 1} / ${COUPLE_PHOTOS.length}`}
          onClick={() => setLightbox(true)}
        />
        <button
          type="button"
          className="absolute top-1/2 left-3 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-[#e7c878] bg-[#faf6f0]/85 text-[#8c6a2f]"
          aria-label={text.galleryPrev}
          onClick={() => step(-1)}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="absolute top-1/2 right-3 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-[#e7c878] bg-[#faf6f0]/85 text-[#8c6a2f]"
          aria-label={text.galleryNext}
          onClick={() => step(1)}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {COUPLE_PHOTOS.map((src, thumb) => (
          <button
            key={src}
            type="button"
            className={`gallery-thumb ${thumb === index ? "is-active" : ""}`}
            aria-label={`${text.galleryOpen} ${thumb + 1}`}
            aria-pressed={thumb === index}
            onClick={() => {
              setIndex(thumb);
              setLightbox(true);
            }}
          >
            <Image src={src} alt="" fill quality={90} className="object-cover object-top" sizes="56px" />
          </button>
        ))}
      </div>
      {lightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2f281f]/50 p-5"
          role="dialog"
          aria-modal="true"
          aria-label={text.galleryTitle}
          onClick={() => setLightbox(false)}
        >
          <div
            className="gallery-frame relative aspect-[3/4] w-full"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              key={photo}
              src={photo}
              alt={text.couple}
              fill
              quality={90}
              className="object-cover object-top"
              sizes="(max-width: 448px) 92vw, 448px"
            />
            <button
              type="button"
              className="absolute top-3 right-3 z-20 grid h-9 w-9 place-items-center rounded-full border border-[#e7c878] bg-[#faf6f0]/90 text-[#8c6a2f]"
              aria-label={text.galleryClose}
              onClick={() => setLightbox(false)}
            >
              <X className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="absolute top-1/2 left-3 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-[#e7c878] bg-[#faf6f0]/85 text-[#8c6a2f]"
              aria-label={text.galleryPrev}
              onClick={() => step(-1)}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="absolute top-1/2 right-3 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-[#e7c878] bg-[#faf6f0]/85 text-[#8c6a2f]"
              aria-label={text.galleryNext}
              onClick={() => step(1)}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
