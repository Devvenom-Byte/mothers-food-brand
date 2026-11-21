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

test("every shop card shows its allergens and has one link, to its dish page", async ({ page }) => {
  await page.goto("/shop");
  const cards = page.getByRole("article");

  await expect(cards).toHaveCount(products.length);
  await expect(cards.getByText(allergensPendingLabel, { exact: true })).toHaveCount(
    products.filter((product) => product.allergens === null).length
  );
  for (const product of products) {
    const card = cards.filter({ has: page.getByRole("heading", { name: product.name }) });
    const links = card.getByRole("link");
    await expect(links).toHaveCount(1);
    // The visible button text is part of the name, so voice control users can say it.
    await expect(links).toHaveAccessibleName(`${product.name}, View details`);
    await expect(links).toHaveAttribute("href", `/shop/${product.id}`);
    await expect(card.getByText("View details")).toBeVisible();
  }
});

test("clicking anywhere on a card opens the dish page", async ({ page }) => {
  await page.goto("/shop");
  const card = page.getByRole("article").filter({ hasText: "Milk Cake" });
  // Click where the description is, not the dish name: the card's link layer covers it, so
  // a real click there must open the dish page. (A locator click on the description itself
  // is refused by Playwright for exactly that reason: the link layer is on top.)
  const description = card.getByText("milk-based cake");
  await description.scrollIntoViewIfNeeded();
  const box = await description.boundingBox();
  if (!box) throw new Error("Milk Cake description not rendered");
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page).toHaveURL(/\/shop\/milk-cake$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Milk Cake");
});

test("homepage cards keep their buttons and open the dish pages", async ({ page }) => {
  await page.goto("/");
  const cards = page.getByRole("article");
  await expect(cards.getByText("View Product").first()).toBeVisible();
  await expect(cards.getByText("Order Now")).toBeVisible();
  await page.getByRole("link", { name: "Mauritian Biryani" }).click();
  await expect(page).toHaveURL(/\/shop\/mauritian-biryani$/);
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
