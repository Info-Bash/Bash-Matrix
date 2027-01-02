"use client";

import { MessageCircleQuestion, Minus, Plus, ShoppingBag } from "lucide-react";
import { useState, type CSSProperties, type KeyboardEvent } from "react";

const faqs = [
  ["What types of e-commerce websites do you develop?", "We develop online retail stores, wholesale and B2B stores, subscription-based stores, digital product stores, multi-vendor marketplaces and custom e-commerce platforms based on your business requirements."],
  ["Do you develop stores with WordPress and WooCommerce?", "Yes. We develop WordPress and WooCommerce stores, including customisation, product management, payment integration and other essential e-commerce functionality."],
  ["Can you build a completely custom e-commerce platform?", "Yes. We can develop custom e-commerce solutions using modern technologies such as React and Next.js when your project requires specialised functionality or a tailored shopping experience."],
  ["Can you integrate Nigerian payment gateways?", "Yes. We can integrate suitable payment providers available for your business, including supported Nigerian payment solutions. The available options depend on the provider, business eligibility and project requirements."],
  ["Will I be able to manage my products and orders myself?", "Yes. We can implement product and order management functionality that allows you to manage your store's products, stock information and customer orders, depending on the selected development approach."],
  ["Will my online store work on mobile devices?", "Absolutely. We develop responsive online stores designed to provide a consistent shopping experience across smartphones, tablets and desktop devices."],
  ["How long does it take to develop an e-commerce website?", "The timeline depends on the store's complexity, required features, integrations and project scope. We establish a development timeline after understanding your requirements."],
  ["Do you provide website maintenance and technical support?", "Yes. We offer maintenance and ongoing technical support as additional services, depending on the support arrangement agreed upon for your project."],
  ["Do I need to provide my own domain and hosting?", "Your store will need a domain and an appropriate hosting or deployment arrangement. We can help you determine suitable options and assist with the required setup."],
] as const;

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function EcommerceFaq() {
  const [open, setOpen] = useState<number | null>(0);

  function onKeyDown(e: KeyboardEvent<HTMLOListElement>) {
    const buttons = [...e.currentTarget.querySelectorAll("button")];
    const at = buttons.indexOf(e.target as HTMLButtonElement);
    const n = buttons.length;
    const next = { ArrowDown: (at + 1) % n, ArrowUp: (at + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (at < 0 || next === undefined) return;
    e.preventDefault();
    buttons[next].focus();
  }

  return (
    <section aria-labelledby="ecommerce-faq-title" className="border-line overflow-x-clip border-t bg-[#eef1ea] px-4 py-20 [--line:#d6dccf] [--muted:#4b574b] [--surface:#ffffff] sm:px-8 lg:py-28 dark:bg-[#0f1511] dark:[--line:#28352c] dark:[--muted:#aebcb1] dark:[--surface:#151e18]">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="min-w-0 self-start lg:sticky lg:top-28">
          <p data-reveal="up" className="text-accent text-xs font-semibold tracking-[0.24em]">COMMON QUESTIONS</p>
          <h2 id="ecommerce-faq-title" data-reveal="up" style={delay(100)} className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
            Everything You Need to Know About <span className="text-accent">Building Your Online Store.</span>
          </h2>
          <p data-reveal="up" style={delay(200)} className="text-muted mt-5 max-w-xl">
            Choosing the right e-commerce solution comes with important questions. We&apos;ve answered some of the most common ones to help you understand our development services and what to expect.
          </p>
          {/* decorative: a shopper's question and a shop's reply */}
          <div aria-hidden data-reveal="fade" className="mt-10 hidden max-w-sm space-y-3 lg:block">
            <div className="flex items-end gap-3">
              <span className="bg-surface border-line text-accent grid size-11 shrink-0 place-items-center rounded-full border"><MessageCircleQuestion className="size-5" /></span>
              <p className="bg-surface border-line rounded-2xl rounded-bl-none border px-4 py-3 text-sm font-medium">Where do we start with our store?</p>
            </div>
            <div className="flex items-end justify-end gap-3">
              <p className="bg-accent text-on-accent rounded-2xl rounded-br-none px-4 py-3 text-sm font-medium">With your products and customers.</p>
              <span className="bg-accent text-on-accent grid size-11 shrink-0 place-items-center rounded-full"><ShoppingBag className="size-5" /></span>
            </div>
          </div>
        </div>

        <ol onKeyDown={onKeyDown} className="bg-surface border-line min-w-0 self-start overflow-hidden rounded-3xl border shadow-[0_30px_60px_-40px_rgb(0_0_0/0.35)]">
          {faqs.map(([question, answer], i) => {
            const expanded = open === i;
            return (
              <li key={question} className="border-line border-b last:border-b-0">
                <h3>
                  <button type="button" id={`ecommerce-faq-button-${i}`} aria-expanded={expanded} aria-controls={`ecommerce-faq-panel-${i}`} onClick={() => setOpen(expanded ? null : i)}
                    className="group flex w-full cursor-pointer items-center gap-3 px-4 py-5 text-left focus-visible:-outline-offset-2 sm:gap-5 sm:px-7">
                    <span aria-hidden className={`w-6 shrink-0 text-sm font-semibold tabular-nums ${expanded ? "text-accent" : "text-muted"}`}>0{i + 1}</span>
                    <span className={`group-hover:text-accent min-w-0 flex-1 font-semibold transition-colors sm:text-lg ${expanded ? "text-accent" : ""}`}>{question}</span>
                    <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-lg transition-colors ${expanded ? "bg-accent text-on-accent" : "bg-accent/10 text-accent"}`}>
                      {expanded ? <Minus className="size-4" /> : <Plus className="size-4" />}
                    </span>
                  </button>
                </h3>
                <div id={`ecommerce-faq-panel-${i}`} role="region" aria-labelledby={`ecommerce-faq-button-${i}`} inert={!expanded}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="text-muted pr-4 pb-6 pl-13 text-sm leading-relaxed sm:pr-20 sm:pl-18 sm:text-base">{answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
