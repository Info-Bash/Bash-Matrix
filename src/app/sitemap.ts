import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Add each new public route here
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteConfig.url, changeFrequency: "monthly", priority: 1 }];
}
