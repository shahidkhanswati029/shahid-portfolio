"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section className="section-pad relative py-12 sm:py-16">
      <div className="container-shell">
        {showHeading ? (
          <Reveal>
            <SectionHeading
              eyebrow="Experience"
              title="2+ years building products people actually use."
              description="From freelance client sites to production systems in Fintech, Education, and Legal-tech — focused on reliability, performance, and collaboration."
            />
          </Reveal>
        ) : null}

        <div className="relative space-y-8 pl-8 md:pl-0">
          <motion.div
            className="timeline-line"
            aria-hidden
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
          />

          {experiences.map((job, index) => {
            const isLeft = index % 2 === 0;
            return (
              <Reveal
                key={`${job.company}-${job.period}`}
                delay={index * 0.08}
                x={isLeft ? -30 : 30}
              >
                <article className="relative md:grid md:grid-cols-2 md:gap-10">
                  <motion.div
                    className="absolute -left-[1.55rem] top-2 h-3.5 w-3.5 rounded-full border-2 border-paper bg-teal md:left-1/2 md:-translate-x-1/2"
                    animate={{
                      boxShadow: [
                        "0 0 0 4px rgba(18,165,148,0.15)",
                        "0 0 0 10px rgba(18,165,148,0.05)",
                        "0 0 0 4px rgba(18,165,148,0.15)",
                      ],
                    }}
                    transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.2 }}
                  />

                  <div
                    className={`${
                      isLeft ? "md:pr-10 md:text-right" : "md:col-start-2 md:pl-10"
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                      {job.period}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-ink-muted">
                      {job.company} · {job.location}
                    </p>
                  </div>

                  <ul
                    className={`mt-4 space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base md:mt-0 ${
                      isLeft
                        ? "md:col-start-2 md:pl-10"
                        : "md:col-start-1 md:row-start-1 md:pr-10 md:text-right"
                    }`}
                  >
                    {job.highlights.map((point, pointIndex) => (
                      <motion.li
                        key={point}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + pointIndex * 0.06 }}
                      >
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
