import type { Metadata } from "next";
import { Projects } from "@/components/Projects";
import { PageHero } from "@/components/motion/PageHero";

export const metadata: Metadata = {
  title: "Projects | Shahid Khan Swati",
  description:
    "Selected projects including ODRS, Islamic Savings Center, MohitDecodes, and AI Knowledge Copilot.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Work across product and AI."
        description="Real products and focused builds — secure backends, performant frontends, and intelligent feature patterns."
      />
      <Projects showHeading={false} />
    </>
  );
}
