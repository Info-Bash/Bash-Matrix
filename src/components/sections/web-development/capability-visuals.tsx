import { Archive, Check, DatabaseZap, FileCode2, ImageDown, Lock, MousePointer2, Plus, RefreshCw, Search, ShieldCheck, Split, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { CapabilityId } from "@/content/web-development";

const card = "rounded-[0.9em] border border-emerald-300/30 bg-[#05170f] text-white shadow-[0_1.5em_3em_rgb(0_0_0/0.4)]";
const line = "block h-[0.45em] rounded-full bg-current opacity-20";

/** The same sample page at any size, laid out differently for narrow screens. */
const Site = ({ narrow = false }) => (
  <div className="bg-white p-[1em] text-slate-900">
    <div className="flex justify-between"><b>Your Brand</b><span className="opacity-40">{narrow ? "☰" : "Home  Services  Contact"}</span></div>
    <div className={`mt-[1em] grid gap-[1em] ${narrow ? "" : "grid-cols-2"}`}>
      <div><p className="text-[1.6em] leading-tight font-bold">Welcome to your new website</p><span className="mt-[0.8em] inline-block rounded-full bg-emerald-700 px-[1em] py-[0.3em] text-white">Get started</span></div>
      <div className="h-[6em] rounded-[0.6em] bg-gradient-to-br from-emerald-200 to-emerald-700" />
    </div>
    <div className={`mt-[1em] grid gap-[0.6em] ${narrow ? "" : "grid-cols-3"}`}>
      {(narrow ? [1, 2] : [1, 2, 3]).map((i) => <div key={i} className="rounded-[0.5em] border border-slate-200 p-[0.7em]"><span className={line} /><span className={`${line} mt-[0.4em] w-2/3`} /></div>)}
    </div>
  </div>
);

const Rows = ({ items }: { items: [LucideIcon, string, string][] }) => (
  <div className="grid grid-cols-2 gap-[1em]">
    {items.map(([Icon, title, note]) => (
      <div key={title} className={`${card} flex items-center gap-[0.8em] p-[1.1em]`}>
        <Icon className="size-[2em] shrink-0 text-[#02f0a3]" />
        <p><b className="block">{title}</b><span className="text-white/60">{note}</span></p>
      </div>
    ))}
  </div>
);

const visuals: Record<CapabilityId, { label: string; art: ReactNode }> = {
  responsive: {
    label: "One website shown on a desktop, a tablet and a phone",
    art: (
      <div className="relative pr-[4em] pb-[5em]">
        <div className="overflow-hidden rounded-[0.9em] border-[0.5em] border-slate-700 text-[1.2em]"><Site /></div>
        <div className="absolute bottom-0 left-0 w-[36%] overflow-hidden rounded-[1.1em] border-[0.45em] border-slate-800 text-[0.55em] shadow-2xl"><Site /></div>
        <div className="absolute right-0 bottom-0 w-[20%] overflow-hidden rounded-[1.6em] border-[0.45em] border-slate-800 text-[0.5em] shadow-2xl"><Site narrow /></div>
      </div>
    ),
  },
  performance: {
    label: "Page assets loading in an efficient order, with optimisation techniques",
    art: (
      <div className="space-y-[1em]">
        <div className={`${card} space-y-[0.8em] p-[1.3em]`}>
          <b>Loading order</b>
          {([["Content", "0%", "34%"], ["Styles", "10%", "30%"], ["Images", "34%", "42%"], ["Scripts", "60%", "32%"]] as const).map(([name, left, width]) => (
            <div key={name} className="grid grid-cols-[5em_1fr] items-center"><span className="text-white/60">{name}</span><span className="relative h-[0.8em] rounded-full bg-white/5"><span style={{ left, width }} className="absolute inset-y-0 rounded-full bg-gradient-to-r from-emerald-700 to-[#02f0a3]" /></span></div>
          ))}
        </div>
        <Rows items={[[ImageDown, "Optimised images", "Right size per screen"], [Split, "Code splitting", "Load what is needed"], [DatabaseZap, "Caching", "Faster repeat visits"], [RefreshCw, "Lazy loading", "Defer off-screen items"]]} />
      </div>
    ),
  },
  seo: {
    label: "A search result preview beside the page metadata that describes it",
    art: (
      <div className="space-y-[1em]">
        <div className="rounded-[0.9em] bg-white p-[1.3em] text-slate-700 shadow-2xl">
          <p className="flex items-center gap-[0.8em] rounded-full border border-slate-200 px-[1em] py-[0.5em]"><Search className="size-[1.2em]" />services from your business</p>
          <p className="mt-[1em] text-[0.85em]">yourbusiness.com › services</p>
          <p className="text-[1.5em] text-blue-800">Our Services | Your Business</p>
          <p>A clear description of what you offer and how customers can reach you.</p>
        </div>
        <pre className={`${card} overflow-hidden p-[1.2em] font-mono leading-relaxed text-emerald-300`}>{`<title>Our Services | Your Business</title>\n<meta name="description" content="…">\n<link rel="canonical" href="…">`}</pre>
        <p className="flex justify-center gap-[0.8em]">{["sitemap.xml", "robots.txt"].map((f) => <span key={f} className={`${card} flex items-center gap-[0.5em] px-[1em] py-[0.5em]`}><FileCode2 className="size-[1.2em] text-[#02f0a3]" />{f}</span>)}</p>
      </div>
    ),
  },
  security: {
    label: "A shield surrounded by website security and reliability practices",
    art: (
      <div className="space-y-[1.2em] text-center">
        <span className="mx-auto grid size-[9em] place-items-center rounded-full border border-emerald-400/60 bg-[#06221a] shadow-[0_0_3em_rgb(2_240_163/0.45)]"><ShieldCheck className="size-[5em] text-[#02f0a3]" /></span>
        <div className="text-left"><Rows items={[[Lock, "HTTPS", "Encrypted connections"], [Check, "Input validation", "Safer forms"], [RefreshCw, "Updates", "Current dependencies"], [Archive, "Backups", "A way to recover"]]} /></div>
      </div>
    ),
  },
  architecture: {
    label: "Layered website architecture with room for new modules",
    art: (
      <div className="space-y-[0.4em] text-center">
        {([["Interface", ["Pages", "Components", "Forms"]], ["Services", ["API", "Authentication", "Integrations"]], ["Data", ["Content", "Database", "Media"]]] as const).map(([layer, parts], i) => (
          <div key={layer}>
            {i > 0 && <span className="mx-auto mb-[0.4em] block h-[1.4em] w-px bg-[#02f0a3]" />}
            <div className={`${card} p-[1em]`}><b className="text-emerald-300">{layer}</b><div className="mt-[0.7em] grid grid-cols-3 gap-[0.7em]">{parts.map((p) => <span key={p} className="rounded-[0.5em] bg-white/10 py-[0.6em]">{p}</span>)}</div></div>
          </div>
        ))}
        <p className="!mt-[1em] flex items-center justify-center gap-[0.5em] rounded-[0.9em] border border-dashed border-emerald-400/70 bg-[#05170f] py-[0.8em] text-emerald-300"><Plus className="size-[1.2em]" />Room for the next module</p>
      </div>
    ),
  },
  experience: {
    label: "A website with a clear open navigation menu and a highlighted action",
    art: (
      <div className="overflow-hidden rounded-[0.9em] bg-white text-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-[1.4em] py-[1em]"><b>Your Brand</b><span className="flex gap-[1.2em]"><span>Home</span><span className="font-semibold text-emerald-700">Services ▾</span><span>Contact</span></span></div>
        <div className="relative p-[1.4em] pb-[3em]">
          <div className="absolute top-0 right-[5em] w-[13em] rounded-b-[0.8em] border border-slate-200 bg-white p-[0.6em] shadow-xl">{["Consultation", "Installation", "Support"].map((t, i) => <p key={t} className={`rounded-[0.4em] px-[0.8em] py-[0.5em] ${i === 1 ? "bg-emerald-100 font-semibold" : ""}`}>{t}</p>)}</div>
          <p className="w-1/2 text-[2em] leading-tight font-bold">Find what you need quickly</p>
          <p className="mt-[0.8em] w-1/2 opacity-60">Clear labels, logical paths and obvious next steps.</p>
          <span className="relative mt-[1.2em] inline-block rounded-full bg-emerald-700 px-[1.4em] py-[0.6em] font-semibold text-white ring-[0.35em] ring-emerald-200">Book now<MousePointer2 className="absolute -right-[0.8em] -bottom-[1.2em] size-[2em] fill-white text-slate-900" /></span>
        </div>
      </div>
    ),
  },
};

export function CapabilityVisual({ id }: { id: CapabilityId }) {
  const { label, art } = visuals[id];
  return (
    <div role="img" aria-label={label} className="@container w-full max-w-2xl">
      <div aria-hidden className="svc-float text-[clamp(7px,2.2cqw,14px)] leading-snug">{art}</div>
    </div>
  );
}
