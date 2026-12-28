import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Per-page metadata with its own canonical URL and social tags. */
export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
}: { title?: string; description?: string; path?: string } = {}): Metadata {
  const social = {
    title: title ? `${title} | ${siteConfig.name}` : siteConfig.title,
    description,
  };
  const image = { url: "/og.png", width: 1200, height: 630, alt: siteConfig.title };

  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: { ...social, type: "website", locale: "en_NG", siteName: siteConfig.name, url: path, images: [image] },
    twitter: { ...social, card: "summary_large_image", images: [image.url] },
  };
}
