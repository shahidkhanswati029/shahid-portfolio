"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { easeOut } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  blur?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 36,
  x = 0,
  scale = 0.96,
  blur = true,
}: RevealProps) {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const canAnimate = ready && !reduce;

  return (
    <motion.div
      className={cn(className)}
      initial={
        canAnimate
          ? {
              opacity: 0,
              y,
              x,
              scale,
              filter: blur ? "blur(10px)" : "blur(0px)",
            }
          : false
      }
      whileInView={
        canAnimate
          ? {
              opacity: 1,
              y: 0,
              x: 0,
              scale: 1,
              filter: "blur(0px)",
            }
          : undefined
      }
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.8, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}
