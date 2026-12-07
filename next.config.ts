import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { robotsHeaders } from "./lib/searchIndexing";
import { securityHeaders } from "./lib/securityHeaders";

export default function nextConfig(phase: string): NextConfig {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    reactStrictMode: true,
    // Don't advertise the framework in an "X-Powered-By" header.
    poweredByHeader: false,
    // The dev server gets its own output folder, so `npm run build` (run by `npm run check`)
    // can't overwrite the files a running dev server is serving.
    distDir: isDev ? ".next-dev" : ".next",
    async headers() {
      return [{ source: "/:path*", headers: [...securityHeaders(isDev), ...robotsHeaders] }];
    }
  };
}
