import { useLenis } from "./hooks/useLenis";
import { useScrollSpy } from "./hooks/useScrollSpy";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import SkillsSection from "./sections/SkillsSection";
import ExperienceSection from "./sections/ExperienceSection";
import ProjectsSection from "./sections/ProjectsSection";
import CertificationsSection from "./sections/CertificationsSection";
import ContactSection from "./sections/ContactSection";

const SECTIONS = ["hero", "about", "skills", "experience", "projects", "certifications", "contact"];

function App() {
  useLenis();
  useScrollSpy(SECTIONS);

  return (
    <div className="bg-[#080808] min-h-screen text-white antialiased">
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
