"use client";

import { type FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Mail, Phone, Send } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { siteConfig } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Magnetic } from "@/components/motion/Magnetic";

export function Contact({ showHeading = true }: { showHeading?: boolean }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "someone"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  }

  const links = [
    {
      href: `mailto:${siteConfig.email}`,
      label: "Email",
      value: siteConfig.email,
      icon: <Mail size={18} />,
      tone: "bg-teal/10 text-teal",
    },
    {
      href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
      label: "Phone",
      value: siteConfig.phone,
      icon: <Phone size={18} />,
      tone: "bg-ember/10 text-ember",
    },
    {
      href: siteConfig.github,
      label: "GitHub",
      value: "github.com/shahidkhanswati029",
      icon: <GithubIcon width={18} height={18} />,
      tone: "bg-ink/5 text-ink",
      external: true,
    },
  ];

  return (
    <section className="section-pad relative py-12 sm:py-16">
      <div className="container-shell">
        {showHeading ? (
          <Reveal>
            <SectionHeading
              eyebrow="Contact"
              title="Let's build something sharp together."
              description="Open to full-time roles, freelance collaborations, and AI-enhanced product work."
            />
          </Reveal>
        ) : null}

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {links.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.07} x={-18}>
                <motion.a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  whileHover={{ x: 8, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4"
                >
                  <motion.span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${item.tone}`}
                    whileHover={{ rotate: -8, scale: 1.08 }}
                  >
                    {item.icon}
                  </motion.span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-ink-muted">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-ink sm:text-base">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} x={20}>
            <motion.form
              onSubmit={handleSubmit}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="rounded-3xl border border-line bg-surface p-6 backdrop-blur sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-ink-muted">
                  Name
                  <motion.input
                    required
                    name="name"
                    type="text"
                    placeholder="Your name"
                    whileFocus={{ scale: 1.01 }}
                    className="mt-2 w-full rounded-xl border border-line bg-paper px-3.5 py-3 text-ink outline-none transition focus:border-teal"
                  />
                </label>
                <label className="block text-sm text-ink-muted">
                  Email
                  <motion.input
                    required
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    whileFocus={{ scale: 1.01 }}
                    className="mt-2 w-full rounded-xl border border-line bg-paper px-3.5 py-3 text-ink outline-none transition focus:border-teal"
                  />
                </label>
              </div>
              <label className="mt-4 block text-sm text-ink-muted">
                Message
                <motion.textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Tell me about the role, product, or idea..."
                  whileFocus={{ scale: 1.01 }}
                  className="mt-2 w-full resize-y rounded-xl border border-line bg-paper px-3.5 py-3 text-ink outline-none transition focus:border-teal"
                />
              </label>

              <Magnetic>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-primary mt-5 px-5 py-3 text-sm"
                >
                  <span>Send message</span>
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                  >
                    <Send size={16} />
                  </motion.span>
                </motion.button>
              </Magnetic>

              <AnimatePresence>
                {sent ? (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 inline-flex items-center gap-2 text-sm text-teal"
                  >
                    <CheckCircle2 size={16} />
                    Opening your email client…
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </motion.form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
