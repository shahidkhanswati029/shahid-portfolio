"use client";

import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { FloatingOrbs } from "@/components/motion/FloatingOrbs";
import { Particles } from "@/components/motion/Particles";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <FloatingOrbs />
      <Particles />
      <Navbar />
      <main className="flex min-h-full flex-1 flex-col">{children}</main>
      <Footer />
    </>
  );
}
