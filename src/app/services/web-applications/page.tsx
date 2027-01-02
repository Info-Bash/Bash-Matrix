import { Header } from "@/components/layout/header";
import { WebApplicationsHero } from "@/components/sections/web-applications/hero";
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
      <main id="main" className="flex flex-1 flex-col">
        <WebApplicationsHero />
      </main>
    </>
  );
}
