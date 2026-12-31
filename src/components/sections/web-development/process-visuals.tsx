import { Check, Globe, Rocket } from "lucide-react";
import type { ProcessStageId } from "@/content/web-development";

const card = "border-line bg-surface rounded-xl border";

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className={`${card} flex items-center justify-between gap-3 px-3 py-2`}>
          {item}
          <Check className="text-accent size-4 shrink-0" />
        </li>
      ))}
    </ul>
  );
}

const visuals: Record<ProcessStageId, React.ReactNode> = {
  discovery: (
    <div className="space-y-3">
      <p className={`${card} mr-8 rounded-bl-none p-3`}>What should your website help you achieve?</p>
      <p className="bg-accent text-on-accent ml-8 rounded-xl rounded-br-none p-3">More enquiries from the right customers.</p>
      <div className="flex flex-wrap gap-2 pt-1">
        {["Business", "Goals", "Audience", "Requirements"].map((tag) => (
          <span key={tag} className="border-accent/50 text-accent rounded-full border px-3 py-1">{tag}</span>
        ))}
      </div>
    </div>
  ),
  planning: (
    <div>
      <p className="bg-accent text-on-accent mx-auto w-24 rounded-lg py-1.5 text-center font-semibold">Home</p>
      <span className="bg-accent/50 mx-auto block h-4 w-px" />
      <div className="border-accent/50 mx-[16%] h-3 border-x border-t" />
      <div className="grid grid-cols-3 gap-2 text-center">
        {["About", "Services", "Contact"].map((page) => <span key={page} className={`${card} py-1.5`}>{page}</span>)}
      </div>
      <div className="mt-6 space-y-2">
        {[["Structure", "w-2/5"], ["Features", "ml-[25%] w-1/2"], ["Roadmap", "ml-[45%] w-[55%]"]].map(([name, bar]) => (
          <div key={name} className="grid grid-cols-[5rem_1fr] items-center gap-2">
            <span className="text-muted">{name}</span>
            <span className={`bg-accent/60 block h-2 rounded-full ${bar}`} />
          </div>
        ))}
      </div>
    </div>
  ),
  build: (
    <div className={`${card} overflow-hidden`}>
      <div className="border-line flex gap-1.5 border-b p-3">
        {[0, 1, 2].map((dot) => <span key={dot} className="bg-line size-2 rounded-full" />)}
      </div>
      <div className="grid grid-cols-2">
        <div className="space-y-2 p-3">
          <span className="bg-accent block h-14 rounded-md" />
          <span className="bg-line block h-2 w-full rounded" />
          <span className="bg-line block h-2 w-2/3 rounded" />
          <span className="border-accent block h-6 w-1/2 rounded-md border" />
        </div>
        <div className="border-line space-y-2 border-l p-3 font-mono">
          {["<Hero>", "  <Title />", "  <Action />", "</Hero>"].map((line) => (
            <p key={line} className="text-accent whitespace-pre">{line}</p>
          ))}
        </div>
      </div>
    </div>
  ),
  testing: <Ticks items={["Functionality", "Responsiveness", "Performance", "Compatibility"]} />,
  launch: (
    <div className="space-y-3">
      <div className={`${card} flex items-center gap-2 px-3 py-2`}>
        <Globe className="text-accent size-4" />
        yourbusiness.com
        <span className="bg-accent text-on-accent ml-auto rounded-full px-2 py-0.5 font-semibold">Live</span>
      </div>
      <Ticks items={["Production build", "Deployment settings"]} />
      <Rocket className="text-accent mx-auto size-14" strokeWidth={1.25} />
    </div>
  ),
};

/** Decorative illustration: the stage title and text carry the meaning. */
export function ProcessVisual({ id }: { id: ProcessStageId }) {
  return <div aria-hidden className="w-full max-w-sm text-xs sm:text-sm">{visuals[id]}</div>;
}
