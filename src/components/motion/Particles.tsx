"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

const COUNT = 18;

export function Particles() {
  const reduce = useReducedMotion();
  const dots = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        top: `${(i * 53) % 100}%`,
        size: 2 + (i % 4),
        duration: 6 + (i % 7),
        delay: (i % 5) * 0.4,
      })),
    [],
  );

  if (reduce) return null;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      {dots.map((dot) => (
        <motion.span
          key={dot.id}
          className="absolute rounded-full bg-teal/40"
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
          }}
          animate={{
            y: [0, -28, 0],
            opacity: [0.15, 0.7, 0.15],
            scale: [1, 1.6, 1],
          }}
          transition={{
            duration: dot.duration,
            delay: dot.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
