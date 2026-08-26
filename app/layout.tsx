import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Signy — Signing that fits the way your organization works",
    template: "%s | Signy",
  },
  description:
    "See how Signy helps organizations move documents from ready-to-sign to completed, auditable records across supported signing workflows.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
