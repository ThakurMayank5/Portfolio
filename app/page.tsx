import Hero from "@/components/Hero";
import Skills from "@/components/skills";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <div className="container">
      <main>
        <Hero />
        <Skills />
        <Projects />
      </main>
    </div>
  );
}
