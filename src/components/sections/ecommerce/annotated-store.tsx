import { LifeBuoy, Lock, Search, ShoppingBag } from "lucide-react";
import { ProductArt } from "./product-art";

// One zone per reason. Full class strings, so Tailwind can see them.
const lit = [
  "group-has-[[data-reason='1']:hover]/why:ring-accent",
  "group-has-[[data-reason='2']:hover]/why:ring-accent",
  "group-has-[[data-reason='3']:hover]/why:ring-accent",
  "group-has-[[data-reason='4']:hover]/why:ring-accent",
  "group-has-[[data-reason='5']:hover]/why:ring-accent",
];
const zone = "relative rounded-[1em] ring-2 ring-transparent transition-shadow duration-300";

function Marker({ n }: { n: number }) {
  return <span className="absolute -top-[0.8em] -left-[0.8em] z-10 grid size-[2.2em] place-items-center rounded-full bg-emerald-700 text-[0.75em] font-bold text-white ring-2 ring-white">0{n}</span>;
}

/** A sample shop with five numbered points that match the reasons below it. */
export function AnnotatedStore() {
  return (
    <div role="img" aria-label="Sample online store with five numbered points matching the five reasons" className="@container">
      <div aria-hidden className="rounded-[1.6em] bg-white p-[1.6em] text-[2.9cqw] text-slate-900 shadow-[0_3em_5em_-2.5em_rgb(0_0_0/0.55)] sm:text-[2.2cqw]">
        <div className="flex items-center justify-between gap-[1em]">
          <span className="font-bold tracking-[0.2em]">MARLOW</span>
          <div className={`${zone} ${lit[1]} flex gap-[0.4em] p-[0.3em] text-[0.75em] font-semibold`}>
            <Marker n={2} />
            <span className="rounded-full bg-slate-100 py-[0.3em] pr-[0.9em] pl-[1.6em]">WooCommerce</span>
            <span className="rounded-full bg-slate-100 px-[0.9em] py-[0.3em]">Custom</span>
          </div>
          <span className="flex items-center gap-[0.9em]"><Search className="size-[1.2em]" /><ShoppingBag className="size-[1.2em]" /></span>
        </div>

        <div className={`${zone} ${lit[0]} mt-[1.4em] grid grid-cols-2 bg-[#f1e7dc]`}>
          <Marker n={1} />
          <div className="self-center p-[1.6em]">
            <p className="text-[1.8em] leading-tight font-bold">Your products, front and centre.</p>
            <p className="mt-[1em] inline-block rounded-full bg-slate-900 px-[1.3em] py-[0.5em] text-[0.8em] font-semibold text-white">Shop now</p>
          </div>
          <ProductArt name="vase" className="h-[13em] w-full rounded-r-[1em]" />
        </div>

        <div className="mt-[1.4em] grid grid-cols-[1fr_1fr_1.4fr] gap-[1.2em]">
          <div className={`${zone} ${lit[3]} p-[0.5em]`}>
            <Marker n={4} />
            <ProductArt name="watch" className="aspect-square w-full rounded-[0.7em]" />
            <p className="mt-[0.6em] text-[0.8em] font-semibold">Field Watch · $120</p>
          </div>
          <div className="p-[0.5em]">
            <ProductArt name="headphones" className="aspect-square w-full rounded-[0.7em]" />
            <p className="mt-[0.6em] text-[0.8em] font-semibold">Headphones · $145</p>
          </div>
          <div className="flex flex-col gap-[1.2em]">
            <div className={`${zone} ${lit[2]} flex-1 border border-slate-200 p-[1em]`}>
              <Marker n={3} />
              <p className="flex justify-between text-[0.85em] font-semibold"><span>Cart total</span><span>$120</span></p>
              <p className="mt-[0.8em] flex items-center justify-center gap-[0.5em] rounded-full bg-emerald-700 py-[0.6em] text-[0.85em] font-semibold text-white"><Lock className="size-[1em]" /> Checkout</p>
            </div>
            <div className={`${zone} ${lit[4]} flex items-center gap-[0.7em] bg-slate-100 p-[0.9em]`}>
              <Marker n={5} />
              <LifeBuoy className="size-[1.6em] shrink-0 text-emerald-700" />
              <p className="text-[0.8em] leading-tight font-semibold">Support plan<span className="block font-normal text-slate-600">Optional</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
