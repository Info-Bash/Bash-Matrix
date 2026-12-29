import { Cloud, Globe, Server, Settings, ShoppingCart, type LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  features: string[];
  icon: LucideIcon;
};

export const servicePath = (slug: string) => `/services/${slug}`;

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    summary: "Modern, responsive and high-performance websites.",
    description: "Modern, responsive and high-performance websites that turn ideas into reality.",
    features: ["Responsive Design", "High Performance", "SEO Optimisation", "Scalable Architecture"],
    icon: Globe,
  },
  {
    slug: "ecommerce-solutions",
    title: "E-commerce Solutions",
    summary: "Online stores designed to convert visitors into customers.",
    description: "Powerful online stores designed to convert visitors into customers.",
    features: ["Online Store Development", "Payment Gateway Integration", "Product and Order Management", "Secure Checkout Experience", "Ongoing Maintenance and Support"],
    icon: ShoppingCart,
  },
  {
    slug: "web-applications",
    title: "Web Applications",
    summary: "Custom applications built around business needs.",
    description: "Custom applications built around business needs.",
    features: ["Custom Functionality", "User Authentication", "Database Integration", "Scalable Architecture"],
    icon: Server,
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    summary: "Reliable cloud infrastructure and deployment.",
    description: "Reliable cloud infrastructure and deployment for modern digital products.",
    features: ["Cloud Deployment", "Infrastructure Setup", "Scalable Hosting", "Performance Monitoring"],
    icon: Cloud,
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance",
    summary: "Ongoing updates, optimisation and support.",
    description: "Ongoing updates, optimisation and technical support to keep websites running smoothly.",
    features: ["Regular Updates", "Security Monitoring", "Bug Fixes", "Performance Optimisation", "Technical Support"],
    icon: Settings,
  },
];
