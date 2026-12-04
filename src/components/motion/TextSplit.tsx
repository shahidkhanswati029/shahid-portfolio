"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { easeOut } from "@/lib/motion";

type TextSplitProps = {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p" | "span";
};

export function TextSplit({
  text,
  className,
  delay = 0,
  as: Tag = "span",
}: TextSplitProps) {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const chars = Array.from(text);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready || reduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      <span className="inline-flex flex-wrap" aria-hidden>
        {chars.map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            className="inline-block"
            initial={{ opacity: 0, y: "0.65em", rotateX: -70 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
              duration: 0.55,
              delay: delay + index * 0.045,
              ease: easeOut,
            }}
            style={{ transformOrigin: "50% 100%" }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </Tag>
  );
}
