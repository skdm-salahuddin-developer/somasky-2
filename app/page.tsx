import { SparklesBackground } from "@/src/components/SparklesBackground";
import { Navbar } from "@/src/components/Navbar";
import { HeroSection } from "@/src/components/HeroSection";
import { ConceptSection } from "@/src/components/ConceptSection";
import { SignatureExperiencesSection } from "@/src/components/SignatureExperiencesSection";
import { EventsOccasionsSection } from "@/src/components/EventsOccasionsSection";
import { HappyMomentsSection } from "@/src/components/HappyMomentsSection";
import { CulinarySection } from "@/src/components/CulinarySection";
import { ExperienceSection } from "@/src/components/ExperienceSection";
import { LocationsSection } from "@/src/components/LocationsSection";
import { TestimonialsSection } from "@/src/components/TestimonialsSection";
import { FaqSection } from "@/src/components/FaqSection";
import { CtaSection } from "@/src/components/CtaSection";
import { Footer } from "@/src/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0b131e] text-white">
      <SparklesBackground />
      <Navbar />
      <main>
        <HeroSection />
        <SignatureExperiencesSection />
        <ConceptSection />
        {/* <EventsOccasionsSection /> */}
        <CulinarySection />
        {/* <ExperienceSection /> */}
        <HappyMomentsSection />
        {/* <LocationsSection /> */}
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
