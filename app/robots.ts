import { absoluteSiteUrl, isIndexable, publicBasePath } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const crawlRoot = publicBasePath || "/";

  if (!isIndexable) {
    return {
      rules: [{ userAgent: "*", disallow: crawlRoot }],
    };
  }

  return {
    rules: [{ userAgent: "*", allow: crawlRoot, disallow: ["/api/"] }],
    sitemap: absoluteSiteUrl("/sitemap.xml"),
  };
}
