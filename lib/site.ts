const fallbackSiteUrl = "https://example.com";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = new URL(configuredSiteUrl || fallbackSiteUrl);

export const isIndexable =
  process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true" && siteUrl.hostname !== "example.com";

export const siteName = "Signy";

export const siteDescription =
  "Explore how Signy can fit into document-signing workflows across different organizational contexts.";
