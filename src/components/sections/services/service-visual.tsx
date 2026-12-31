import { Activity, Check, Cloud, CodeXml, CreditCard, Database, Gauge, Headphones, Lock, Server, ShieldCheck, ShoppingBag, ShoppingCart, Watch, Wrench, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

const tile = "rounded-lg border border-emerald-400/20 bg-emerald-400/5";
const bar = "block h-1.5 rounded-full bg-white/20";

function Window({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-emerald-300/50 bg-[#04120e] text-white shadow-[0_24px_60px_rgb(0_0_0/0.45),0_0_40px_rgb(2_240_163/0.25)]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        {["bg-rose-400", "bg-amber-300", "bg-emerald-400"].map((c) => <span key={c} className={`size-2 rounded-full ${c}`} />)}
        <span className="ml-2 flex-1 truncate rounded-full bg-white/5 px-3 py-0.5 text-[10px] text-white/60">{url}</span>
      </div>
      <div className="min-h-52 p-3 text-[11px]">{children}</div>
    </div>
  );
}

const Website = () => (
  <Window url="yourbusiness.com">
    <div className="flex items-center justify-between">
      <b>Your Business</b>
      <span className="flex gap-3 text-white/50"><span>Home</span><span>Services</span><span>Contact</span></span>
    </div>
    <div className="mt-3 grid grid-cols-[1.2fr_1fr] gap-3 rounded-lg bg-gradient-to-br from-emerald-500/25 to-transparent p-3">
      <div>
        <p className="text-base leading-tight font-bold">Grow your business online</p>
        <span className={`${bar} mt-2 w-full`} /><span className={`${bar} mt-1.5 w-3/4`} />
        <span className="mt-3 inline-block rounded-full bg-[#02f0a3] px-3 py-1 font-semibold text-black">Get started</span>
      </div>
      <div className="grid place-items-center rounded-lg bg-gradient-to-tr from-emerald-900 to-emerald-400/60"><CodeXml className="size-10" /></div>
    </div>
    <div className="mt-2 grid grid-cols-3 gap-2">
      {[1, 2, 3].map((i) => <div key={i} className={`${tile} space-y-1.5 p-2`}><span className="block size-4 rounded bg-emerald-400/60" /><span className={bar} /><span className={`${bar} w-2/3`} /></div>)}
    </div>
  </Window>
);

const products: [string, LucideIcon][] = [["Headphones", Headphones], ["Watch", Watch], ["Bag", ShoppingBag]];
const Store = () => (
  <Window url="yourstore.com">
    <div className="flex justify-between"><b>Your Store</b><ShoppingCart className="size-4 text-emerald-300" /></div>
    <div className="mt-3 grid grid-cols-3 gap-2">
      {products.map(([name, Icon]) => (
        <div key={name} className={`${tile} p-2 text-center`}>
          <div className="grid h-16 place-items-center rounded bg-gradient-to-b from-emerald-400/30 to-transparent"><Icon className="size-8" /></div>
          <p className="mt-1">{name}</p>
          <span className="mt-1 block rounded-full bg-emerald-400/20 py-0.5 text-emerald-200">Add to cart</span>
        </div>
      ))}
    </div>
    <div className={`${tile} mt-2 flex items-center gap-2 p-2`}>
      <CreditCard className="size-5 text-emerald-300" /><span className="flex-1">Secure checkout</span>
      <span className="rounded-full bg-[#02f0a3] px-3 py-1 font-semibold text-black">Pay now</span>
    </div>
  </Window>
);

const Dashboard = () => (
  <Window url="app.yourbusiness.com">
    <div className="grid grid-cols-[2rem_1fr] gap-2">
      <div className={`${tile} flex flex-col items-center gap-3 py-2 text-emerald-300`}>{[Gauge, Database, Lock, Activity].map((I, i) => <I key={i} className="size-4" />)}</div>
      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-2">{["Users", "Orders", "Reports"].map((t) => <div key={t} className={`${tile} p-2`}>{t}<span className={`${bar} mt-2 bg-emerald-400/60`} /></div>)}</div>
        <div className={`${tile} flex h-20 items-end gap-1.5 p-2`}>{[35, 55, 45, 70, 60, 85, 75, 95].map((h, i) => <span key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t bg-gradient-to-t from-emerald-700 to-[#02f0a3]" />)}</div>
        <div className={`${tile} space-y-2 p-2`}><span className={bar} /><span className={`${bar} w-4/5`} /><span className={`${bar} w-3/5`} /></div>
      </div>
    </div>
  </Window>
);

const node = "grid place-items-center rounded-xl border border-emerald-300/60 bg-[#06221a] text-emerald-300 shadow-[0_0_20px_rgb(2_240_163/0.35)]";
const Network = () => (
  <Window url="Cloud infrastructure">
    <div className="relative h-48">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none" stroke="#02f0a3" strokeWidth=".6">
        <path d="M50 30V55H16V75M50 55V75M50 55H84V75" strokeDasharray="3 2" />
      </svg>
      <div className={`${node} absolute top-0 left-1/2 h-16 w-28 -translate-x-1/2`}><Cloud className="size-10" /></div>
      <div className="absolute inset-x-0 bottom-0 grid grid-cols-3 gap-4">
        {([["Hosting", Server], ["Database", Database], ["Monitoring", Activity]] as const).map(([t, I]) => <div key={t} className={`${node} gap-1 py-3`}><I className="size-6" /><span className="text-white">{t}</span></div>)}
      </div>
    </div>
  </Window>
);

const Monitor = () => (
  <Window url="Website health monitor">
    <div className="grid grid-cols-3 gap-2">
      {([["Health", Activity, "Online"], ["Security", ShieldCheck, "Protected"], ["Speed", Gauge, "Optimised"]] as const).map(([t, I, state]) => (
        <div key={t} className={`${tile} flex flex-col items-center gap-1 p-2`}><I className="size-7 text-[#02f0a3]" /><b>{t}</b><span className="text-white/60">{state}</span></div>
      ))}
    </div>
    <svg viewBox="0 0 100 24" className={`${tile} mt-2 w-full`} fill="none" stroke="#02f0a3"><path d="M0 14H22L27 6L33 20L38 14H60L65 9L70 17L74 14H100" /></svg>
    <ul className="mt-2 space-y-1">{["Updates installed", "Security scan complete", "Backup saved"].map((t) => <li key={t} className="flex items-center gap-2"><Check className="size-3.5 text-[#02f0a3]" />{t}</li>)}</ul>
  </Window>
);

const visuals: Record<string, { Art: () => ReactNode; label: string; chip: LucideIcon; light: string }> = {
  "web-development": { Art: Website, label: "Illustration of a business website in a browser window", chip: CodeXml, light: "inset-x-4 top-8 bottom-10" },
  "ecommerce-solutions": { Art: Store, label: "Illustration of an online store with products, cart and checkout", chip: ShoppingBag, light: "inset-x-6 top-1/4 bottom-4" },
  "web-applications": { Art: Dashboard, label: "Illustration of an application dashboard with charts and panels", chip: Lock, light: "inset-x-0 top-12 bottom-12" },
  "cloud-solutions": { Art: Network, label: "Illustration of a cloud connected to servers and databases", chip: Server, light: "inset-x-10 top-2 bottom-1/4" },
  "website-maintenance": { Art: Monitor, label: "Illustration of a website health and security monitor", chip: Wrench, light: "inset-x-8 top-10 bottom-8" },
};

export function ServiceVisual({ slug }: { slug: string }) {
  const { Art, label, chip: Chip, light } = visuals[slug];
  return (
    <div role="img" aria-label={label} className="relative px-2 py-6 [perspective:1000px]">
      {/* soft light shaped to each visual */}
      <div aria-hidden className={`bg-accent/15 absolute rounded-full blur-3xl ${light}`} />
      <div aria-hidden className="svc-float relative">
        <div className="[transform:rotateY(-7deg)_rotateX(3deg)]"><Art /></div>
      </div>
      <span aria-hidden className="svc-chip glass text-accent absolute top-0 right-0 grid size-12 place-items-center rounded-xl"><Chip className="size-6" /></span>
      {/* diffuse light beneath, so the window reads as suspended */}
      <span aria-hidden className="bg-accent/30 absolute inset-x-12 bottom-0 h-4 rounded-full blur-xl" />
    </div>
  );
}
