import { siNestjs, siNextdotjs, siReact, siTailwindcss, siTypescript, siVercel } from "simple-icons";
import { technologies } from "@/content/home";

const icons = [siNextdotjs, siReact, siTypescript, siNestjs, siTailwindcss, siVercel];

function Row({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className={`marquee-row ${copy ? "marquee-copy" : ""}`}>
      {technologies.map((name) => {
        const icon = icons.find((i) => i.title === name);
        return (
          <li key={name} className="hover:text-foreground group flex items-center gap-3 text-base font-medium tracking-wide whitespace-nowrap transition hover:-translate-y-0.5">
            {icon && (
              <svg viewBox="0 0 24 24" aria-hidden className="group-hover:text-accent size-7 fill-current transition-colors">
                <path d={icon.path} />
              </svg>
            )}
            {name}
          </li>
        );
      })}
    </ul>
  );
}

export function TechStrip() {
  return (
    <section aria-labelledby="tech-title" className="glass border-x-0">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-6 sm:px-8 lg:flex-row lg:gap-8">
        <div className="lg:border-line flex shrink-0 items-center gap-4 lg:w-52 lg:flex-col lg:items-start lg:gap-1 lg:border-r">
          <h2 id="tech-title" className="text-xs font-semibold tracking-[0.18em] uppercase">Technologies we work with</h2>
          <label className="marquee-pause text-muted cursor-pointer text-xs underline motion-reduce:hidden">
            <input type="checkbox" className="sr-only" /> Pause / play
          </label>
        </div>
        <div className="marquee text-muted w-full min-w-0 flex-1">
          <div className="marquee-track">
            <Row />
            <Row copy />
          </div>
        </div>
      </div>
    </section>
  );
}
