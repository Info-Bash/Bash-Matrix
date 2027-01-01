import { Lock, Search, ShoppingBag } from "lucide-react";
import { ProductArt, type Product } from "./product-art";

const products: { art: Product; name: string; price: string }[] = [
  { art: "headphones", name: "Studio Headphones", price: "$145" },
  { art: "watch", name: "Field Watch", price: "$120" },
];
const cart: typeof products = [{ art: "vase", name: "Terracotta Vase", price: "$48" }, { art: "bottle", name: "Amber Body Oil", price: "$32" }];

/** A sample online shop. Sizes are in em against the container width, so it scales like a picture. */
export function StorefrontMockup() {
  return (
    <div role="img" aria-label="Sample online store with product listings, prices, a shopping cart and checkout" className="@container [perspective:1400px]">
      <div aria-hidden className="mockup-float relative text-[3.1cqw] sm:text-[2.35cqw]">
        <div className="overflow-hidden rounded-[1.4em] border border-white/20 bg-white text-slate-900 shadow-[0_2.5em_5em_-1.5em_rgb(0_0_0/0.55)]">
          <div className="flex items-center gap-[0.4em] bg-slate-100 px-[1.2em] py-[0.7em]">
            {["#f87171", "#fbbf24", "#34d399"].map((colour) => <span key={colour} className="size-[0.65em] rounded-full" style={{ background: colour }} />)}
            <span className="mx-auto flex items-center gap-[0.4em] rounded-full bg-white px-[2em] py-[0.15em] text-[0.75em] text-slate-500">
              <Lock className="size-[1em]" /> yourstore.com
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-slate-100 px-[1.6em] py-[0.9em]">
            <span className="font-bold tracking-[0.2em]">MARLOW</span>
            <span className="flex gap-[1.6em] text-[0.8em] text-slate-600"><span className="font-semibold text-slate-900">Shop</span><span>New in</span><span>Collections</span></span>
            <span className="flex items-center gap-[0.9em]">
              <Search className="size-[1.1em]" />
              <span className="relative">
                <ShoppingBag className="size-[1.25em]" />
                <span className="absolute -top-[0.7em] -right-[0.7em] grid size-[1.7em] place-items-center rounded-full bg-emerald-700 text-[0.6em] font-bold text-white">2</span>
              </span>
            </span>
          </div>

          <div className="grid grid-cols-2 items-stretch bg-[#f1e7dc]">
            <div className="flex flex-col items-start justify-center px-[1.6em] py-[1.4em]">
              <span className="text-[0.7em] tracking-[0.2em] text-slate-600">NEW SEASON</span>
              <span className="mt-[0.3em] text-[1.7em] leading-tight font-bold">Made for everyday living.</span>
              <span className="mt-[1.1em] rounded-full bg-slate-900 px-[1.4em] py-[0.6em] text-[0.8em] font-semibold text-white">Shop the collection</span>
            </div>
            <ProductArt name="vase" className="h-[13em] w-full" />
          </div>

          <div className="grid grid-cols-2 gap-[1em] p-[1.4em] pb-[2.8em] sm:grid-cols-[1fr_1fr_17em] sm:pb-[1.4em]">
            {products.map((product) => (
              <div key={product.name}>
                <ProductArt name={product.art} className="aspect-[4/3] w-full rounded-[0.8em]" />
                <p className="mt-[0.7em] text-[0.8em] font-semibold">{product.name}</p>
                <p className="flex items-center justify-between text-[0.8em] text-slate-600">
                  {product.price}
                  <span className="rounded-full border border-slate-300 px-[0.8em] py-[0.1em] font-semibold text-slate-900">Add</span>
                </p>
              </div>
            ))}
          </div>
          {/* the third column and this strip are left empty for the cart panel */}
          <div className="hidden h-[3em] sm:block" />
        </div>

        <div className="border-accent/40 relative mx-[1.4em] -mt-[1.6em] sm:absolute sm:right-[-1em] sm:bottom-[-1.5em] sm:m-0 sm:w-[18em] rounded-[1.2em] border bg-white p-[1.1em] text-slate-900 shadow-[0_1.5em_3em_-0.8em_rgb(0_0_0/0.45)]">
          <p className="flex justify-between text-[0.85em] font-bold"><span>Your cart</span><span className="font-normal text-slate-500">2 items</span></p>
          {cart.map((item) => (
            <div key={item.name} className="mt-[0.7em] flex items-center gap-[0.7em]">
              <ProductArt name={item.art} className="size-[2.6em] shrink-0 rounded-[0.5em]" />
              <span className="text-[0.75em] font-medium">{item.name}</span>
              <span className="ml-auto text-[0.75em]">{item.price}</span>
            </div>
          ))}
          <p className="mt-[0.9em] flex justify-between border-t border-slate-200 pt-[0.6em] text-[0.85em] font-bold"><span>Subtotal</span><span>$80</span></p>
          <p className="mt-[0.7em] flex items-center justify-center gap-[0.5em] rounded-full bg-emerald-700 py-[0.7em] text-[0.85em] font-semibold text-white">
            <Lock className="size-[1em]" /> Secure checkout
          </p>
        </div>
      </div>
    </div>
  );
}
