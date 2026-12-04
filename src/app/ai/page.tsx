import type { Metadata } from "next";
import { AIWorkbench } from "@/components/AIWorkbench";
import { PageHero } from "@/components/motion/PageHero";

export const metadata: Metadata = {
  title: "AI Work | Shahid Khan Swati",
  description:
    "AI capabilities including conversational UX, RAG pipelines, automation workflows, and safe integrations.",
};

export default function AIPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Work"
        title="Intelligent features that ship."
        description="Practical AI patterns — chat UX, retrieval, and automation that stay grounded, useful, and production-ready."
      />
      <AIWorkbench showHeading={false} />
    </>
  );
}
