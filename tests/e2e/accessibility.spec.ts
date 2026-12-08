import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Automated WCAG 2.1 A/AA scan of every page. It catches roughly a third of
// accessibility problems (contrast, labels, landmarks, heading order); keyboard
// and screen-reader checks still need a human at review milestones.
const pages = [
  "/",
  "/shop",
  "/shop?category=sweet",
  "/shop/mauritian-biryani",
  "/shop/tres-leches-cake",
  "/shop/not-a-dish",
  "/about",
  "/contact"
];

// With motion on, the homepage has parts reduced motion hides: the scrolling trust strip and
// its pause button. Scrolled through first, so every section has risen into view.
test("/ with motion on has no detectable WCAG A/AA violations", async ({ page }) => {
  await page.goto("/");
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= height; y += 400) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(60);
  }
  await expect(page.locator('[data-reveal-state="waiting"]')).toHaveCount(0);
  await page.waitForTimeout(800);

  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(violations.map(({ id, nodes }) => ({ id, count: nodes.length }))).toEqual([]);
});

for (const path of pages) {
  test(`${path} has no detectable WCAG A/AA violations`, async ({ page }) => {
    // Reduced motion shows the whole page at once. Otherwise content below the screen waits,
    // invisible, to rise in as it is scrolled to, and axe skips invisible text.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);

    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    const summary = violations.map(({ id, help, nodes }) => ({
      id,
      help,
      targets: nodes.map((node) => node.target.join(" "))
    }));
    expect(summary).toEqual([]);
  });

  // Not WCAG failures on their own, but screen reader users move around a page by its
  // headings: one h1, and no level skipped on the way down.
  test(`${path} has one h1 and no skipped heading levels`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page })
      .withRules(["page-has-heading-one", "heading-order"])
      .analyze();
    expect(violations.map(({ id, nodes }) => ({ id, count: nodes.length }))).toEqual([]);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  });
}
