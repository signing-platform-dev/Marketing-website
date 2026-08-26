import { isIndexable, siteDescription, siteName, siteUrl } from "@/lib/site";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Signy — Signing that fits the way your organization works",
    template: "%s | Signy",
  },
  description: siteDescription,
  applicationName: siteName,
  openGraph: {
    type: "website",
    siteName,
    title: "Signy — Signing that fits the way your organization works",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "Signy — Signing that fits the way your organization works",
    description: siteDescription,
  },
  robots: {
    index: isIndexable,
    follow: isIndexable,
    googleBot: {
      index: isIndexable,
      follow: isIndexable,
    },
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl.toString(),
  description: siteDescription,
};

const accessibleTheme = {
  "--signy-accent-strong": "#8f6009",
} as React.CSSProperties;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={accessibleTheme}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
