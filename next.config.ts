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
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // Marketing assets are already compressed WebP files. Serving them directly
    // keeps image delivery simple and avoids routing them back through the
    // runtime image optimizer behind the /marketing reverse-proxy base path.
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
