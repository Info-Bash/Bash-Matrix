import type { ReactNode } from "react";
import type { WebsiteTypeId } from "@/content/web-development";

/* Sample sites, sized in em so each one scales with its browser window. */
const line = "block h-[0.4em] rounded-full bg-current opacity-20";
const pill = "inline-block rounded-full px-[1em] py-[0.45em] font-semibold";

const Nav = ({ name, links }: { name: string; links: string[] }) => (
  <div className="flex items-center justify-between px-[1.6em] py-[1em]">
    <b>{name}</b>
    <span className="flex gap-[1.1em] text-[0.85em] opacity-60">{links.map((l) => <span key={l}>{l}</span>)}</span>
  </div>
);

const previews: Record<WebsiteTypeId, { url: string; body: ReactNode }> = {
  business: {
    url: "yourbusiness.com",
    body: (
      <div className="bg-[#fbf7f0] text-stone-900">
        <Nav name="Oak & Co." links={["Services", "About", "Contact"]} />
        <div className="grid grid-cols-2 gap-[1.4em] px-[1.6em] py-[1.4em]">
          <div>
            <p className="text-[2.1em] leading-[1.1] font-bold">Home services done properly</p>
            <p className="mt-[0.8em] opacity-60">Trusted help, booked in minutes.</p>
            <span className={`${pill} mt-[1em] bg-emerald-800 text-white`}>Book a visit</span>
          </div>
          <div className="min-h-[11em] rounded-t-[6em] rounded-b-[1em] bg-gradient-to-b from-amber-200 to-emerald-700" />
        </div>
        <div className="grid grid-cols-3 gap-[0.8em] px-[1.6em] pb-[2em]">
          {["Repairs", "Installation", "Care plans"].map((t) => <div key={t} className="rounded-[0.8em] bg-white p-[1em] font-semibold shadow-sm">{t}<span className={`${line} mt-[0.8em]`} /></div>)}
        </div>
      </div>
    ),
  },
  corporate: {
    url: "yourcompany.com",
    body: (
      <div className="bg-white text-slate-900">
        <div className="bg-[#0d1b3d] text-white">
          <Nav name="NORTHBRIDGE" links={["Company", "Sectors", "Careers"]} />
          <div className="relative overflow-hidden px-[1.6em] pt-[2em] pb-[2.4em]">
            <span className="absolute -top-[3em] right-[-2em] size-[14em] rotate-45 bg-gradient-to-br from-sky-400/40 to-transparent" />
            <p className="relative w-3/5 text-[1.9em] leading-[1.15] font-semibold">Building lasting value across industries</p>
            <span className={`${pill} relative mt-[1em] bg-white text-slate-900`}>Our company</span>
          </div>
        </div>
        <div className="grid grid-cols-3 divide-x divide-slate-200 px-[0.6em] py-[1.6em]">
          {["Advisory", "Operations", "Investors"].map((t) => <div key={t} className="px-[1em] font-semibold">{t}<span className={`${line} mt-[0.9em]`} /><span className={`${line} mt-[0.5em] w-2/3`} /></div>)}
        </div>
      </div>
    ),
  },
  portfolio: {
    url: "yourname.design",
    body: (
      <div className="bg-[#111014] text-white">
        <Nav name="A. Stone" links={["Work", "About"]} />
        <p className="px-[0.6em] text-[2.6em] leading-none font-black tracking-tight">SELECTED <span className="text-orange-400">WORK</span></p>
        <div className="grid grid-cols-5 gap-[0.7em] p-[1.6em]">
          <span className="col-span-3 h-[10em] rounded-[0.6em] bg-gradient-to-br from-orange-400 to-rose-600" />
          <span className="col-span-2 h-[10em] rounded-[0.6em] bg-gradient-to-tr from-indigo-600 to-fuchsia-400" />
          <span className="col-span-2 h-[8em] rounded-[0.6em] bg-gradient-to-br from-teal-300 to-sky-600" />
          <span className="col-span-3 h-[8em] rounded-[0.6em] bg-gradient-to-t from-zinc-700 to-zinc-400" />
        </div>
      </div>
    ),
  },
  landing: {
    url: "yourproduct.com/launch",
    body: (
      <div className="bg-gradient-to-b from-violet-700 to-indigo-950 px-[1.6em] pt-[2em] pb-[3em] text-center text-white">
        <span className={`${pill} bg-white/15 text-[0.8em]`}>New launch</span>
        <p className="mt-[0.6em] text-[2.2em] leading-[1.1] font-extrabold">Plan your week in one place</p>
        <p className="mt-[0.7em] opacity-70">One clear offer. One clear action.</p>
        <div className="mt-[1.4em] flex rounded-full bg-white p-[0.35em] text-left text-slate-500">
          <span className="flex-1 px-[1em] py-[0.4em]">Your email</span>
          <span className={`${pill} bg-lime-300 text-slate-900`}>Join now</span>
        </div>
        <div className="mx-auto mt-[1.6em] h-[9em] w-4/5 rounded-[1.2em] border border-white/20 bg-white/10" />
      </div>
    ),
  },
  blog: {
    url: "yourjournal.com",
    body: (
      <div className="bg-[#f6f4ef] text-neutral-900">
        <p className="border-b border-neutral-900/20 py-[0.6em] text-center font-serif text-[1.8em] italic">The Journal</p>
        <div className="px-[1.6em] py-[1.2em]">
          <div className="h-[8em] bg-gradient-to-br from-rose-300 via-amber-200 to-emerald-300" />
          <p className="mt-[0.6em] font-serif text-[1.5em] leading-tight">Ideas worth sharing with your audience</p>
          {["Field notes", "Interviews", "Guides"].map((t) => <div key={t} className="mt-[0.9em] flex items-center gap-[1em] border-t border-neutral-900/10 pt-[0.9em]"><span className="size-[2.6em] bg-neutral-300" /><span className="flex-1 font-serif">{t}<span className={`${line} mt-[0.5em]`} /></span></div>)}
        </div>
      </div>
    ),
  },
  custom: {
    url: "app.yourplatform.com",
    body: (
      <div className="bg-[#04120e] p-[1.4em] text-white">
        <div className="flex items-center justify-between"><b>Booking portal</b><span className={`${pill} bg-[#02f0a3] text-black`}>New booking</span></div>
        <div className="mt-[1.2em] grid grid-cols-[1.6fr_1fr] gap-[1em]">
          <div className="grid grid-cols-7 gap-[0.4em] rounded-[0.8em] bg-white/5 p-[1em]">
            {Array.from({ length: 28 }, (_, i) => <span key={i} className={`h-[2.4em] rounded-[0.35em] ${[3, 9, 10, 17, 25].includes(i) ? "bg-emerald-400/70" : "bg-white/10"}`} />)}
          </div>
          <div className="space-y-[0.7em]">
            {["Requests", "Customers", "Payments"].map((t) => <div key={t} className="rounded-[0.8em] border border-emerald-400/25 p-[0.9em] text-emerald-300">{t}<span className={`${line} mt-[0.7em]`} /></div>)}
          </div>
        </div>
      </div>
    ),
  },
};

export function SitePreview({ id }: { id: WebsiteTypeId }) {
  const { url, body } = previews[id];
  return (
    <div className="@container">
      <div className="overflow-hidden rounded-[0.9rem] border border-white/20 text-[clamp(7px,2.5cqw,14px)] leading-snug shadow-[0_20px_50px_rgb(0_0_0/0.4)]">
        <div className="flex items-center gap-[0.5em] bg-[#0b1f19] px-[1em] py-[0.6em]">
          {["bg-rose-400", "bg-amber-300", "bg-emerald-400"].map((c) => <span key={c} className={`size-[0.65em] rounded-full ${c}`} />)}
          <span className="mx-auto w-1/2 rounded-full bg-white/10 text-center text-[0.85em] text-white/70">{url}</span>
        </div>
        {body}
      </div>
    </div>
  );
}
