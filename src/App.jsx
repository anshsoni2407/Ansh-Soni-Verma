import { useRef } from "react";
import { THEME } from "./theme";
import TabBar from "./components/TabBar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";

export default function App() {
  const refs = {
    hero: useRef(null),
    skills: useRef(null),
    experience: useRef(null),
    projects: useRef(null),
    education: useRef(null),
    contact: useRef(null),
  };

  const scrollTo = (id) => {
    refs[id]?.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={{ backgroundColor: THEME.bg, minHeight: "100vh", color: THEME.text }} className="font-sans">
      <TabBar onNavigate={scrollTo} />
      <Hero ref={refs.hero} onContactClick={() => scrollTo("contact")} />
      <Skills ref={refs.skills} />
      <Experience ref={refs.experience} />
      <Projects ref={refs.projects} />
      <Education ref={refs.education} />
      <Contact ref={refs.contact} />
      <div className="text-center py-8 font-mono text-xs" style={{ color: THEME.textFaint }}>
        {"// built with React + Tailwind — Ansh Soni Verma, "}
        {new Date().getFullYear()}
      </div>
    </div>
  );
}
