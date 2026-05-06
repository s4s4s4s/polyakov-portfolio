import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TechStripSection } from "@/components/sections/tech-strip-section";
import { PortfolioPreviewSection } from "@/components/sections/portfolio-preview-section";
import { AboutSection } from "@/components/sections/about-section";
import { CtaSection } from "@/components/sections/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <TechStripSection />
      <PortfolioPreviewSection />
      <AboutSection />
      <CtaSection />
    </>
  );
}
