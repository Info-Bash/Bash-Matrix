import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { featuredProjects } from "@/content/web-development";

export function FeaturedProjects() {
  return (
    <section aria-labelledby="work-title" className="chapter-work border-line overflow-x-clip border-t px-4 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">SELECTED WORK</p>
          <h2 id="work-title" data-reveal="up" className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Websites We&apos;ve <span className="text-accent">Brought to Life.</span>
          </h2>
          <p data-reveal="up" className="text-muted mt-5 text-base sm:text-lg">
            From specialised product businesses to professional service companies, explore how we turn different business requirements into functional and engaging digital experiences.
          </p>
        </header>

        <div className="mt-14 space-y-20 lg:space-y-24">
          {featuredProjects.map((project, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={project.url} className={`grid items-center gap-8 lg:gap-14 ${flip ? "lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-[7fr_5fr]"}`}>
                <div data-reveal="up" className={`relative min-w-0 ${flip ? "lg:order-2" : ""}`}>
                  {/* plate in the client site's own colour, behind the frame */}
                  <div aria-hidden className={`absolute inset-0 translate-y-3 rounded-2xl opacity-25 ${flip ? "translate-x-3" : "-translate-x-3"}`} style={{ backgroundColor: project.tint }} />
                  {/* the same destination as the text link below, so it is skipped by keyboard and screen readers */}
                  <a href={project.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden
                    className="group border-line bg-surface shadow-glow relative block overflow-hidden rounded-2xl border">
                    <span className="border-line flex items-center gap-1.5 border-b px-4 py-3">
                      {[0, 1, 2].map((dot) => <span key={dot} className="bg-line size-2.5 rounded-full" />)}
                      <span className="text-muted ml-3 truncate font-mono text-xs">{new URL(project.url).host}</span>
                    </span>
                    <span className="block overflow-hidden">
                      <Image src={project.image} alt={project.alt} width={1537} height={921} sizes="(min-width: 1024px) 720px, 100vw"
                        className="h-auto w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.025]" />
                    </span>
                  </a>
                </div>

                <div data-reveal="up" className="min-w-0">
                  <p className="text-accent text-sm font-semibold">{project.category}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{project.name}</h3>
                  <p className="text-muted mt-4 leading-relaxed">{project.description}</p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-3">
                        <Check aria-hidden className="text-accent mt-0.5 size-4 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {project.platform && <p className="text-muted mt-5 text-sm">Built with {project.platform}</p>}
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-glow mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold">
                    Visit Live Website
                    <span className="sr-only">: {project.name} (opens in a new tab)</span>
                    <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div data-reveal="up" className="border-line mt-20 flex flex-col items-center gap-4 border-t pt-10 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-lg font-semibold">Want to see more of what we do?</p>
          {/* the site's existing Portfolio navigation target */}
          <Link href="/#portfolio" className="group text-accent flex items-center gap-2 py-3 font-semibold">
            Explore All Projects
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
