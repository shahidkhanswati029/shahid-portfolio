"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { easeOut } from "@/lib/motion";

export function Skills({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section className="section-pad relative py-12 sm:py-16">
      <div className="container-shell">
        {showHeading ? (
          <Reveal>
            <SectionHeading
              eyebrow="Skills"
              title="A practical stack across frontend, backend, and AI."
              description="Tools I use to design APIs, ship interfaces, harden systems, and add intelligent product features."
            />
          </Reveal>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.07}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="h-full rounded-3xl border border-line bg-surface p-6 backdrop-blur sm:p-8"
              >
                <h3 className="font-display text-xl font-semibold text-ink">
                  {group.title}
                </h3>
                <motion.div
                  className="mt-5 flex flex-wrap gap-2.5"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={{
                    hidden: {},
                    show: {
                      transition: { staggerChildren: 0.045, delayChildren: 0.05 },
                    },
                  }}
                >
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={{
                        hidden: { opacity: 0, y: 14, scale: 0.9 },
                        show: {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: { duration: 0.4, ease: easeOut },
                        },
                      }}
                      whileHover={{
                        y: -4,
                        scale: 1.05,
                      }}
                      className="skill-chip cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
