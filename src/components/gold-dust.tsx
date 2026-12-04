"use client";

import { motion, useReducedMotion } from "framer-motion";

const MOTES = Array.from({ length: 16 }, (_, index) => ({
  left: (index * 61) % 100,
  start: -15 + ((index * 17) % 90),
  drift: (index % 2 === 0 ? 1 : -1) * (10 + (index % 5) * 7),
  delay: (index % 8) * 0.7,
  duration: 16 + (index % 6) * 2.4,
  size: 3 + (index % 3),
}));

const PETALS = Array.from({ length: 9 }, (_, index) => ({
  left: (index * 73 + 8) % 100,
  start: -20 + ((index * 23) % 95),
  drift: (index % 2 === 0 ? 1 : -1) * (18 + (index % 4) * 10),
  delay: index * 0.85,
  duration: 18 + (index % 5) * 2,
  rotate: index % 2 === 0 ? 140 : -160,
  size: 9 + (index % 3) * 3,
}));

export function AmbientDrift() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden>
      {MOTES.map((mote, index) => (
        <motion.span
          key={`mote-${index}`}
          className="absolute rounded-full bg-[#f8e7b4]"
          style={{
            left: `${mote.left}%`,
            width: mote.size,
            height: mote.size,
            boxShadow: "0 0 8px 2px rgba(246, 220, 150, 0.8)",
          }}
          initial={{ y: `${mote.start}vh`, x: 0, opacity: 0.35 }}
          animate={{
            y: [`${mote.start}vh`, `${mote.start + 115}vh`],
            x: [0, mote.drift, 0],
            opacity: [0.15, 0.9, 0.25, 0.75, 0.15],
          }}
          transition={{ duration: mote.duration, delay: mote.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
      {PETALS.map((petal, index) => (
        <motion.span
          key={`petal-${index}`}
          className="petal"
          style={{ left: `${petal.left}%`, width: petal.size, height: petal.size * 1.35 }}
          initial={{ y: `${petal.start}vh`, rotate: 0 }}
          animate={{
            y: [`${petal.start}vh`, `${petal.start + 120}vh`],
            x: [0, petal.drift, petal.drift / 2],
            rotate: [0, petal.rotate],
          }}
          transition={{ duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}

const LIGHTS = [
  [22, 16],
  [34, 12],
  [48, 9],
  [61, 13],
  [73, 18],
  [41, 22],
  [55, 20],
  [29, 24],
  [66, 26],
  [50, 28],
];

export function ChandelierDust() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10" aria-hidden>
      {LIGHTS.map(([left, top], index) => (
        <span
          key={`${left}-${top}`}
          className="dust"
          style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * 0.28}s` }}
        />
      ))}
    </div>
  );
}

const CONFETTI = Array.from({ length: 28 }, (_, index) => ({
  left: 4 + ((index * 37) % 92),
  delay: (index % 8) * 0.08,
  duration: 1.8 + (index % 5) * 0.18,
  color: ["#E5D1B8", "#C5A059", "#f6e7c1", "#9BB0C1", "#B5C0B7"][index % 5],
  rotate: (index * 47) % 180,
}));

export function GoldConfetti() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>
      {CONFETTI.map((piece, index) => (
        <span
          key={index}
          className="confetti"
          style={{
            left: `${piece.left}%`,
            background: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            transform: `rotate(${piece.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
}
