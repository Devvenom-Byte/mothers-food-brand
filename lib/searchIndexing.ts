import type { Metadata } from "next";
import type { Header } from "./securityHeaders";

// Pre-launch preview (owner-approved 2026-12-07): prices and allergens are still placeholders,
// so every page asks search engines not to index it. People with the link can still visit.
// At launch (Phase 5, custom domain), set this to true: the meta tag and header both go away.
export const searchIndexingAllowed = false;

// Read by app/layout.tsx; Next.js renders it as <meta name="robots" content="noindex, nofollow">.
export const robotsMetadata: Metadata["robots"] = searchIndexingAllowed
  ? undefined
  : { index: false, follow: false };

// Applied by next.config.ts, so files without HTML (images, fonts) carry the same instruction.
export const robotsHeaders: Header[] = searchIndexingAllowed
  ? []
  : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
