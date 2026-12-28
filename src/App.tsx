import { useCallback, useState } from "react";
import type { DateRange } from "react-day-picker";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import AmenitiesSection from "@/components/AmenitiesSection";
import ReviewsSection from "@/components/ReviewsSection";
import AvailabilitySection from "@/components/AvailabilitySection";
import LocationSection from "@/components/LocationSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";

const App = () => {
  const [stay, setStay] = useState<DateRange | undefined>();

  const continueToInquiry = useCallback(() => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => document.getElementById("name")?.focus({ preventScroll: true }), 500);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-sm bg-card px-4 py-3 text-sm shadow-lg focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <GallerySection />
        <AmenitiesSection />
        <ReviewsSection />
        <AvailabilitySection stay={stay} onStayChange={setStay} onContinue={continueToInquiry} />
        <LocationSection />
        <ContactSection stay={stay} onStayChange={setStay} />
      </main>
      <FooterSection />
    </>
  );
};

export default App;
