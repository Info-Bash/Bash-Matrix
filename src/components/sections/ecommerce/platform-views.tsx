import { Check, CreditCard, Landmark, Minus, Plus, Wallet } from "lucide-react";
import { ProductArt, type Product } from "./product-art";

export type FeatureId = "catalogue" | "cart" | "checkout" | "payment" | "orders" | "account";

const box = "rounded-[0.7em] border border-slate-200 bg-white";
const button = "rounded-full bg-emerald-700 py-[0.6em] text-center font-semibold text-white";

function Row({ art, name, note, children }: { art: Product; name: string; note: string; children: React.ReactNode }) {
  return (
    <div className={`${box} flex items-center gap-[0.9em] p-[0.7em]`}>
      <ProductArt name={art} className="size-[3.4em] shrink-0 rounded-[0.5em]" />
      <div className="min-w-0">
        <p className="truncate font-semibold">{name}</p>
        <p className="truncate text-[0.85em] text-slate-500">{note}</p>
      </div>
      <div className="ml-auto shrink-0">{children}</div>
    </div>
  );
}

const Status = ({ label, done }: { label: string; done?: boolean }) => (
  <span className={`rounded-full px-[0.8em] py-[0.25em] text-[0.8em] font-semibold ${done ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>{label}</span>
);

const catalogue: [Product, string, string, string][] = [["vase", "Terracotta Vase", "$48", "12 in stock"], ["headphones", "Headphones", "$145", "3 colours"], ["watch", "Field Watch", "$120", "2 sizes"]];

export const views: Record<FeatureId, { heading: string; body: React.ReactNode }> = {
  catalogue: {
    heading: "Products",
    body: (
      <>
        <div className="flex gap-[0.5em] text-[0.85em] font-semibold">
          {["All", "Home", "Audio", "Accessories"].map((category, i) => <span key={category} className={`rounded-full px-[0.9em] py-[0.25em] ${i ? "border border-slate-200 bg-white" : "bg-slate-900 text-white"}`}>{category}</span>)}
        </div>
        <div className="grid grid-cols-3 gap-[0.8em]">
          {catalogue.map(([art, name, price, note]) => (
            <div key={art} className={`${box} p-[0.6em]`}>
              <ProductArt name={art} className="aspect-[4/5] w-full rounded-[0.5em]" />
              <p className="mt-[0.5em] truncate font-semibold">{name}</p>
              <p>{price}</p>
              <p className="text-[0.85em] text-slate-500">{note}</p>
            </div>
          ))}
        </div>
      </>
    ),
  },
  cart: {
    heading: "Your cart",
    body: (
      <>
        {([["vase", "Terracotta Vase", "$48"], ["bottle", "Amber Body Oil", "$32"]] as const).map(([art, name, price]) => (
          <Row key={art} art={art} name={name} note={`${price} · Remove`}>
            <span className="flex items-center gap-[0.7em] rounded-full border border-slate-200 px-[0.7em] py-[0.3em]">
              <Minus className="size-[1em]" /> 1 <Plus className="size-[1em]" />
            </span>
          </Row>
        ))}
        <p className="flex justify-between border-t border-slate-200 pt-[0.8em] font-bold"><span>Subtotal</span><span>$80</span></p>
        <p className={button}>Proceed to checkout</p>
      </>
    ),
  },
  checkout: {
    heading: "Checkout",
    body: (
      <>
        <p className="font-semibold">Your details</p>
        <div className="grid grid-cols-2 gap-[0.6em] text-slate-500">
          {["Full name", "Email address", "Street address", "City"].map((field) => <span key={field} className={`${box} px-[0.8em] py-[0.6em]`}>{field}</span>)}
        </div>
        <p className="font-semibold">Delivery option</p>
        <div className="grid grid-cols-2 gap-[0.6em]">
          {["Standard delivery", "Store pick-up"].map((option, i) => <span key={option} className={`${box} px-[0.8em] py-[0.6em] ${i ? "" : "!border-emerald-700 font-semibold"}`}>{option}</span>)}
        </div>
        <p className={button}>Continue to payment</p>
      </>
    ),
  },
  payment: {
    heading: "Payment",
    body: (
      <>
        {[[CreditCard, "Card"], [Landmark, "Bank transfer"], [Wallet, "Digital wallet"]].map(([Icon, label], i) => {
          const Glyph = Icon as typeof CreditCard;
          return (
            <p key={label as string} className={`${box} flex items-center gap-[0.9em] px-[1em] py-[0.9em] ${i ? "" : "!border-emerald-700 font-semibold"}`}>
              <Glyph className="size-[1.4em]" /> {label as string}
              {!i && <Check className="ml-auto size-[1.3em] text-emerald-700" />}
            </p>
          );
        })}
        <p className="flex justify-between font-bold"><span>Total</span><span>$80</span></p>
        <p className={button}>Pay now</p>
      </>
    ),
  },
  orders: {
    heading: "Orders & stock",
    body: (
      <>
        <Row art="vase" name="Order #1042" note="Terracotta Vase"><Status label="Processing" /></Row>
        <Row art="headphones" name="Order #1041" note="Headphones"><Status label="Shipped" done /></Row>
        <Row art="watch" name="Order #1040" note="Field Watch"><Status label="Delivered" done /></Row>
        <div className={`${box} p-[0.8em]`}>
          <p className="flex justify-between font-semibold"><span>Amber Body Oil</span><span>8 left</span></p>
          <p className="mt-[0.5em] h-[0.5em] rounded-full bg-slate-100"><span className="block h-full w-1/4 rounded-full bg-amber-500" /></p>
        </div>
      </>
    ),
  },
  account: {
    heading: "My account",
    body: (
      <>
        <Row art="headphones" name="Order #1041" note="Placed in your account"><Status label="Shipped" done /></Row>
        <div className={`${box} p-[1em]`}>
          {["Order placed", "Packed", "Shipped", "Delivered"].map((step, i) => (
            <p key={step} className={`relative flex items-center gap-[0.8em] ${i < 3 ? "pb-[0.9em]" : ""}`}>
              {i < 3 && <span className={`absolute top-[1.4em] left-[0.7em] h-[0.9em] w-px ${i < 2 ? "bg-emerald-700" : "bg-slate-300"}`} />}
              <span className={`grid size-[1.4em] place-items-center rounded-full ${i < 3 ? "bg-emerald-700 text-white" : "border border-slate-300"}`}>{i < 3 && <Check className="size-[0.9em]" />}</span>
              <span className={i < 3 ? "font-semibold" : "text-slate-500"}>{step}</span>
            </p>
          ))}
        </div>
        <p className="text-slate-500">Order history · Saved details</p>
      </>
    ),
  },
};
