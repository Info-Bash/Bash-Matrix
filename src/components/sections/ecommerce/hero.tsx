import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ctaLinks } from "@/config/links";
import { StorefrontMockup } from "./storefront-mockup";

// Real client work lives on the Web Development page until a portfolio page exists
const WORK_HREF = "/services/web-development#work-title";

export function EcommerceHero() {
  return (
    <section aria-labelledby="ecommerce-title" className="webdev-hero flex flex-1 items-center overflow-hidden px-4 pt-32 pb-20 sm:px-8 lg:min-h-[46rem]">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <div className="hero-enter min-w-0">
          <p className="text-accent flex items-center gap-3 text-xs font-semibold tracking-[0.24em]">
            <span aria-hidden className="bg-accent h-px w-10" /> E-COMMERCE SOLUTIONS
          </p>
          <h1 id="ecommerce-title" className="mt-5 text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl xl:text-6xl">
            Turn Your Products Into an <span className="text-accent">Online Shopping Experience.</span>
          </h1>
          <p className="text-muted mt-6 max-w-lg text-base sm:text-lg">
            Build a powerful online store designed to showcase your products, simplify transactions and help your business sell online.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link href={ctaLinks.startProject} className="group bg-accent text-on-accent shadow-glow flex items-center justify-center gap-3 rounded-full px-8 py-4 font-semibold transition duration-300 motion-safe:hover:-translate-y-0.5">
              Start Your Project <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href={WORK_HREF} className="btn-glow flex items-center justify-center gap-3 rounded-full px-8 py-4 font-semibold">
              Explore Our Work <ArrowRight aria-hidden className="text-accent size-5" />
            </Link>
          </div>
        </div>
        <div className="art-enter mx-auto w-full max-w-2xl min-w-0 px-2">
          <StorefrontMockup />
        </div>
      </div>
    </section>
  );
}
