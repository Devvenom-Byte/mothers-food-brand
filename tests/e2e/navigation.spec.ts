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

test("the hero shows the owner's palm photo behind a night fade (owner pick A)", async ({
  page
}) => {
  await page.goto("/");
  const hero = page.locator("section").filter({ has: page.getByRole("heading", { level: 1 }) });

  // next/image serves it through /_next/image, which keeps the file name in the URL.
  const photo = hero.locator('img[src*="night-palms-mauritius"]');
  await expect(photo).toHaveAttribute("alt", "");
  await expect
    .poll(() =>
      photo.evaluate((image: HTMLImageElement) => (image.complete ? image.naturalWidth : 0))
    )
    .toBeGreaterThan(0);

  // Without the fade the cream headline would sit straight on the bright palms.
  const fade = hero.locator(':scope > div[aria-hidden="true"]');
  expect(await fade.evaluate((element) => getComputedStyle(element).backgroundImage)).toContain(
    "linear-gradient"
  );
});

test("the hero's words stay on top of the photo with reduced motion", async ({ page }) => {
  // The entrance animation's transform lifts the words above the photo on its own; without it
  // (reduced motion), only the photo's -z-10 keeps them on top.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const target of [
    page.getByRole("heading", { level: 1 }),
    page.getByRole("link", { name: "Shop Sweets" })
  ]) {
    const onTop = await target.evaluate((element) => {
      const box = element.getBoundingClientRect();
      const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
      return hit !== null && element.contains(hit);
    });
    expect(onTop).toBe(true);
  }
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
