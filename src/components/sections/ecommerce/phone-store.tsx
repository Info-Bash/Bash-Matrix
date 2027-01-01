import { Heart, House, Plus, Search, ShoppingBag, User } from "lucide-react";
import { ProductArt, type Product } from "./product-art";

const products: { art: Product; name: string; price: string }[] = [
  { art: "vase", name: "Terracotta Vase", price: "$48" },
  { art: "headphones", name: "Studio Headphones", price: "$145" },
  { art: "watch", name: "Field Watch", price: "$120" },
  { art: "bottle", name: "Amber Body Oil", price: "$32" },
];

/** A sample shop on a phone. Purely illustrative, so nothing in it is focusable. */
export function PhoneStore() {
  return (
    <div role="img" aria-label="Sample mobile online shop with a search bar, product listings with prices and a shopping cart" className="mx-auto w-full max-w-80">
      <div aria-hidden className="rounded-[2.75rem] border border-white/15 bg-slate-900 p-2.5 shadow-[0_40px_70px_-30px_rgb(0_0_0/0.6)]">
        <div className="overflow-hidden rounded-[2.15rem] bg-white text-slate-900">
          <div className="mx-auto mt-2 h-5 w-24 rounded-full bg-slate-900" />
          <div className="px-4 pt-3 pb-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold tracking-[0.2em]">MARLOW</span>
              <span className="relative">
                <ShoppingBag className="size-5" />
                <span className="absolute -top-1.5 -right-1.5 grid size-4 place-items-center rounded-full bg-emerald-700 text-[0.6rem] font-bold text-white">1</span>
              </span>
            </div>
            <p className="mt-3 flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs text-slate-500">
              <Search className="size-3.5" /> Search products
            </p>
            <div className="mt-3 flex gap-2 text-[0.7rem] font-semibold">
              <span className="rounded-full bg-slate-900 px-3 py-1 text-white">All</span>
              {["Home", "Audio", "Care"].map((category) => <span key={category} className="rounded-full border border-slate-200 px-3 py-1">{category}</span>)}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {products.map((product) => (
                <div key={product.name}>
                  <div className="relative">
                    <ProductArt name={product.art} className="aspect-square w-full rounded-xl" />
                    <Heart className="absolute top-2 right-2 size-3.5 text-slate-700" />
                  </div>
                  <p className="mt-1.5 truncate text-[0.7rem] font-semibold">{product.name}</p>
                  <p className="flex items-center justify-between text-xs text-slate-600">
                    {product.price}
                    <span className="grid size-5 place-items-center rounded-full bg-emerald-700 text-white"><Plus className="size-3" /></span>
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-around border-t border-slate-100 py-3 text-slate-400">
            <House className="size-5 text-slate-900" />
            <Search className="size-5" />
            <Heart className="size-5" />
            <User className="size-5" />
          </div>
        </div>
      </div>
    </div>
  );
}
