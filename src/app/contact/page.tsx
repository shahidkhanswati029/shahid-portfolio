import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { PageHero } from "@/components/motion/PageHero";

export const metadata: Metadata = {
  title: "Contact | Shahid Khan Swati",
  description:
    "Get in touch with Shahid Khan Swati for full-time roles, freelance work, or AI product collaborations.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build something sharp."
        description="Open to full-time roles, freelance collaborations, and AI-enhanced product work."
      />
      <Contact showHeading={false} />
    </>
  );
}
