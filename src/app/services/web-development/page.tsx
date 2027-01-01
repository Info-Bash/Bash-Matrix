import { Header } from "@/components/layout/header";
import { ScrollReveal } from "@/components/scroll-reveal";
import { CapabilitiesShowcase } from "@/components/sections/web-development/capabilities-showcase";
import { DevelopmentApproaches } from "@/components/sections/web-development/development-approaches";
import { DevelopmentProcess } from "@/components/sections/web-development/development-process";
import { Faq } from "@/components/sections/web-development/faq";
import { FeaturedProjects } from "@/components/sections/web-development/featured-projects";
import { FinalCta } from "@/components/sections/web-development/final-cta";
import { WebDevelopmentHero } from "@/components/sections/web-development/hero";
import { WhyBashMatrix } from "@/components/sections/web-development/why-bash-matrix";
import { WhatWeBuild } from "@/components/sections/web-development/what-we-build";
import { WhyWebsite } from "@/components/sections/web-development/why-website";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Web Development",
  description:
    "Professional business websites and custom web experiences by BASH MATRIX, designed around your goals.",
  path: "/services/web-development",
});

export default function WebDevelopmentPage() {
  return (
    <>
      <Header />
      <ScrollReveal />
      <main id="main" className="flex flex-1 flex-col">
        <WebDevelopmentHero />
        <WhyWebsite />
        <WhatWeBuild />
        <DevelopmentApproaches />
        <CapabilitiesShowcase />
        <DevelopmentProcess />
        <WhyBashMatrix />
        <Faq />
        <FeaturedProjects />
        <FinalCta />
      </main>
    </>
  );
}
