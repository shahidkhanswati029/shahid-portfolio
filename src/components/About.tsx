"use client";

import { motion } from "framer-motion";
import { about, education } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CountUp } from "@/components/motion/CountUp";

export function About() {
  return (
    <section id="about" className="section-pad relative py-20 sm:py-28">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="Engineer who ships clear systems and intelligent experiences."
            description={about.intro}
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal delay={0.08} x={-24}>
            <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {about.focus}
            </p>
            <div className="mt-8 border-t border-line pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Education
              </p>
              <p className="mt-2 font-display text-xl text-ink">{education.degree}</p>
              <p className="text-ink-muted">{education.school}</p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {about.highlights.map((item, index) => (
              <Reveal key={item.label} delay={0.1 + index * 0.08} x={24}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="rounded-2xl border border-line bg-surface p-5 backdrop-blur"
                >
                  <p className="font-display text-3xl font-semibold text-teal">
                    <CountUp value={item.value} />
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">{item.label}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
