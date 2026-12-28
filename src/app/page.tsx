import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { TechStrip } from "@/components/sections/tech-strip";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata();

export default function Home() {
  return (
    <>
      <div className="hero-backdrop overflow-hidden">
        <Header />
        <main id="main">
          <div aria-hidden className="particles" />
          <Hero />
          <TechStrip />
        </main>
      </div>
    </>
  );
}
