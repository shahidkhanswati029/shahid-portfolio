"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { navLinks, siteConfig } from "@/lib/data";

export function Footer() {
  return (
    <footer className="section-pad border-t border-line py-10">
      <div className="container-shell flex flex-col gap-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold text-ink">
              {siteConfig.brand}
              <motion.span
                className="inline-block text-teal"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              >
                .
              </motion.span>
            </p>
            <p className="mt-2 max-w-sm text-sm text-ink-muted">
              Full Stack & AI Engineer building production-ready products.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-ink-muted transition hover:text-teal"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <p className="text-sm text-ink-muted">
          © 2026 {siteConfig.name}. Built with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
