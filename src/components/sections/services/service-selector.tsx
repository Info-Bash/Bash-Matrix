import { ArrowRight } from "lucide-react";
import type { KeyboardEvent } from "react";
import { services } from "@/content/services";

export function ServiceSelector({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = services.length - 1;
    const next = { ArrowDown: active === last ? 0 : active + 1, ArrowUp: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    onSelect(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next].focus();
  }

  return (
    <div role="tablist" aria-label="Services" aria-orientation="vertical" onKeyDown={onKeyDown} className="flex flex-col gap-3">
      {services.map(({ slug, title, summary, icon: Icon }, i) => {
        const on = i === active;
        return (
          <div key={slug} role="presentation" data-reveal="right" style={{ "--reveal-delay": `${i * 110}ms` } as React.CSSProperties} className="relative flex flex-1 sm:pl-9">
            {/* rail and indicator */}
            <span aria-hidden className={`bg-accent/40 absolute left-[7px] hidden w-px sm:block ${i === 0 ? "top-1/2" : "-top-3"} ${i === services.length - 1 ? "bottom-1/2" : "bottom-0"}`} />
            <span aria-hidden className={`border-accent absolute top-1/2 left-0 hidden size-4 -translate-y-1/2 rounded-full border transition sm:block ${on ? "bg-accent shadow-glow" : "bg-background"}`} />
            <button
              type="button"
              role="tab"
              id={`tab-${slug}`}
              aria-selected={on}
              aria-controls={`panel-${slug}`}
              tabIndex={on ? 0 : -1}
              onClick={() => onSelect(i)}
              className={`group relative flex w-full cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition duration-500 ${on ? "border-accent/35 bg-accent/10 shadow-glow" : "border-line bg-surface/60 hover:border-accent/60"}`}
            >
              {/* light travelling round the border of the active tab */}
              <svg aria-hidden className={`pointer-events-none absolute -inset-px size-[calc(100%+2px)] overflow-visible transition-opacity duration-500 motion-reduce:hidden ${on ? "opacity-100" : "opacity-0"}`}>
                <rect x="1" y="1" rx="15" pathLength="100" className={`tab-light ${on ? "tab-light-on" : ""}`} />
              </svg>
              <Icon aria-hidden className="text-accent size-8 shrink-0" />
              <span className="flex-1">
                <span className="block font-semibold">{title}</span>
                <span className="text-muted mt-0.5 block text-xs sm:text-sm">{summary}</span>
              </span>
              <span aria-hidden className={`border-accent/60 grid size-9 shrink-0 place-items-center rounded-full border transition group-hover:translate-x-0.5 ${on ? "bg-accent text-on-accent" : "text-accent"}`}>
                <ArrowRight className="size-4" />
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
