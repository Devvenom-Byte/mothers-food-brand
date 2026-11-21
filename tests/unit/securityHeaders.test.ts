import { describe, expect, it } from "vitest";
import { contentSecurityPolicy, securityHeaders } from "@/lib/securityHeaders";

describe("security headers", () => {
  it("block framing, sniffing and outside scripts in production", () => {
    const csp = contentSecurityPolicy(false);
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("default-src 'self'");
    expect(csp).not.toContain("unsafe-eval");
    expect(csp).not.toContain("ws:");
  });

  it("only loosen the policy for the dev server", () => {
    expect(contentSecurityPolicy(true)).toContain("'unsafe-eval'");
  });

  it("include every agreed header", () => {
    const keys = securityHeaders(false).map((header) => header.key);
    expect(keys).toEqual([
      "Content-Security-Policy",
      "Strict-Transport-Security",
      "X-Content-Type-Options",
      "Referrer-Policy",
      "Permissions-Policy"
    ]);
  });
});
