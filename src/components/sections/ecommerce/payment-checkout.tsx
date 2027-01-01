import { BadgeCheck, MousePointerClick, Plug, WalletCards } from "lucide-react";
import type { CSSProperties } from "react";
import { CheckoutDemo } from "./checkout-demo";

const capabilities = [
  { icon: Plug, title: "Payment Gateway Integration", text: "Integrate suitable payment providers to support the payment methods your customers need." },
  { icon: WalletCards, title: "Multiple Payment Options", text: "Support relevant payment methods, such as cards, bank transfers and other available options, depending on the selected provider." },
  { icon: MousePointerClick, title: "Seamless Checkout Experience", text: "Create a clear, responsive checkout process that makes it easier for customers to complete their purchases." },
  { icon: BadgeCheck, title: "Payment & Order Confirmation", text: "Connect payment results with order processing to provide appropriate transaction feedback and order updates." },
];

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function PaymentCheckout() {
  return (
    // plain page with one solid emerald stage, unlike the tinted full-width chapters above
    <section aria-labelledby="payments-title" className="border-line overflow-hidden border-t bg-white px-4 py-20 sm:px-8 lg:py-28 dark:bg-[#060908]">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[6fr_6fr] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">PAYMENTS MADE SIMPLE</p>
          <h2 id="payments-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            A Smoother Checkout. <span className="text-accent">A Better Way to Get Paid.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 max-w-xl text-base sm:text-lg">
            From selecting a payment method to completing an order, we build checkout experiences that make purchasing straightforward for your customers and payment management easier for your business.
          </p>

          <ol className="mt-10">
            {capabilities.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="border-line border-t last:border-b">
                <div data-reveal="up" style={delay(i * 90)} className="group flex gap-4 py-5">
                  <span className="text-accent bg-accent/10 group-hover:bg-accent group-hover:text-on-accent grid size-11 shrink-0 place-items-center rounded-xl transition-colors">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold sm:text-lg"><span aria-hidden className="text-accent mr-2 text-sm tabular-nums">0{i + 1}</span>{title}</h3>
                    <p className="text-muted mt-1 text-sm leading-relaxed">{text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div data-reveal="fade" className="min-w-0 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_50%_0%,#0d6b4f,#06382a_70%)] px-3 py-8 sm:px-10 sm:py-12">
          <CheckoutDemo />
          <p className="mx-auto mt-5 max-w-md text-center text-xs leading-relaxed text-emerald-100">
            Demonstration only. Providers and payment methods depend on availability, your business requirements and project scope.
          </p>
        </div>
      </div>
    </section>
  );
}
