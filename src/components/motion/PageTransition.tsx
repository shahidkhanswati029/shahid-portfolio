"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { easeOut } from "@/lib/motion";

export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={
        reduce
          ? false
          : { opacity: 0, y: 28, filter: "blur(12px)", scale: 0.985 }
      }
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
      transition={{ duration: 0.65, ease: easeOut }}
      className="flex-1"
    >
      {children}
    </motion.div>
  );
}
