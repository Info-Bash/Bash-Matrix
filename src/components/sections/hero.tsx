import { ArrowRight, ChartNoAxesCombined, Users } from "lucide-react";
import Link from "next/link";
import { HeroArt } from "./hero-art";

const stats = [
  { icon: ChartNoAxesCombined, value: "Scalable", label: "Built for Growth" },
  { icon: Users, value: "100+", label: "Happy Clients" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto grid max-w-7xl items-center gap-2 px-4 pt-4 pb-7 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6 lg:pt-6 lg:pb-12">
      <div className="hero-enter">
        <p className="border-line bg-surface inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm">
          <span aria-hidden className="badge-dot bg-accent size-2.5 rounded-full" /> Innovative Web Solutions
        </p>
        <h1 id="hero-title" className="mt-6 text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-5xl xl:text-7xl">
          Transform Your Vision into <span className="text-accent block">Digital Reality</span>
        </h1>
        <p className="text-muted mt-6 max-w-lg text-lg">
          We design, develop and scale exceptional digital experiences for forward-thinking businesses.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 lg:mt-8">
          <Link href="/#contact" className="group bg-accent text-on-accent shadow-glow flex items-center gap-3 rounded-full px-8 py-4 font-semibold transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgb(2_240_163/0.6)]">
            Get Started <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/#services" className="group hover:text-accent flex items-center gap-2 py-3 font-semibold transition-colors">
            Explore Services <ArrowRight aria-hidden className="text-accent size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div className="art-enter relative mx-auto w-full max-w-xl lg:max-w-none lg:pl-24">
        <div className="-mx-2 sm:mx-0">
          <HeroArt />
        </div>
        <ul className="relative z-10 mt-6 grid grid-cols-2 gap-3 lg:absolute lg:top-1/2 lg:left-0 lg:mt-0 lg:w-40 lg:-translate-y-1/2 lg:grid-cols-1 lg:gap-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <li key={label} className="glass flex items-center gap-3 rounded-2xl p-3 transition-transform duration-300 hover:-translate-y-1 lg:block lg:p-4 lg:even:translate-x-8">
              <Icon aria-hidden className="text-accent size-7 shrink-0 lg:size-8" />
              <div className="lg:mt-3">
                <p className="text-lg leading-tight font-bold lg:text-2xl">{value}</p>
                <p className="text-muted text-xs lg:text-sm">{label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
