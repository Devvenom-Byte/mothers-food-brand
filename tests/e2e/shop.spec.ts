import { expect, test, type Page } from "@playwright/test";

// The category label shown on every product card ("Savoury" or "Sweet").
const cardCategories = (page: Page) => page.locator("main article > span:first-child");

test("hero 'Shop Sweets' opens the shop showing only sweets", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Shop Sweets" }).click();

  await expect(page).toHaveURL(/\/shop\?category=sweet$/);
  await expect(page.getByRole("link", { name: "Sweets", exact: true })).toHaveAttribute(
    "aria-current",
    "page"
  );
  await expect(cardCategories(page).first()).toBeVisible();
  for (const label of await cardCategories(page).allTextContents()) expect(label).toBe("Sweet");
});

test("hero 'Shop Dishes' opens the shop showing only dishes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Shop Dishes" }).click();

  await expect(page).toHaveURL(/\/shop\?category=savoury$/);
  await expect(cardCategories(page).first()).toBeVisible();
  for (const label of await cardCategories(page).allTextContents()) expect(label).toBe("Savoury");
});

test("an unknown category shows the whole menu", async ({ page }) => {
  await page.goto("/shop?category=not-a-category");

  await expect(page.getByRole("link", { name: "All", exact: true })).toHaveAttribute(
    "aria-current",
    "page"
  );
  const labels = await cardCategories(page).allTextContents();
  expect(labels).toContain("Sweet");
  expect(labels).toContain("Savoury");
});
