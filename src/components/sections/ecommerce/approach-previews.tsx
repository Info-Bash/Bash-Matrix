import { Check, Lock, ShoppingBag } from "lucide-react";
import { ProductArt, type Product } from "./product-art";

const catalogue: [Product, string, string][] = [["vase", "Terracotta Vase", "$48"], ["bottle", "Amber Body Oil", "$32"], ["watch", "Field Watch", "$120"], ["headphones", "Headphones", "$145"]];

// Sizes are in em against the preview width, so both previews scale like pictures inside a fixed 4:3 frame
const frame = "aspect-[4/3] overflow-hidden rounded-[1.4em] shadow-[0_2em_3em_-1.5em_rgb(0_0_0/0.55)] text-[2.7cqw]";

/** A classic shop: catalogue, cart and checkout steps. */
export function WooStore() {
  return (
    <div role="img" aria-label="Sample WooCommerce-style shop with a product catalogue, cart and checkout steps" className="@container">
      <div aria-hidden className={`${frame} flex flex-col border border-slate-200 bg-white text-slate-900`}>
        <div className="flex items-center justify-between border-b border-slate-100 px-[1.4em] py-[0.9em]">
          <span className="font-bold tracking-[0.2em]">MARLOW</span>
          <span className="flex items-center gap-[0.5em] text-[0.85em]"><ShoppingBag className="size-[1.3em]" /> Cart (2)</span>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_13em]">
          <div className="grid grid-cols-2 content-start gap-[0.9em] p-[1.2em]">
            {catalogue.map(([art, name, price]) => (
              <div key={art}>
                <ProductArt name={art} className="h-[8em] w-full rounded-[0.6em]" />
                <p className="mt-[0.5em] truncate text-[0.8em] font-semibold">{name}</p>
                <p className="flex justify-between text-[0.75em] text-slate-600">{price}<span className="text-emerald-700">In stock</span></p>
              </div>
            ))}
          </div>
          <div className="flex flex-col border-l border-slate-100 bg-slate-50 p-[1em]">
            <p className="text-[0.9em] font-bold">Checkout</p>
            {["Your details", "Delivery", "Payment"].map((step, i) => (
              <p key={step} className="mt-[0.8em] flex items-center gap-[0.6em] text-[0.8em]">
                <span className={`grid size-[1.8em] place-items-center rounded-full ${i < 2 ? "bg-emerald-700 text-white" : "border border-slate-300"}`}>{i < 2 ? <Check className="size-[1.1em]" /> : 3}</span>
                {step}
              </p>
            ))}
            <p className="mt-auto flex justify-between border-t border-slate-200 pt-[0.8em] text-[0.85em] font-bold"><span>Total</span><span>$80</span></p>
            <p className="mt-[0.6em] rounded-full bg-emerald-700 py-[0.6em] text-center text-[0.85em] font-semibold text-white">Place order</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** A tailored product page: one product, its own layout and options. */
export function CustomStore() {
  return (
    <div role="img" aria-label="Sample custom-built product page with a large product image, colour and size options" className="@container">
      <div aria-hidden className={`${frame} grid grid-cols-[1.15fr_1fr] border border-white/10 bg-[#0d1117] text-white`}>
        <div className="relative min-h-0">
          <ProductArt name="watch" className="absolute inset-0 size-full" />
          <span className="absolute top-[1em] left-[1.2em] text-[0.85em] font-bold tracking-[0.3em] text-slate-900">ATELIER</span>
          <div className="absolute inset-x-[1em] bottom-[1em] grid grid-cols-3 gap-[0.5em]">
            {(["watch", "headphones", "bottle"] as const).map((art, i) => (
              <ProductArt key={art} name={art} className={`h-[5em] w-full rounded-[0.6em] ${i ? "opacity-90" : "ring-2 ring-slate-900"}`} />
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center p-[1.8em]">
          <p className="text-[0.75em] tracking-[0.25em] text-emerald-300">MADE TO ORDER</p>
          <p className="mt-[0.3em] text-[1.9em] leading-tight font-semibold">The Field Watch</p>
          <p className="mt-[0.5em] text-slate-300">$120</p>
          <p className="mt-[1.4em] text-[0.8em] text-slate-400">Strap colour</p>
          <div className="mt-[0.5em] flex gap-[0.7em]">
            {["#8a5a38", "#cbd5e1", "#6f8a6a"].map((colour, i) => (
              <span key={colour} className={`size-[1.8em] rounded-full ${i ? "" : "ring-2 ring-emerald-300 ring-offset-2 ring-offset-[#0d1117]"}`} style={{ background: colour }} />
            ))}
          </div>
          <p className="mt-[1.2em] text-[0.8em] text-slate-400">Case size</p>
          <div className="mt-[0.5em] flex gap-[0.6em] text-[0.85em]">
            {["36 mm", "40 mm"].map((size, i) => (
              <span key={size} className={`rounded-full border px-[1em] py-[0.35em] ${i ? "border-white/20" : "border-emerald-300 text-emerald-300"}`}>{size}</span>
            ))}
          </div>
          <p className="mt-[1.6em] flex items-center justify-center gap-[0.6em] rounded-full bg-white py-[0.7em] font-semibold text-slate-900"><Lock className="size-[1em]" /> Buy now</p>
        </div>
      </div>
    </div>
  );
}
