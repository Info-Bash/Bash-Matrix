import { Header } from "@/components/layout/header";
import { ScrollReveal } from "@/components/scroll-reveal";
import { EcommerceApproaches } from "@/components/sections/ecommerce/development-approaches";
import { EcommerceSolutions } from "@/components/sections/ecommerce/ecommerce-solutions";
import { EcommerceProcess } from "@/components/sections/ecommerce/development-process";
import { EcommerceFaq } from "@/components/sections/ecommerce/ecommerce-faq";
import { EcommerceFeatures } from "@/components/sections/ecommerce/ecommerce-features";
import { EcommerceFinalCta } from "@/components/sections/ecommerce/final-cta";
import { EcommerceHero } from "@/components/sections/ecommerce/hero";
import { PaymentCheckout } from "@/components/sections/ecommerce/payment-checkout";
import { WhyChooseEcommerce } from "@/components/sections/ecommerce/why-choose";
import { WhyEcommerce } from "@/components/sections/ecommerce/why-ecommerce";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "E-commerce Solutions",
  description:
    "WordPress, WooCommerce and custom e-commerce development by BASH MATRIX: online stores designed to showcase your products and help you sell.",
  path: "/services/ecommerce-solutions",
});

export default function EcommerceSolutionsPage() {
  return (
    <>
      <Header />
      <ScrollReveal />
      <main id="main" className="flex flex-1 flex-col">
        <EcommerceHero />
        <WhyEcommerce />
        <EcommerceSolutions />
        <EcommerceApproaches />
        <EcommerceFeatures />
        <PaymentCheckout />
        <EcommerceProcess />
        <WhyChooseEcommerce />
        <EcommerceFaq />
        <EcommerceFinalCta />
      </main>
    </>
  );
}
