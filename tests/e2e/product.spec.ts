import { expect, test } from "@playwright/test";
import { illustrativePhotoLabel, products } from "@/data/products";
import { allergenSection, orderingNote, productFactLabels } from "@/data/productPage";

for (const product of products) {
  test(`${product.name} page shows its facts and written allergen information`, async ({
    page
  }) => {
    await page.goto(`/shop/${product.id}`);
    const main = page.getByRole("main");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(product.name);
    await expect(page).toHaveTitle(new RegExp(`^Homemade ${product.name} \\|`));
    const facts = main.getByRole("definition");
    await expect(facts.getByText(product.servingSize, { exact: true })).toBeVisible();
    await expect(facts.getByText(product.price, { exact: true })).toBeVisible();
    await expect(facts.getByText(product.leadTime, { exact: true })).toBeVisible();
    // Owner pick: "Order ahead", not "Lead time".
    await expect(main.getByRole("term").getByText(productFactLabels.leadTime)).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Allergens" })).toBeVisible();
    if (product.allergens === null) {
      await expect(main.getByText(allergenSection.pending)).toBeVisible();
    }
    await expect(main.getByText(allergenSection.kitchenStatement)).toBeVisible();

    // No ordering until the cart exists (Phase 4), and no price data for search engines
    // while prices are placeholders.
    await expect(main.getByText(orderingNote.title)).toBeVisible();
    await expect(main.getByRole("button")).toHaveCount(0);
    await expect(main.getByRole("link", { name: /order/i })).toHaveCount(0);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);

    // Nothing wider than the screen (phones down to 360px are covered by the mobile project).
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("a dish with a stock photo labels it as illustrative, for sighted and screen reader users", async ({
  page
}) => {
  await page.goto("/shop/mauritian-biryani");
  const main = page.getByRole("main");
  await expect(
    main.getByRole("img", { name: new RegExp(`^${illustrativePhotoLabel}: `) })
  ).toBeVisible();
  await expect(main.getByText(illustrativePhotoLabel, { exact: true })).toBeVisible();
});

test("a dish without a photo shows only its drawing, hidden from screen readers", async ({
  page
}) => {
  // Every dish has a photo today; this runs again as soon as one doesn't.
  const dish = products.find((product) => product.photo === null);
  test.skip(!dish, "Every dish has a photo");
  await page.goto(`/shop/${dish?.id}`);
  const main = page.getByRole("main");
  // An empty figure would be announced with nothing in it.
  await expect(main.getByRole("figure")).toHaveCount(0);
  await expect(main.getByRole("img")).toHaveCount(0);
  await expect(main.getByText(illustrativePhotoLabel)).toHaveCount(0);
});

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`"Back to Dishes" returns to the card that was opened (${reducedMotion} motion)`, async ({
    page
  }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/shop?category=savoury");
    await page.getByRole("link", { name: "Mixed Pakora Box, View details" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mixed Pakora Box");

    await page.getByRole("link", { name: "Back to Dishes" }).click();
    await expect(page).toHaveURL(/\/shop\?category=savoury$/);
    const cardLink = page.getByRole("link", { name: "Mixed Pakora Box, View details" });
    await expect(cardLink).toBeFocused();
    await expect(cardLink).toBeInViewport();
  });
}

test("the dish page only becomes a sliding sheet while a transition runs", async ({ page }) => {
  await page.goto("/shop/tres-leches-cake");
  // The page slides as one piece, and its photo flies to or from the dish's card.
  const names = () =>
    page.evaluate(() => [
      getComputedStyle(document.querySelector("main")!).viewTransitionName,
      getComputedStyle(document.querySelector('[data-dish-photo="page"]')!).viewTransitionName
    ]);
  expect(await names()).toEqual(["none", "none"]);
  await page.evaluate(() => (document.documentElement.dataset.pageTransition = "down"));
  expect(await names()).toEqual(["dish-sheet", "dish-photo"]);
});

test("the biryani page lists the meat choice", async ({ page }) => {
  await page.goto("/shop/mauritian-biryani");
  await expect(page.getByRole("region", { name: "Choose your meat" })).toBeVisible();
  await expect(
    page.getByText("Made with chicken, lamb or beef. Tell us which when you order.")
  ).toBeVisible();
  await expect(page.getByText("Signature Dish")).toBeVisible();
});

test("the back link returns to the dish's own category", async ({ page }) => {
  await page.goto("/shop/tres-leches-cake");
  await page.getByRole("link", { name: "Back to Sweets" }).click();
  await expect(page).toHaveURL(/\/shop\?category=sweet$/);

  await page.goto("/shop/mixed-pakora-box");
  await page.getByRole("link", { name: "Back to Dishes" }).click();
  await expect(page).toHaveURL(/\/shop\?category=savoury$/);
});

test("an unknown dish shows a not-found page with a way back", async ({ page }) => {
  const response = await page.goto("/shop/not-a-dish");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "We couldn't find that dish" })
  ).toBeVisible();
  await page.getByRole("link", { name: "See the full menu" }).click();
  await expect(page).toHaveURL(/\/shop$/);
});

test("a card is one Tab stop with a focus ring around the whole card", async ({
  page,
  isMobile
}) => {
  test.skip(isMobile, "Keyboard focus is checked on desktop");
  await page.goto("/shop");
  const link = page.getByRole("link", { name: "Tres Leches Cake" });
  await link.focus();
  await expect(link).toBeFocused();

  // The ring is drawn by the link's ::after, which covers the card.
  const ring = await link.evaluate((element) => {
    const after = getComputedStyle(element, "::after");
    return { style: after.outlineStyle, width: after.outlineWidth, position: after.position };
  });
  expect(ring).toEqual({ style: "solid", width: "3px", position: "absolute" });

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Chocolate Brownie Box" })).toBeFocused();
});
