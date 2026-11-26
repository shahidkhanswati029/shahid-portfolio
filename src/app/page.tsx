import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { AIWorkbench } from "@/components/AIWorkbench";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { FloatingOrbs } from "@/components/motion/FloatingOrbs";
import { Marquee } from "@/components/motion/Marquee";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <FloatingOrbs />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <AIWorkbench />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
