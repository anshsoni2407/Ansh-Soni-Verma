import { useState } from "react";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import { useTheme } from "./hooks/useTheme";
import About from "./features/about/About";
import Contact from "./features/contact/Contact";
import Experience from "./features/experience/Experience";
import Hero from "./features/hero/Hero";
import Projects from "./features/projects/Projects";
import Skills from "./features/skills/Skills";
import { scrollToSection } from "./utils/scrollToSection";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDarkTheme, toggleTheme } = useTheme();

  function handleNavigation(sectionId) {
    setIsMenuOpen(false);
    scrollToSection(sectionId);
  }

  return (
    <main>
      <Header
        isDarkTheme={isDarkTheme}
        isMenuOpen={isMenuOpen}
        onNavigate={handleNavigation}
        onToggleMenu={() => setIsMenuOpen((isOpen) => !isOpen)}
        onToggleTheme={toggleTheme}
      />
      <Hero onNavigate={handleNavigation} />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
