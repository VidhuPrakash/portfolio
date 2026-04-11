import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Education from "../components/Education";
import Certificates from "../components/Certificates";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import ThemeToggle from "../components/ThemeToggle";
import RetroBackground from "../components/RetroBackground";

export default function Home() {
  return (
    <main
      style={{ background: "var(--page-bg)" }}
      className="min-h-screen bg-vintage text-vintage overflow-x-hidden relative"
    >
      <RetroBackground />
      <div className="relative" style={{ zIndex: 2 }}>
        <ThemeToggle />
        <Hero />
        <About />
        <Experience />
        <Education />
        <Certificates />
        <Projects />
        <Skills />
        <Contact />
      </div>
    </main>
  );
}
