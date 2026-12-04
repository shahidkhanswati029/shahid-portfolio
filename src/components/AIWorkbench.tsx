"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Sparkles, User } from "lucide-react";
import { aiCapabilities } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const demoScript = [
  {
    role: "user" as const,
    text: "Summarize how Shahid can help our product team add AI features.",
  },
  {
    role: "assistant" as const,
    text: "I can help you ship grounded AI features — streaming chat UX, RAG over your docs, and safe Node.js integrations that fit your existing stack.",
  },
  {
    role: "user" as const,
    text: "What would a first milestone look like?",
  },
  {
    role: "assistant" as const,
    text: "Week 1–2: define use cases, wire OpenAI/LangChain endpoints, and prototype a retrieval-backed assistant with clear validation and observability.",
  },
];

export function AIWorkbench({ showHeading = true }: { showHeading?: boolean }) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [typing, setTyping] = useState(false);
  const [doneMessages, setDoneMessages] = useState<typeof demoScript>([]);
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
  }, []);

  useEffect(() => {
    if (!active) return;
    if (messageIndex >= demoScript.length) return;

    const current = demoScript[messageIndex];
    const isAssistant = current.role === "assistant";
    setTyping(isAssistant);
    setTyped("");

    let i = 0;
    const startDelay = isAssistant ? 500 : 250;
    let intervalId = 0;
    const startId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        i += 1;
        setTyped(current.text.slice(0, i));
        if (i >= current.text.length) {
          window.clearInterval(intervalId);
          setTyping(false);
          setDoneMessages((prev) => [...prev, current]);
          setTyped("");
          window.setTimeout(() => setMessageIndex((v) => v + 1), 450);
        }
      }, isAssistant ? 18 : 14);
    }, startDelay);

    return () => {
      window.clearTimeout(startId);
      window.clearInterval(intervalId);
    };
  }, [messageIndex, active]);

  useEffect(() => {
    if (!active) return;
    if (messageIndex < demoScript.length) return;
    const loop = window.setTimeout(() => {
      setDoneMessages([]);
      setTyped("");
      setTyping(false);
      setMessageIndex(0);
    }, 3200);
    return () => window.clearTimeout(loop);
  }, [messageIndex, active]);

  const streaming = typed
    ? { role: demoScript[messageIndex]?.role, text: typed }
    : null;

  return (
    <section className="section-pad relative overflow-hidden py-12 sm:py-16">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-teal/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 7, repeat: Infinity }}
      />
      <div className="container-shell">
        {showHeading ? (
          <Reveal>
            <SectionHeading
              eyebrow="AI Work"
              title="Intelligent features designed for real products."
              description="I blend full-stack engineering with practical AI patterns — chat UX, retrieval, and automation that stay useful, grounded, and shippable."
            />
          </Reveal>
        ) : null}

        <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            {aiCapabilities.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07} x={-20}>
                <motion.div
                  whileHover={{ x: 8, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18 }}
                  className="rounded-2xl border border-line bg-surface p-5 backdrop-blur"
                >
                  <div className="flex items-center gap-2">
                    <motion.span
                      animate={{ rotate: [0, 15, -10, 0] }}
                      transition={{
                        duration: 3.2,
                        repeat: Infinity,
                        delay: index * 0.3,
                      }}
                    >
                      <Sparkles size={16} className="text-teal" />
                    </motion.span>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} x={24}>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="overflow-hidden rounded-[1.75rem] border border-line bg-chat-bg text-chat-fg shadow-[0_30px_80px_rgba(11,31,28,0.22)]"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2">
                  <motion.span
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-teal-bright/20 text-teal-bright"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Bot size={16} />
                  </motion.span>
                  <div>
                    <p className="text-sm font-medium">AI Copilot Preview</p>
                    <p className="text-xs text-white/55">
                      Streaming demo · grounded answers
                    </p>
                  </div>
                </div>
                <motion.span
                  className="rounded-full bg-teal-bright/15 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-teal-bright"
                  animate={{ opacity: [0.55, 1, 0.55] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                >
                  Live pattern
                </motion.span>
              </div>

              <div className="flex min-h-[360px] flex-col gap-3 p-5">
                <AnimatePresence initial={false}>
                  {doneMessages.map((message, index) => (
                    <ChatBubble
                      key={`${message.role}-${index}`}
                      role={message.role}
                      text={message.text}
                    />
                  ))}
                  {streaming ? (
                    <ChatBubble
                      key="streaming"
                      role={streaming.role}
                      text={streaming.text}
                      cursor
                    />
                  ) : null}
                </AnimatePresence>

                {typing && !typed ? (
                  <div className="flex items-center gap-2 text-sm text-white/55">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-teal-bright/20 text-teal-bright">
                      <Bot size={14} />
                    </span>
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60 [animation-delay:-0.2s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60 [animation-delay:-0.1s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60" />
                    </span>
                  </div>
                ) : null}
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ChatBubble({
  role,
  text,
  cursor = false,
}: {
  role: "user" | "assistant";
  text: string;
  cursor?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex gap-3 ${role === "user" ? "justify-end" : "justify-start"}`}
    >
      {role === "assistant" ? (
        <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-bright/20 text-teal-bright">
          <Bot size={14} />
        </span>
      ) : null}
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          role === "user"
            ? "bg-surface-strong text-ink"
            : "bg-white/10 text-chat-fg"
        }`}
      >
        {text}
        {cursor ? (
          <motion.span
            className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-teal-bright align-middle"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        ) : null}
      </div>
      {role === "user" ? (
        <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10">
          <User size={14} />
        </span>
      ) : null}
    </motion.div>
  );
}
