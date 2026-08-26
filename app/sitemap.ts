import { industries } from "@/content/industries";
import { useCases } from "@/content/use-cases";
import { siteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

const staticPaths = [
  "",
  "/how-it-works",
  "/solutions",
  "/use-cases",
  "/platform",
  "/trust",
  "/request-demo",
  "/contact",
  "/privacy",
  "/legal",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...industries.map((industry) => `/solutions/${industry.slug}`),
    ...useCases.map((useCase) => `/use-cases/${useCase.slug}`),
  ];

  return paths.map((path, index) => ({
    url: new URL(path || "/", siteUrl).toString(),
    lastModified: new Date("2026-08-26T00:00:00Z"),
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : path === "/request-demo" ? 0.9 : 0.7,
  }));
}
