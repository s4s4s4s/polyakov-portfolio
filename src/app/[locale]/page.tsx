import { notFound } from "next/navigation";

import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TechStripSection } from "@/components/sections/tech-strip-section";
import { PortfolioPreviewSection } from "@/components/sections/portfolio-preview-section";
import { AboutSection } from "@/components/sections/about-section";
import { CtaSection } from "@/components/sections/cta-section";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);

  return (
    <>
      <HeroSection dictionary={dictionary} locale={locale} />
      <ServicesSection dictionary={dictionary} />
      <TechStripSection dictionary={dictionary} />
      <PortfolioPreviewSection dictionary={dictionary} locale={locale} />
      <AboutSection dictionary={dictionary} />
      <CtaSection dictionary={dictionary} locale={locale} />
    </>
  );
}
