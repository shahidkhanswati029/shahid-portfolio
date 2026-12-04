import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/motion/Marquee";
import { HomeHighlights } from "@/components/HomeHighlights";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <HomeHighlights />
    </>
  );
}
