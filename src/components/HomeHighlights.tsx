"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { about, projects, skillGroups } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { easeOut } from "@/lib/motion";

export function HomeHighlights() {
  const featured = projects.slice(0, 2);
  const skills = skillGroups.flatMap((g) => g.items).slice(0, 10);

  return (
    <div className="section-pad space-y-20 pb-24 pt-10 sm:space-y-28">
      <div className="container-shell">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">
                Snapshot
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
                A quick look at what I build.
              </h2>
            </div>
            <Magnetic>
              <Link href="/about" className="btn-secondary px-4 py-2 text-sm">
                About me <ArrowUpRight size={14} />
              </Link>
            </Magnetic>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {about.highlights.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -10, rotate: index === 1 ? 1.5 : -1.5 }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
                className="rounded-3xl border border-line bg-surface p-6 backdrop-blur"
              >
                <p className="font-display text-4xl font-semibold text-teal">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-ink-muted">{item.label}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="container-shell">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">
                Featured work
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
                Selected projects.
              </h2>
            </div>
            <Magnetic>
              <Link href="/projects" className="btn-secondary px-4 py-2 text-sm">
                All projects <ArrowUpRight size={14} />
              </Link>
            </Magnetic>
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-2">
          {featured.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.1}>
              <motion.a
                href={project.url}
                target={project.url.startsWith("http") ? "_blank" : undefined}
                rel={
                  project.url.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="block overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                      {project.role}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                      {project.title}
                    </h3>
                  </div>
                  <motion.span
                    animate={{ rotate: [0, 12, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity }}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line"
                  >
                    <ArrowUpRight size={16} />
                  </motion.span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {project.description}
                </p>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="container-shell">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">
            Stack pulse
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Tools in motion.
          </h2>
        </Reveal>
        <motion.div
          className="mt-8 flex flex-wrap gap-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.05 } },
          }}
        >
          {skills.map((skill) => (
            <motion.span
              key={skill}
              variants={{
                hidden: { opacity: 0, y: 16, scale: 0.9 },
                show: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.4, ease: easeOut },
                },
              }}
              whileHover={{ y: -5, scale: 1.06 }}
              className="skill-chip"
            >
              {skill}
            </motion.span>
          ))}
          <Magnetic>
            <Link href="/skills" className="btn-primary px-4 py-2 text-sm">
              Explore skills
            </Link>
          </Magnetic>
        </motion.div>
      </div>

      <Reveal>
        <div className="container-shell overflow-hidden rounded-[2rem] border border-line bg-ink px-6 py-10 text-paper sm:px-10">
          <motion.div
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 opacity-30"
          />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold">
                Have a product idea?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-white/70 sm:text-base">
                Let&apos;s ship full-stack features and AI workflows that feel polished
                and production-ready.
              </p>
            </div>
            <Magnetic>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-teal-bright px-5 py-3 text-sm font-semibold text-[#04201b]"
              >
                Start a conversation <ArrowUpRight size={16} />
              </Link>
            </Magnetic>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
