import type { Metadata } from "next";
import { About } from "@/components/About";
import { PageHero } from "@/components/motion/PageHero";

export const metadata: Metadata = {
  title: "About | Shahid Khan Swati",
  description:
    "Learn about Shahid Khan Swati — Full Stack & AI Engineer with 2+ years of experience.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Engineer who ships clear systems."
        description="I build reliable full-stack products and intelligent AI features for teams across Fintech, Education, E-commerce, and Legal-tech."
      />
      <About showHeading={false} />
    </>
  );
}
