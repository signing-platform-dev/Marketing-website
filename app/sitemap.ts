import { industries } from "@/content/industries";
import { useCases } from "@/content/use-cases";
import { absoluteSiteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

const staticPaths = [
  "",
  "/demo",
  "/how-it-works",
  "/solutions",
  "/use-cases",
  "/platform",
  "/trust",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...industries.map((industry) => `/solutions/${industry.slug}`),
    ...useCases.map((useCase) => `/use-cases/${useCase.slug}`),
  ];

  return paths.map((path, index) => ({
    url: absoluteSiteUrl(path || "/"),
    lastModified: new Date("2026-10-23T00:00:00Z"),
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : path === "/demo" ? 0.95 : 0.7,
  }));
}
