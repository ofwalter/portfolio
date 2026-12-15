import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Summary } from "@/components/Summary";

export default function Home() {
  return (
    <main>
      <div className="shell flex flex-col gap-16 pt-12 sm:gap-20 sm:pt-[72px]">
        <Hero />
        <Summary />
        <Projects />
        <Experience />
        <Skills />
        <Education />
      </div>
      <Contact />
    </main>
  );
}
