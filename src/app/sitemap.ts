import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Add each new public route here
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/services/web-development`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/services/ecommerce-solutions`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/services/web-applications`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
