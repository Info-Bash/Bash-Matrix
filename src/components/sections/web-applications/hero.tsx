import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ctaLinks } from "@/config/links";
import { AppEcosystem } from "./app-ecosystem";
import { PointerParallax } from "./pointer-parallax";

// Same destination as the other service heroes: real client work
const WORK_HREF = "/services/web-development#work-title";

export function WebApplicationsHero() {
  return (
    <section aria-labelledby="webapp-title" className="webapp-hero flex flex-1 items-center overflow-hidden px-4 pt-32 pb-16 sm:px-8 lg:min-h-[46rem]">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
        <div className="hero-enter min-w-0">
          <p className="text-accent flex items-center gap-3 text-xs font-semibold tracking-[0.24em]">
            <span aria-hidden className="bg-accent h-px w-10" /> WEB APPLICATION DEVELOPMENT
          </p>
          <h1 id="webapp-title" className="mt-5 text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl lg:text-4xl xl:text-[3.4rem]">
            We Build Powerful <span className="text-accent">Web Applications</span> That Move Businesses Forward.
          </h1>
          <p className="text-muted mt-6 max-w-lg text-base sm:text-lg">
            From intelligent business platforms to custom web-based systems, we develop powerful applications that simplify operations, connect people and bring complex ideas to life.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 lg:flex-col xl:flex-row">
            <Link href={ctaLinks.startProject} className="group bg-accent text-on-accent shadow-glow flex items-center justify-center gap-3 rounded-full px-7 py-4 font-semibold transition duration-300 motion-safe:hover:-translate-y-0.5">
              Start Your Project <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href={WORK_HREF} className="btn-glow flex items-center justify-center gap-3 rounded-full px-7 py-4 font-semibold">
              Explore Our Work <ArrowRight aria-hidden className="text-accent size-5" />
            </Link>
          </div>
        </div>
        <PointerParallax>
          <AppEcosystem />
        </PointerParallax>
      </div>
    </section>
  );
}
