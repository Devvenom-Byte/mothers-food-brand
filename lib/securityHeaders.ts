// Security headers sent with every page (owner-approved 2026-11-21, from the security
// engineer's first pass). Kept here so they can be unit-tested; next.config.ts applies them.

export type Header = { key: string; value: string };

// Content Security Policy: only our own scripts, styles, images and fonts load, nothing can
// frame the site, and forms only post to us.
// - 'unsafe-inline' for scripts: Next.js inlines small boot scripts. The stricter option
//   (nonces) makes every page render on each request; revisit at Phase 5.
// - Dev only: 'unsafe-eval' and ws: for hot reload.
// - Phase 4: add https://checkout.stripe.com to form-action for Stripe Checkout.
export function contentSecurityPolicy(isDev: boolean): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src 'self'${isDev ? " ws:" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'"
  ].join("; ");
}

export function securityHeaders(isDev: boolean): Header[] {
  return [
    { key: "Content-Security-Policy", value: contentSecurityPolicy(isDev) },
    // Browsers only honour this over HTTPS, so it's harmless locally. Add "preload" after launch.
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" }
  ];
}
