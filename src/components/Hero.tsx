"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Magnetic } from "@/components/motion/Magnetic";
import { TextSplit } from "@/components/motion/TextSplit";
import { siteConfig } from "@/lib/data";
import { easeOut } from "@/lib/motion";

export function Hero() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [8, -8]), {
    stiffness: 120,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), {
    stiffness: 120,
    damping: 18,
  });

  useEffect(() => {
    setReady(true);
  }, []);

  const showMotion = ready && !reduce;

  function onMove(event: MouseEvent<HTMLElement>) {
    if (reduce || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width);
    mouseY.set((event.clientY - rect.top) / rect.height);
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={onMove}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-24"
    >
      <div className="absolute inset-0 -z-20">
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_35%,var(--hero-glow-a),transparent_52%),radial-gradient(ellipse_at_12%_85%,var(--hero-glow-b),transparent_48%),linear-gradient(180deg,var(--background)_0%,transparent_55%)]"
          animate={
            showMotion
              ? { backgroundPosition: ["0% 0%", "100% 50%", "0% 0%"] }
              : undefined
          }
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="mesh-grid absolute inset-0 opacity-60"
          animate={showMotion ? { backgroundPosition: ["0px 0px", "56px 56px"] } : undefined}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <motion.div
        className="glow-orb left-[-10%] top-[20%] h-72 w-72 bg-teal-bright/25"
        animate={
          showMotion
            ? { x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.12, 1] }
            : undefined
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="glow-orb right-[-6%] top-[28%] h-80 w-80 bg-ember/18"
        animate={
          showMotion
            ? { x: [0, -25, 0], y: [0, 25, 0], scale: [1.05, 0.92, 1.05] }
            : undefined
        }
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      <HeroVisual rotateX={rotateX} rotateY={rotateY} showMotion={showMotion} />

      <div className="section-pad relative z-10 w-full">
        <div className="container-shell">
          <div className="max-w-2xl lg:max-w-3xl">
            <motion.p
              initial={showMotion ? { opacity: 0, y: 16, scale: 0.96 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-ink-muted backdrop-blur"
            >
              <motion.span
                animate={showMotion ? { rotate: [0, 18, -10, 0] } : undefined}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles size={14} className="text-teal" />
              </motion.span>
              {siteConfig.years} years · Full Stack · AI
            </motion.p>

            <h1 className="font-display overflow-hidden text-[clamp(3.6rem,13vw,8.75rem)] font-semibold leading-[0.88] tracking-[-0.045em] text-ink [perspective:800px]">
              <TextSplit text={siteConfig.brand} delay={0.08} />
              <motion.span
                aria-hidden
                className="inline-block text-teal"
                initial={showMotion ? { opacity: 0, scale: 0 } : false}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.55, type: "spring", stiffness: 320, damping: 16 }}
              >
                .
              </motion.span>
            </h1>

            <motion.p
              initial={showMotion ? { opacity: 0, y: 24, filter: "blur(8px)" } : false}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.45, ease: easeOut }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl"
            >
              {siteConfig.title}. {siteConfig.tagline}
            </motion.p>

            <motion.div
              initial={showMotion ? { opacity: 0, y: 20 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.58, ease: easeOut }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary group px-5 py-3 text-sm"
                >
                  <span>View projects</span>
                  <motion.span
                    animate={showMotion ? { x: [0, 3, 0], y: [0, 3, 0] } : undefined}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ArrowDownRight size={16} />
                  </motion.span>
                </motion.a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-secondary px-5 py-3 text-sm"
                >
                  Hire me
                </motion.a>
              </Magnetic>
              <Magnetic strength={0.4}>
                <motion.a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.08, rotate: -6 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary h-11 w-11 px-0"
                  aria-label="GitHub"
                >
                  <GithubIcon width={18} height={18} />
                </motion.a>
              </Magnetic>
            </motion.div>

            <motion.div
              initial={showMotion ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="mt-14 hidden items-center gap-3 text-xs uppercase tracking-[0.2em] text-ink-muted sm:flex"
            >
              <motion.span
                className="h-10 w-px bg-teal/50"
                animate={{ scaleY: [1, 0.4, 1], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              Scroll to explore
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroVisual({
  rotateX,
  rotateY,
  showMotion,
}: {
  rotateX: ReturnType<typeof useSpring>;
  rotateY: ReturnType<typeof useSpring>;
  showMotion: boolean;
}) {
  const nodes = [
    { cx: 120, cy: 140, r: 5, fill: "#12A594", delay: 0 },
    { cx: 260, cy: 90, r: 4, fill: "#D4562D", delay: 0.2 },
    { cx: 420, cy: 150, r: 5, fill: "#0B1F1C", delay: 0.35 },
    { cx: 510, cy: 260, r: 4, fill: "#12A594", delay: 0.5 },
    { cx: 340, cy: 300, r: 6, fill: "#0F766E", delay: 0.15 },
    { cx: 180, cy: 320, r: 4, fill: "#D4562D", delay: 0.4 },
    { cx: 290, cy: 420, r: 5, fill: "#12A594", delay: 0.55 },
  ];

  return (
    <motion.div
      aria-hidden
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="pointer-events-none absolute -right-8 bottom-[8%] -z-10 h-56 w-56 opacity-50 sm:h-72 sm:w-72 sm:opacity-70 lg:inset-y-[12%] lg:right-[-8%] lg:bottom-auto lg:h-auto lg:w-[58%] lg:opacity-100 xl:right-[-2%] xl:w-[52%]"
    >
      <motion.div
        className="absolute inset-8 rounded-[2rem] border border-line bg-gradient-to-br from-surface via-teal/10 to-ember/10 shadow-[0_30px_80px_rgba(11,31,28,0.1)] backdrop-blur-[2px]"
        animate={
          showMotion
            ? { y: [0, -14, 0], boxShadow: [
                "0 30px 80px rgba(11,31,28,0.1)",
                "0 40px 90px rgba(18,165,148,0.18)",
                "0 30px 80px rgba(11,31,28,0.1)",
              ] }
            : undefined
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg
        className="absolute inset-0 h-full w-full opacity-90"
        viewBox="0 0 640 520"
        fill="none"
      >
        {nodes.map((node) => (
          <motion.circle
            key={`${node.cx}-${node.cy}`}
            cx={node.cx}
            cy={node.cy}
            r={node.r}
            fill={node.fill}
            initial={showMotion ? { scale: 0, opacity: 0 } : undefined}
            animate={
              showMotion
                ? { scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }
                : { scale: 1, opacity: 1 }
            }
            transition={{
              duration: 2.4,
              delay: node.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
        <path
          className="hero-path"
          d="M120 140 C180 80, 240 80, 260 90 S360 180, 420 150 S500 210, 510 260 S430 290, 340 300 S220 280, 180 320 S240 400, 290 420"
          stroke="#0F766E"
          strokeWidth="1.5"
          opacity="0.55"
        />
        <path
          className="hero-path"
          d="M260 90 C300 160, 360 200, 420 150 M180 320 C250 340, 300 360, 340 300"
          stroke="#D4562D"
          strokeWidth="1.2"
          opacity="0.45"
        />
        <motion.g
          animate={showMotion ? { y: [0, -6, 0] } : undefined}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="360"
            y="330"
            width="180"
            height="110"
            rx="18"
            fill="var(--surface-strong)"
            stroke="var(--line)"
          />
          <text
            x="380"
            y="368"
            fill="var(--ink-muted)"
            fontSize="14"
            fontFamily="ui-monospace, monospace"
          >
            ai.stream()
          </text>
          <text
            x="380"
            y="396"
            fill="var(--teal)"
            fontSize="14"
            fontFamily="ui-monospace, monospace"
          >
            build → ship → learn
          </text>
        </motion.g>
      </svg>
    </motion.div>
  );
}
