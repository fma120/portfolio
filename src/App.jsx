import { useState } from "react";
import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import SectionNav from "./components/SectionNav";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      {/* Fixed Navigation */}
      <SectionNav />

      {/* Sections */}
      <section id="hero" className="bg-white dark:bg-gray-900 transition-colors duration-500">
        <HeroSection darkMode={darkMode} setDarkMode={setDarkMode} />
      </section>

      <section id="projects" className="bg-gray-50 dark:bg-gray-800 transition-colors duration-500">
        <ProjectsSection />
      </section>

      <section id="contact" className="bg-yellow-50 dark:bg-gray-700 transition-colors duration-500">
        <ContactSection />
      </section>
    </div>
  );
}

export default App;
