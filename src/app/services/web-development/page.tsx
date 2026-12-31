import { Header } from "@/components/layout/header";
import { WebDevelopmentHero } from "@/components/sections/web-development/hero";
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
      <main id="main" className="flex flex-1 flex-col">
        <WebDevelopmentHero />
      </main>
    </>
  );
}
