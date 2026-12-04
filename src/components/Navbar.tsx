"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/motion/Magnetic";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { easeOut } from "@/lib/motion";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: easeOut }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-paper/85 shadow-[0_10px_40px_rgba(11,31,28,0.08)] backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="section-pad">
        <div className="container-shell flex h-16 items-center justify-between md:h-18">
          <Magnetic strength={0.2}>
            <Link
              href="/"
              className="font-display text-lg font-semibold tracking-tight text-ink"
            >
              {siteConfig.brand}
              <motion.span
                className="inline-block text-teal"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              >
                .
              </motion.span>
            </Link>
          </Magnetic>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "group relative rounded-full px-2.5 py-2 text-sm transition-colors xl:px-3",
                    active ? "text-ink" : "text-ink-muted hover:text-ink",
                  )}
                >
                  {link.label}
                  <motion.span
                    className="absolute inset-x-2.5 -bottom-0.5 h-px bg-teal xl:inset-x-3"
                    initial={false}
                    animate={{ scaleX: active ? 1 : 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ transformOrigin: "left" }}
                  />
                </Link>
              );
            })}
            <ThemeToggle className="ml-2" />
            <Magnetic strength={0.25}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                <Link
                  href="/contact"
                  className="btn-primary ml-2 px-4 py-2 text-sm font-semibold"
                >
                  Let&apos;s talk
                </Link>
              </motion.div>
            </Magnetic>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <motion.button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink"
              onClick={() => setOpen((v) => !v)}
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -40, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 40, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                >
                  {open ? <X size={18} /> : <Menu size={18} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-line bg-paper/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="section-pad flex flex-col gap-1 py-4">
              {navLinks.map((link, index) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, ease: easeOut }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "block rounded-xl px-3 py-3 text-base",
                        active
                          ? "bg-fog text-ink"
                          : "text-ink-soft hover:bg-fog",
                      )}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
              <Link
                href="/contact"
                className="btn-primary mt-2 px-4 py-3 text-sm"
                onClick={() => setOpen(false)}
              >
                Let&apos;s talk
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
