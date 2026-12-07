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

for (const path of pages) {
  test(`${path} has no detectable WCAG A/AA violations`, async ({ page }) => {
    await page.goto(path);
    // Let entrance animations finish so contrast is measured on final colours.
    await page.waitForTimeout(1000);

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
}
