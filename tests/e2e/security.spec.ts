import { expect, test } from "@playwright/test";

// The production server sends the agreed security headers, and the site still works under
// its content policy (no blocked scripts, styles, fonts or images).
test("pages send the security headers and nothing is blocked by the content policy", async ({
  page
}) => {
  const blocked: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" && /Content Security Policy/i.test(message.text())) {
      blocked.push(message.text());
    }
  });

  for (const path of ["/", "/shop", "/shop/mauritian-biryani"]) {
    const response = await page.goto(path);
    const headers = response?.headers() ?? {};
    expect(headers["content-security-policy"], path).toContain("frame-ancestors 'none'");
    expect(headers["x-content-type-options"], path).toBe("nosniff");
    expect(headers["referrer-policy"], path).toBe("strict-origin-when-cross-origin");
    expect(headers["x-powered-by"], path).toBeUndefined();
    // Pre-launch: kept out of search results (lib/searchIndexing.ts).
    expect(headers["x-robots-tag"], path).toBe("noindex, nofollow");
    await expect(page.locator('meta[name="robots"]'), path).toHaveAttribute(
      "content",
      "noindex, nofollow"
    );
    await page.waitForLoadState("networkidle");
  }
  expect(blocked).toEqual([]);
});
