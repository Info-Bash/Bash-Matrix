import { technologies } from "@/content/home";

export function TechStrip() {
  return (
    <section aria-labelledby="tech-title" className="border-line bg-surface/70 border-y">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-7 sm:px-8 lg:flex-row lg:gap-10">
        <h2 id="tech-title" className="lg:border-line text-sm font-semibold lg:w-44 lg:border-r lg:py-2">
          Technologies we work with
        </h2>
        <ul className="text-muted flex flex-1 flex-wrap justify-center gap-x-8 gap-y-3 text-xl font-semibold lg:justify-between">
          {technologies.map((name) => <li key={name}>{name}</li>)}
        </ul>
      </div>
    </section>
  );
}
