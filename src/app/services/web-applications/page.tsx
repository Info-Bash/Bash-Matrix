import { Header } from "@/components/layout/header";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ApplicationTypes } from "@/components/sections/web-applications/application-types";
import { WebApplicationsHero } from "@/components/sections/web-applications/hero";
import { WhyWebApplications } from "@/components/sections/web-applications/why-web-applications";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Web Applications",
  description:
    "Custom web application development by BASH MATRIX: business platforms and web-based systems that simplify operations and connect people.",
  path: "/services/web-applications",
});

export default function WebApplicationsPage() {
  return (
    <>
      <Header />
      <ScrollReveal />
      <main id="main" className="flex flex-1 flex-col">
        <WebApplicationsHero />
        <WhyWebApplications />
        <ApplicationTypes />
      </main>
    </>
  );
}
