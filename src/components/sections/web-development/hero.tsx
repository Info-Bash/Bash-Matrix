import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ctaLinks } from "@/config/links";
import { WebsiteMockup } from "./website-mockup";

export function WebDevelopmentHero() {
  return (
    <section aria-labelledby="webdev-title" className="webdev-hero flex flex-1 items-center overflow-hidden px-4 pt-32 pb-16 sm:px-8 lg:min-h-[46rem]">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
        <div className="hero-enter">
          <p className="text-accent flex items-center gap-3 text-xs font-semibold tracking-[0.24em]">
            <span aria-hidden className="bg-accent h-px w-10" /> WEB DEVELOPMENT
          </p>
          <h1 id="webdev-title" className="mt-5 text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl xl:text-6xl">
            We Build Websites That <span className="text-accent">Move Your Business Forward.</span>
          </h1>
          <p className="text-muted mt-6 max-w-lg text-base sm:text-lg">
            From professional business websites to custom web experiences, we create digital solutions designed around your goals.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link href={ctaLinks.startProject} className="group bg-accent text-on-accent shadow-glow flex items-center justify-center gap-3 rounded-full px-8 py-4 font-semibold transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgb(2_240_163/0.55)] active:translate-y-0">
              Start Your Project <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href={ctaLinks.portfolio} className="btn-glow flex items-center justify-center gap-3 rounded-full px-8 py-4 font-semibold">
              Explore Our Work <ArrowRight aria-hidden className="text-accent size-5" />
            </Link>
          </div>
        </div>
        <div className="art-enter mx-auto w-full max-w-2xl">
          <WebsiteMockup />
        </div>
      </div>
    </section>
  );
}
