import { absoluteSiteUrl, isIndexable, publicBasePath } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) {
    return {
      rules: [{ userAgent: "*", disallow: `${publicBasePath}/` }],
    };
  }

  return {
    rules: [{ userAgent: "*", allow: `${publicBasePath}/` }],
    sitemap: absoluteSiteUrl("/sitemap.xml"),
  };
}
