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
import { PROFILE, SITE_URL } from "@/data/portfolio";

// Tells search engines who this page is about. Only facts already shown on the page.
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/`,
  mainEntity: {
    "@type": "Person",
    name: PROFILE.name,
    url: `${SITE_URL}/`,
    description: PROFILE.heroSummary,
    jobTitle: PROFILE.role,
    worksFor: { "@type": "Organization", name: PROFILE.company },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Phnom Penh",
      addressCountry: "KH",
    },
    sameAs: [PROFILE.linkedinUrl],
    knowsAbout: ["Java", "Spring Boot", "Microservices", "REST APIs", "OAuth2", "PostgreSQL"],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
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
