"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

const accentMap = {
  teal: "from-teal/20 via-transparent to-transparent",
  ember: "from-ember/20 via-transparent to-transparent",
  ink: "from-ink/15 via-transparent to-transparent",
} as const;

export function Projects({
  showHeading = true,
  limit,
}: {
  showHeading?: boolean;
  limit?: number;
}) {
  const list = typeof limit === "number" ? projects.slice(0, limit) : projects;

  return (
    <section className="section-pad relative py-12 sm:py-16">
      <div className="container-shell">
        {showHeading ? (
          <Reveal>
            <SectionHeading
              eyebrow="Projects"
              title="Selected work across legal-tech, finance, media, and AI."
              description="Real products and focused builds — secure backends, performant frontends, and intelligent feature patterns."
            />
          </Reveal>
        ) : null}

        <div className="grid gap-5 lg:grid-cols-2">
          {list.map((project, index) => (
            <Reveal
              key={project.title}
              delay={index * 0.07}
              className={project.featured ? "lg:col-span-2" : undefined}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  const ref = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const glowY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(420px circle at ${glowX}px ${glowY}px, rgba(18,165,148,0.16), transparent 45%)`;

  function onMove(event: MouseEvent<HTMLElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="project-panel group relative overflow-hidden rounded-3xl p-6 sm:p-8"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
      />
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-90",
          accentMap[project.accent as keyof typeof accentMap],
        )}
      />
      <div className="relative">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              {project.role}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
              {project.title}
            </h3>
          </div>
          <motion.a
            href={project.url}
            target={project.url.startsWith("http") ? "_blank" : undefined}
            rel={
              project.url.startsWith("http") ? "noopener noreferrer" : undefined
            }
            whileHover={{ scale: 1.12, rotate: 12 }}
            whileTap={{ scale: 0.94 }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink"
            aria-label={`Open ${project.title}`}
          >
            <ArrowUpRight size={18} />
          </motion.a>
        </div>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {project.description}
        </p>

        <ul className="mt-5 space-y-2 text-sm text-ink-soft">
          {project.points.map((point, index) => (
            <motion.li
              key={point}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * index }}
              className="flex gap-2"
            >
              <motion.span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.25,
                }}
              />
              <span>{point}</span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag, index) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.04 * index }}
              whileHover={{ y: -3 }}
              className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink-muted"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
