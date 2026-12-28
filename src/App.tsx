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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:shadow-lg"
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
