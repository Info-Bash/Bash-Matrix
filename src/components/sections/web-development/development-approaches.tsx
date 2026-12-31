import { Check } from "lucide-react";
import type { CSSProperties } from "react";
import { siNextdotjs, siReact, siWordpress } from "simple-icons";
import { developmentApproaches } from "@/content/web-development";
import { CustomVisual, WordPressVisual } from "./approach-visuals";

const identity = {
  wordpress: { Visual: WordPressVisual, icons: [siWordpress], reveal: "left", label: "A website content editor with a live preview of the page" },
  custom: { Visual: CustomVisual, icons: [siReact, siNextdotjs], reveal: "right", label: "A custom web interface alongside a snippet of its code" },
};
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function DevelopmentApproaches() {
  return (
    <section aria-labelledby="approach-title" className="approach-section overflow-hidden px-4 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">HOW WE BUILD</p>
          <h2 id="approach-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            The Right Technology for <span className="text-accent">Your Vision.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 text-base sm:text-lg">
            Every business has different needs. We combine proven platforms and modern development technologies to deliver websites that fit your goals.
          </p>
        </header>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {developmentApproaches.map(({ id, title, text, capabilities }, i) => {
            const { Visual, icons, reveal, label } = identity[id];
            return (
              <div key={id} data-reveal={reveal} style={delay(i * 140)} className="min-w-0">
                <article className="approach group border-line hover:border-accent hover:shadow-glow flex h-full flex-col overflow-hidden rounded-[2rem] border transition duration-500">
                  <div role="img" aria-label={label} className="stage @container grid place-items-center px-5 pt-10 pb-14 sm:px-10 lg:min-h-[28rem]">
                    <div aria-hidden className="w-full max-w-lg text-[clamp(8px,2.6cqw,13px)] leading-snug transition-transform duration-700 motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:scale-[1.02]">
                      <Visual />
                    </div>
                  </div>
                  <div className="border-line flex-1 border-t p-6 sm:p-10">
                    <div aria-hidden className="text-accent flex gap-3">
                      {icons.map((icon) => <svg key={icon.title} viewBox="0 0 24 24" className="size-7 fill-current"><path d={icon.path} /></svg>)}
                    </div>
                    <h3 className="mt-4 text-2xl font-bold sm:text-3xl">{title}</h3>
                    <p className="text-muted mt-3 text-sm leading-relaxed sm:text-base lg:min-h-20">{text}</p>
                    <ul className="mt-5 space-y-3 text-sm sm:text-base">
                      {capabilities.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="border-accent/60 text-accent mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border"><Check aria-hidden className="size-3" /></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
