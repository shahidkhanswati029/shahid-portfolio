import type { Metadata } from "next";
import { Experience } from "@/components/Experience";
import { PageHero } from "@/components/motion/PageHero";

export const metadata: Metadata = {
  title: "Experience | Shahid Khan Swati",
  description:
    "Career experience of Shahid Khan Swati across Petalnex, NLC, and freelance work.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Experience"
        title="2+ years shipping real products."
        description="From freelance client sites to production systems — focused on reliability, performance, and collaboration."
      />
      <Experience showHeading={false} />
    </>
  );
}
