"use client";

import { motion, useReducedMotion } from "framer-motion";

const items = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "OpenAI",
  "LangChain",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "Tailwind",
  "RAG",
  "Express",
];

export function Marquee() {
  const reduce = useReducedMotion();
  const row = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-line bg-surface/60 py-4 backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />
      <motion.div
        className="flex w-max gap-10 whitespace-nowrap"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={
          reduce
            ? undefined
            : { duration: 28, repeat: Infinity, ease: "linear" }
        }
      >
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-ink-muted/80"
          >
            {item}
            <span className="ml-10 text-teal">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
