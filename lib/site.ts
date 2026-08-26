import { publicBasePath, withBasePath } from "@/lib/routing";

const fallbackSiteOrigin = "https://example.com";
const configuredSiteOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const resolvedOrigin = new URL(configuredSiteOrigin || fallbackSiteOrigin).origin;

export const siteOrigin = new URL(resolvedOrigin);
export const siteUrl = new URL(withBasePath("/"), siteOrigin);

export function absoluteSiteUrl(path = "/") {
  return new URL(withBasePath(path), siteOrigin).toString();
}

export const isIndexable =
  process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true" &&
  Boolean(configuredSiteOrigin) &&
  siteOrigin.hostname !== "example.com";

export const siteName = "Signy";

export const siteDescription =
  "Explore how Signy can fit into document-signing workflows across different organizational contexts.";

export { publicBasePath };
