
import dynamic from "next/dynamic";

import GlobalSceneLoader from "@/components/three/GlobalSceneLoader";
import Hero from "@/components/sections/Hero/Hero";
import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/layout/CustomCursor";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader/Preloader";

const ArchitectureSection = dynamic(
  () =>
    import("@/components/sections/ArchitectureSection/ArchitectureSection")
);

const ProjectsSection = dynamic(
  () =>
    import("@/components/sections/ProjectsSection/ProjectsSection")
);

const AboutSection = dynamic(
  () =>
    import("@/components/sections/AboutSection/AboutSection")
);

const RecommendationSection = dynamic(
  () =>
    import("@/components/sections/RecommendationSection/RecommendationSection")
);

const ContactSection = dynamic(
  () =>
    import("@/components/sections/ContactSection/ContactSection")
);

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
