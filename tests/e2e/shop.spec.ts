import { expect, test, type Page } from "@playwright/test";
import { products } from "@/data/products";
import { allergensPendingLabel } from "@/data/allergens";

// Names of the dishes in a category, from the same data the site renders.
const namesIn = (category: "Savoury" | "Sweet") =>
  products.filter((product) => product.category === category).map((product) => product.name);

// Dish names shown on the shop: every card (signature included) titles its dish with an h2.
const shownDishes = async (page: Page) =>
  (await page.getByRole("article").getByRole("heading", { level: 2 }).allTextContents()).sort();

test("hero 'Shop Sweets' opens the shop showing only sweets", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Shop Sweets" }).click();

  await expect(page).toHaveURL(/\/shop\?category=sweet$/);
  await expect(page.getByRole("link", { name: "Sweets", exact: true })).toHaveAttribute(
    "aria-current",
    "page"
  );
  await expect(page.getByRole("article").first()).toBeVisible();
  expect(await shownDishes(page)).toEqual(namesIn("Sweet").sort());
});

test("hero 'Shop Dishes' opens the shop showing only dishes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Shop Dishes" }).click();

  await expect(page).toHaveURL(/\/shop\?category=savoury$/);
  await expect(page.getByRole("article").first()).toBeVisible();
  expect(await shownDishes(page)).toEqual(namesIn("Savoury").sort());
});

test("an unknown category shows the whole menu", async ({ page }) => {
  await page.goto("/shop?category=not-a-category");

  await expect(page.getByRole("link", { name: "All", exact: true })).toHaveAttribute(
    "aria-current",
    "page"
  );
  await expect(page.getByRole("article")).toHaveCount(products.length);
  expect(await shownDishes(page)).toEqual(products.map((product) => product.name).sort());
});

test("the signature dish shows once, as the highlight card, under All and Dishes only", async ({
  page
}) => {
  for (const path of ["/shop", "/shop?category=savoury"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { name: "Mauritian Biryani" })).toHaveCount(1);
    await expect(page.getByText("Signature Dish")).toBeVisible();
  }
  await page.goto("/shop?category=sweet");
  await expect(page.getByRole("heading", { name: "Mauritian Biryani" })).toHaveCount(0);
});

test("every shop card shows its allergens, and none has a button until product pages exist", async ({
  page
}) => {
  await page.goto("/shop");
  const cards = page.getByRole("article");

  await expect(cards).toHaveCount(products.length);
  await expect(cards.getByText(allergensPendingLabel, { exact: true })).toHaveCount(
    products.filter((product) => product.allergens === null).length
  );
  await expect(cards.getByRole("link")).toHaveCount(0);
});

test("homepage cards keep their buttons", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "View Product" }).first()).toBeVisible();
});

test("cards lift on hover with a mouse, and stay still on phones", async ({ page, isMobile }) => {
  await page.goto("/shop");
  const card = page.getByRole("article").filter({ hasText: "Milk Cake" });
  const transform = () => card.evaluate((element) => getComputedStyle(element).transform);

  expect(await transform()).toBe("none");
  await card.hover();
  if (isMobile) {
    // Touch screens report no hover, so the lift must never trigger (a tap would leave it stuck).
    await page.waitForTimeout(300);
    expect(await transform()).toBe("none");
  } else {
    // The bottom-edge jitter fix (hover detected on a still wrapper, see cardHover.ts) isn't
    // tested here: headless browsers don't reproduce the flicker, so such a test passed even
    // on the broken version.
    await expect.poll(transform).not.toBe("none");
  }
});
