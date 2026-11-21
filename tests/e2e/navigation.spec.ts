import { expect, test } from "@playwright/test";

test("homepage sections appear in the locked order", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("taste of home");
  const headings = await page.getByRole("heading", { level: 2 }).allTextContents();
  // Featured products → How it works → About → Final CTA (CLAUDE.md, "Homepage section order").
  expect(headings).toEqual([
    "Our launch menu favourites",
    "Order in three simple steps",
    expect.stringContaining("Mauritian and Pakistani"),
    "Home cooking, made to order for you"
  ]);
});

test("the hero headline uses the marker lettering (owner pick)", async ({ page }) => {
  await page.goto("/");
  const font = await page
    .getByRole("heading", { level: 1 })
    .evaluate((element) => getComputedStyle(element).fontFamily);
  expect(font).toContain("Permanent Marker");
});

test.describe("mobile menu", () => {
  test.skip(({ isMobile }) => !isMobile, "The menu button only shows below the md breakpoint");

  test("opens, closes with Escape and returns focus to the button", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    const panel = page.locator("#mobile-menu");

    await toggle.click();
    await expect(panel).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true"
    );

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("closes after choosing a link", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("#mobile-menu").getByRole("link", { name: "Shop", exact: true }).click();

    await expect(page).toHaveURL(/\/shop$/);
    await expect(page.locator("#mobile-menu")).toBeHidden();
  });
});
