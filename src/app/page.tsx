import { ScrollyCanvas } from "@/components/ScrollyCanvas";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Publications } from "@/components/Publications";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#111111]">
      <ScrollyCanvas />
      <div className="relative z-20 bg-[#111111]">
        <About />
        <Education />
        <Projects />
        <Publications />
        <Skills />
        <Certifications />
        <Contact />
      </div>
    </main>
  );
}
