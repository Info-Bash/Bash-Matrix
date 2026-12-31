import { Header } from "@/components/layout/header";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HeroBackdrop } from "@/components/sections/hero-backdrop";
import { Hero } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services/services-section";
import { TechStrip } from "@/components/sections/tech-strip";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata();

export default function Home() {
  return (
    <>
      <Header />
      <ScrollReveal />
      <div className="hero-backdrop overflow-hidden pt-22">
        <main id="main">
          <div className="relative">
            <HeroBackdrop />
            <Hero />
          </div>
          <TechStrip />
          <ServicesSection />
        </main>
      </div>
    </>
  );
}
