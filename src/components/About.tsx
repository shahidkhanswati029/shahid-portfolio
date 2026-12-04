"use client";

import { motion } from "framer-motion";
import { about, education } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CountUp } from "@/components/motion/CountUp";

export function About({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section className="section-pad relative py-12 sm:py-16">
      <div className="container-shell">
        {showHeading ? (
          <Reveal>
            <SectionHeading
              eyebrow="About"
              title="Engineer who ships clear systems and intelligent experiences."
              description={about.intro}
            />
          </Reveal>
        ) : (
          <Reveal>
            <p className="mb-10 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {about.intro}
            </p>
          </Reveal>
        )}

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal delay={0.08} x={-24}>
            <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {about.focus}
            </p>
            <motion.div
              className="mt-8 border-t border-line pt-6"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Education
              </p>
              <p className="mt-2 font-display text-xl text-ink">{education.degree}</p>
              <p className="text-ink-muted">{education.school}</p>
            </motion.div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {about.highlights.map((item, index) => (
              <Reveal key={item.label} delay={0.1 + index * 0.08} x={24}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.03, rotate: index % 2 === 0 ? -1 : 1 }}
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
