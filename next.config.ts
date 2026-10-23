import type { NextConfig } from "next";
import { publicBasePath } from "./lib/routing";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  basePath: publicBasePath,
  // Vercel uses the Next.js build adapter. Next.js 16.3.x fails if the adapter
  // and "standalone" output are enabled together; EC2 still needs standalone.
  output: process.env.VERCEL ? undefined : "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // These WebP assets are already optimized. Serving them directly avoids
    // blank optimizer responses behind the /marketing reverse proxy.
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
