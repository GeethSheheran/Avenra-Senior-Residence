import { HomeEntrance } from "./components/home-entrance";
import { HeroSection } from "./components/hero-section";
import { DiscoverSection } from "./components/discover-section";
import { ServicesSection } from "@/features/services/components/services-section";
import { FaqSection } from "@/features/faq/faq-section";
import { ContactSection } from "@/features/contact/contact-section";
import { GallerySection } from "@/features/gallery/gallery-section";

export default function HomeExperience() {
  return (
    <main id="main-content">
      <HomeEntrance><HeroSection /></HomeEntrance>
      <DiscoverSection />
      <ServicesSection />
      <GallerySection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
