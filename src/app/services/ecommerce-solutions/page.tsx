import { Header } from "@/components/layout/header";
import { EcommerceHero } from "@/components/sections/ecommerce/hero";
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
      <main id="main" className="flex flex-1 flex-col">
        <EcommerceHero />
      </main>
    </>
  );
}
