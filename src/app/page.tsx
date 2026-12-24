import { CosmicBackground } from "@/components/background/CosmicBackground";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="relative min-h-svh w-full overflow-x-clip bg-[#020207]">
      {/* Full-viewport autonomous & cursor-reactive entropic cosmic particle system */}
      <CosmicBackground fixed />

      {/* Subtle top viewport scroll progress rail */}
      <ScrollProgress />

      {/* Refined dark cosmic navigation bar */}
      <Navbar />

      {/* Primary content landmark (no z-index isolation so section mix-blend-screen backdrops blend cleanly with CosmicBackground) */}
      <main id="main-content" className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>

      {/* Clean cosmic footer */}
      <Footer />
    </div>
  );
}
