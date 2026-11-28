import GlobalSceneLoader from "@/components/three/GlobalSceneLoader";

import Hero from "@/components/sections/Hero/Hero";
import ArchitectureSection from "@/components/sections/ArchitectureSection/ArchitectureSection";
import ProjectsSection from "@/components/sections/ProjectsSection/ProjectsSection";
import AboutSection from "@/components/sections/AboutSection/AboutSection";
import RecommendationSection from "@/components/sections/RecommendationSection/RecommendationSection";
import ContactSection from "@/components/sections/ContactSection/ContactSection";

import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/layout/CustomCursor";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader/Preloader";

export default function Home() {
  return (
    <main>
      <Preloader />

      <GlobalSceneLoader />

      <Navbar />

      <CustomCursor />

      <Hero />

      <ArchitectureSection />

      <ProjectsSection />

      <AboutSection />

      <RecommendationSection />

      <ContactSection />

      <Footer />
    </main>
  );
}