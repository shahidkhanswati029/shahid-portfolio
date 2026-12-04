import type { Metadata } from "next";
import { Skills } from "@/components/Skills";
import { PageHero } from "@/components/motion/PageHero";

export const metadata: Metadata = {
  title: "Skills | Shahid Khan Swati",
  description:
    "Frontend, backend, AI, and tooling skills — React, Next.js, Node.js, OpenAI, and more.",
};

export default function SkillsPage() {
  return (
    <>
      <PageHero
        eyebrow="Skills"
        title="A stack for product and AI."
        description="Tools I use to design APIs, ship interfaces, harden systems, and add intelligent product features."
      />
      <Skills showHeading={false} />
    </>
  );
}
