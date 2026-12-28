export const siteConfig = {
  name: "BASH MATRIX",
  title: "BASH MATRIX | Digital Solutions & Web Development",
  description:
    "BASH MATRIX builds modern websites, e-commerce platforms and digital solutions that help businesses grow.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")
  ).replace(/\/$/, ""),
  isProduction: process.env.VERCEL_ENV === "production",
};
