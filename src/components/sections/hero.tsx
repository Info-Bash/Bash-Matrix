import { ArrowRight, ChartNoAxesCombined, Play, Users } from "lucide-react";
import Link from "next/link";
import { HeroArt } from "./hero-art";

const stats = [
  { icon: ChartNoAxesCombined, value: "Scalable", label: "Built for Growth" },
  { icon: Users, value: "100+", label: "Happy Clients" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-6 pb-16 sm:px-8 lg:grid-cols-2">
      <div>
        <p className="border-line bg-surface inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm">
          <span className="bg-accent shadow-glow size-2.5 rounded-full" /> Innovative Web Solutions
        </p>
        <h1 id="hero-title" className="mt-6 text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl xl:text-7xl">
          Transform Your Vision into <span className="text-accent block">Digital Reality</span>
        </h1>
        <p className="text-muted mt-6 max-w-lg text-lg">
          We design, develop and scale exceptional digital experiences for forward-thinking businesses.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link href="/#contact" className="bg-accent text-on-accent shadow-glow flex items-center gap-3 rounded-full px-8 py-4 font-semibold transition-transform hover:-translate-y-0.5">
            Get Started <ArrowRight aria-hidden className="size-5" />
          </Link>
          <Link href="/#portfolio" className="flex items-center gap-3 font-semibold">
            <span className="border-accent text-accent grid size-14 place-items-center rounded-full border">
              <Play aria-hidden className="size-5 fill-current" />
            </span>
            See Our Work
          </Link>
        </div>
      </div>

      <div className="relative lg:pl-24">
        <HeroArt />
        <ul className="mt-4 grid grid-cols-2 gap-4 lg:absolute lg:top-1/2 lg:left-0 lg:mt-0 lg:w-40 lg:-translate-y-1/2 lg:grid-cols-1">
          {stats.map(({ icon: Icon, value, label }) => (
            <li key={label} className="border-line bg-surface/80 shadow-glow rounded-2xl border p-4 backdrop-blur">
              <Icon aria-hidden className="text-accent size-8" />
              <p className="mt-3 text-2xl font-bold">{value}</p>
              <p className="text-muted text-sm">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
