"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

export function FloatingOrbs() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const y = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const negX = useTransform(x, (v) => -v);
  const negY = useTransform(y, (v) => -v);

  useEffect(() => {
    setReady(true);
    if (reduce) return;

    const onMove = (event: MouseEvent) => {
      mouseX.set((event.clientX / window.innerWidth - 0.5) * 40);
      mouseY.set((event.clientY / window.innerHeight - 0.5) * 40);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY, reduce]);

  if (!ready || reduce) return null;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <motion.div
        style={{ x, y }}
        className="absolute left-[8%] top-[18%] h-64 w-64 rounded-full bg-teal-bright/20 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        style={{ x: negX, y: negY }}
        className="absolute right-[10%] top-[30%] h-72 w-72 rounded-full bg-ember/15 blur-3xl"
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[12%] left-[35%] h-56 w-56 rounded-full bg-teal/15 blur-3xl"
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
