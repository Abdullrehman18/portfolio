import { useEffect } from "react";
import { Navbar } from "../components/Navbar";
import { StudioScene } from "@/components/StudioScene";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export const Home = () => {
  useEffect(() => {
    // The sections render after load, so the browser cannot resolve a shared #link itself.
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a href="#work" className="skip-link">
        Skip to my work
      </a>
      <StudioScene />
      <Navbar />
      <main className="relative">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};
