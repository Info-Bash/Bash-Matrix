import { ArrowRight, Check, Star } from "lucide-react";
import Link from "next/link";
import { servicePath, type Service } from "@/content/services";
import { ServiceVisual } from "./service-visual";

/** Panels share one grid cell, so switching cross-fades without any layout shift. */
export function FeaturedService({ service, active }: { service: Service; active: boolean }) {
  return (
    <div
      role="tabpanel"
      id={`panel-${service.slug}`}
      aria-labelledby={`tab-${service.slug}`}
      inert={!active}
      className={`col-start-1 row-start-1 grid min-w-0 content-center gap-4 transition-all duration-700 xl:grid-cols-[0.85fr_1.15fr] xl:items-center ${active ? "opacity-100" : "invisible translate-y-4 scale-[0.98] opacity-0"}`}
    >
      <div>
        <p className="border-line inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium">
          <Star aria-hidden className="text-accent size-3.5 fill-current" /> Featured Service
        </p>
        <h3 className="mt-5 text-2xl font-bold sm:text-3xl">{service.title}</h3>
        <p className="text-muted mt-3 text-sm sm:text-base">{service.description}</p>
        <ul className="mt-4 space-y-2 text-sm">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2.5">
              <span className="bg-accent text-on-accent grid size-4 shrink-0 place-items-center rounded-full"><Check aria-hidden className="size-3" /></span>
              {feature}
            </li>
          ))}
        </ul>
        {/* prefetch off until the detail page exists */}
        <Link href={servicePath(service.slug)} prefetch={false} className="group bg-accent text-on-accent shadow-glow mt-6 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold">
          Learn More <span className="sr-only">about {service.title}</span>
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <div data-reveal="zoom" style={{ "--reveal-delay": "200ms" } as React.CSSProperties}>
        <ServiceVisual slug={service.slug} />
      </div>
    </div>
  );
}
