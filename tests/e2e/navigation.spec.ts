import { expect, test, type Page } from "@playwright/test";
import { trustItems } from "@/data/trustItems";

test("homepage sections appear in the locked order", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("taste of home");
  // The footer's column headings are h2s too; the sections are the ones in <main>.
  const headings = await page
    .getByRole("main")
    .getByRole("heading", { level: 2 })
    .allTextContents();
  // Featured products → How it works → About → Final CTA (CLAUDE.md, "Homepage section order").
  expect(headings).toEqual([
    "Our launch menu favourites",
    "Order in three simple steps",
    expect.stringContaining("Mauritian and Pakistani"),
    "Home cooking, made to order for you"
  ]);
});

test("headings and everyday text use Bricolage Grotesque (owner pick, theme H)", async ({
  page
}) => {
  const fontOf = (locator: ReturnType<typeof page.locator>) =>
    locator.evaluate((element) => getComputedStyle(element).fontFamily);
  // next/font renames the family (e.g. "__Bricolage_Grotesque_1a2b3c").
  const bricolage = /Bricolage[ _]Grotesque/;

  await page.goto("/");
  expect(await fontOf(page.getByRole("heading", { level: 1 }))).toMatch(bricolage);

  await page.goto("/shop/tres-leches-cake");
  const main = page.getByRole("main");
  expect(await fontOf(page.getByRole("heading", { name: "Allergens" }))).toMatch(bricolage);
  expect(await fontOf(main.getByRole("paragraph").first())).toMatch(bricolage);
  expect(await fontOf(page.getByRole("link", { name: "Back to Sweets" }))).toMatch(bricolage);
});

test("the hero shows the owner's palm photo, decorative and unlabelled", async ({ page }) => {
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
  // The owner's own photo, not a stand-in for a dish, so no "Illustrative photo" label.
  await expect(hero.getByText("Illustrative photo", { exact: true })).toHaveCount(0);
});

test("the final call to action labels its stock dish photo as illustrative", async ({ page }) => {
  await page.goto("/");
  const finalCta = page
    .locator("section")
    .filter({ has: page.getByRole("heading", { name: "Home cooking, made to order for you" }) });
  await expect(finalCta.getByText("Illustrative photo", { exact: true })).toBeVisible();
});

// Each word of the headline sits inside its own mask (HeroHeadline). A word left below its
// mask would be invisible, so this checks every word ends up fully inside.
const wordsInPlace = (page: Page) =>
  page.getByRole("heading", { level: 1 }).evaluate(async (heading) => {
    await Promise.all(heading.getAnimations({ subtree: true }).map((a) => a.finished));
    const words = Array.from(heading.querySelectorAll("span.inline-block > span.inline-block"));
    return (
      words.length > 0 &&
      words.every((word) => {
        const box = word.getBoundingClientRect();
        const mask = word.parentElement!.getBoundingClientRect();
        return box.top >= mask.top - 1 && box.bottom <= mask.bottom + 1;
      })
    );
  });

test("the headline's words rise into place", async ({ page }) => {
  await page.goto("/");
  expect(await wordsInPlace(page)).toBe(true);
});

test("with reduced motion the hero stands still and its words show at once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1 });
  expect(await heading.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(
    0
  );
  expect(await wordsInPlace(page)).toBe(true);
});

test("Skip to content shows as a padded button and lands below the header", async ({
  page,
  isMobile
}) => {
  test.skip(isMobile, "Keyboard skipping is checked on desktop");
  await page.goto("/shop/tres-leches-cake");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  expect(
    await skip.evaluate((element) => parseFloat(getComputedStyle(element).paddingLeft))
  ).toBeGreaterThan(0);

  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  const next = page.getByRole("link", { name: "Back to Sweets" });
  await expect(next).toBeFocused();
  // Its whole box sits below the sticky header, so the focus ring can be seen.
  const header = await page.locator("header").first().boundingBox();
  const box = await next.boundingBox();
  if (!header || !box) throw new Error("Header or link not rendered");
  expect(box.y).toBeGreaterThanOrEqual(header.y + header.height);
});

test.describe("trust strip", () => {
  test("its scrolling can be paused and played again (WCAG 2.2.2)", async ({ page }) => {
    await page.goto("/");
    const strip = page.getByRole("region", { name: "Why order from us" });
    const track = strip.locator('[aria-hidden="true"].animate-marquee');
    const playState = () =>
      track.evaluate((element) => getComputedStyle(element).animationPlayState);

    expect(await playState()).toBe("running");
    await strip.getByRole("button", { name: "Pause the scrolling strip" }).click();
    expect(await playState()).toBe("paused");
    await strip.getByRole("button", { name: "Play the scrolling strip" }).click();
    expect(await playState()).toBe("running");
  });

  test("screen readers get each item once, as a list", async ({ page }) => {
    await page.goto("/");
    const items = page.getByRole("region", { name: "Why order from us" }).getByRole("listitem");
    await expect(items).toHaveCount(trustItems.length);
    // Each item in order (the star between items is hidden from screen readers).
    await expect(items).toContainText(trustItems.map((item) => item.label));
  });

  test("with reduced motion it is a still row with no pause button", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const strip = page.getByRole("region", { name: "Why order from us" });
    for (const item of trustItems) {
      await expect(strip.getByRole("listitem").filter({ hasText: item.label })).toBeVisible();
    }
    await expect(strip.getByRole("button")).toHaveCount(0);
    await expect(strip.locator(".animate-marquee")).toBeHidden();
  });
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

  test("stays closed when Back and Forward return to its page", async ({ page }) => {
    await page.goto("/shop");
    await page.getByRole("link", { name: "Mother's Food Brand" }).click();
    await expect(page).toHaveURL(/\/$/);
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator("#mobile-menu")).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL(/\/shop$/);
    await page.goForward();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("#mobile-menu")).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false"
    );
  });

  test("closes after choosing a link", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("#mobile-menu").getByRole("link", { name: "Shop", exact: true }).click();

    await expect(page).toHaveURL(/\/shop$/);
    await expect(page.locator("#mobile-menu")).toBeHidden();
  });
});
