"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TextSplit } from "@/components/motion/TextSplit";
import { easeOut } from "@/lib/motion";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  const reduce = useReducedMotion();

  return (
    <div className="relative overflow-hidden pb-10 pt-28 sm:pb-14 sm:pt-32">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-16 top-16 h-40 w-40 rounded-full bg-teal/20 blur-3xl"
        animate={
          reduce
            ? undefined
            : { x: [0, 24, 0], y: [0, -18, 0], scale: [1, 1.15, 1] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-10 top-24 h-48 w-48 rounded-full bg-ember/15 blur-3xl"
        animate={
          reduce
            ? undefined
            : { x: [0, -20, 0], y: [0, 16, 0], scale: [1.05, 0.95, 1.05] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="section-pad relative">
        <div className="container-shell max-w-3xl">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOut }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-teal"
          >
            {eyebrow}
          </motion.p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl">
            <TextSplit text={title} delay={0.05} />
          </h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, delay: 0.25, ease: easeOut }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {description}
          </motion.p>
          <motion.div
            className="mt-8 h-px w-24 origin-left bg-gradient-to-r from-teal to-ember"
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.35, ease: easeOut }}
          />
        </div>
      </div>
    </div>
  );
}
