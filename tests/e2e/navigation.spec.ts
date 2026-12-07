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

test("headings use the marker lettering and everyday text uses Kalam (owner picks)", async ({
  page
}) => {
  const fontOf = (locator: ReturnType<typeof page.locator>) =>
    locator.evaluate((element) => getComputedStyle(element).fontFamily);

  await page.goto("/");
  expect(await fontOf(page.getByRole("heading", { level: 1 }))).toContain("Permanent Marker");

  await page.goto("/shop/tres-leches-cake");
  const main = page.getByRole("main");
  expect(await fontOf(page.getByRole("heading", { name: "Allergens" }))).toContain(
    "Permanent Marker"
  );
  expect(await fontOf(main.getByRole("paragraph").first())).toContain("Kalam");
  expect(await fontOf(page.getByRole("link", { name: "Back to Sweets" }))).toContain("Kalam");
});

test.describe("mobile menu", () => {
  test.skip(({ isMobile }) => !isMobile, "The menu button only shows below the md breakpoint");

  test("closes when tapping outside it", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const panel = page.locator("#mobile-menu");
    await expect(panel).toBeVisible();
    await page.mouse.click(10, 700);
    await expect(panel).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false"
    );
  });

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
