import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import HandbookSection from "@/components/HandbookSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import PrintCV from "@/components/PrintCV";

export default function Home() {
  return (
    <>
      <div
        id="top"
        className="no-print relative min-h-screen bg-paper text-ink"
      >
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <HandbookSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
      <PrintCV />
    </>
  );
}
