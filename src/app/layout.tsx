import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "BASH MATRIX | Digital Solutions & Web Development",
    template: "%s | BASH MATRIX",
  },

  description:
    "BASH MATRIX builds modern websites, e-commerce platforms and digital solutions that help businesses grow.",

  applicationName: "BASH MATRIX",

  keywords: [
    "BASH MATRIX",
    "web development",
    "website design",
    "e-commerce development",
    "web applications",
    "digital solutions",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: "BASH MATRIX",
    title: "BASH MATRIX | Digital Solutions & Web Development",
    description:
      "Modern websites and digital solutions built for ambitious businesses.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "BASH MATRIX - Digital Solutions & Web Development",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "BASH MATRIX | Digital Solutions & Web Development",
    description:
      "Modern websites and digital solutions built for ambitious businesses.",
    images: ["/opengraph-image.png"],
  },

  robots: {
    index: process.env.VERCEL_ENV === "production",
    follow: process.env.VERCEL_ENV === "production",
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
