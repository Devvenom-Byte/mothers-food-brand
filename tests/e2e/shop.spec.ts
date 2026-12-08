import { expect, test, type Locator, type Page } from "@playwright/test";
import { products } from "@/data/products";

// Names of the dishes in a category, from the same data the site renders.
const namesIn = (category: "Savoury" | "Sweet") =>
  products.filter((product) => product.category === category).map((product) => product.name);

// Dish names shown on a menu: every card titles its dish with a heading (h2 on the shop, h3
// on the homepage). Cards a tab hides are display: none, so they aren't counted.
const shownDishes = async (page: Page, level: 2 | 3 = 2) =>
  (await page.getByRole("article").getByRole("heading", { level }).allTextContents()).sort();

// Cards rise into view as they scroll onto the screen (globals.css, data-reveal). A test that
// points the mouse at raw coordinates waits for the rise to finish first, or the pointer would
// land where the card is about to leave. (Locator clicks already wait for a still target.)
async function bringIntoView(target: Locator) {
  await target.scrollIntoViewIfNeeded();
  const cell = target.locator("xpath=ancestor-or-self::*[@data-reveal][1]");
  if ((await cell.count()) === 0) return;
  await expect(cell).not.toHaveAttribute("data-reveal-state", "waiting");
  await cell.evaluate((node) => Promise.all(node.getAnimations().map((a) => a.finished)));
}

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

test("shop tabs filter in place and keep the address in step", async ({ page, isMobile }) => {
  await page.goto("/shop");
  // Set on this page only: a full page load would wipe it.
  await page.evaluate(() => ((window as unknown as { samePage: boolean }).samePage = true));

  await page.getByRole("link", { name: "Sweets", exact: true }).click();
  await expect(page).toHaveURL(/\/shop\?category=sweet$/);
  await expect(page.getByRole("link", { name: "Sweets", exact: true })).toHaveAttribute(
    "aria-current",
    "page"
  );
  await expect(page.getByRole("link", { name: "All", exact: true })).not.toHaveAttribute(
    "aria-current"
  );
  expect(await shownDishes(page)).toEqual(namesIn("Sweet").sort());
  expect(await page.evaluate(() => (window as unknown as { samePage?: boolean }).samePage)).toBe(
    true
  );
  // No page load tells screen reader users the menu changed, so the filter says so.
  await expect(page.getByRole("status")).toHaveText(
    `Showing ${namesIn("Sweet").length} dishes in Sweets`
  );

  // The header's Shop link goes to /shop: the tabs follow the address back to All.
  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Shop", exact: true })
    .click();
  await expect(page).toHaveURL(/\/shop$/);
  await expect(page.getByRole("link", { name: "All", exact: true })).toHaveAttribute(
    "aria-current",
    "page"
  );
  await expect(page.getByRole("article")).toHaveCount(products.length);
});

test("browser Back to a filtered shop shows that filter", async ({ page }) => {
  await page.goto("/shop");
  await page.getByRole("link", { name: "Sweets", exact: true }).click();
  await expect(page).toHaveURL(/\/shop\?category=sweet$/);
  await page.getByRole("link", { name: "Tres Leches Cake, View details" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Tres Leches Cake");

  await page.goBack();
  await expect(page).toHaveURL(/\/shop\?category=sweet$/);
  await expect(page.getByRole("link", { name: "Sweets", exact: true })).toHaveAttribute(
    "aria-current",
    "page"
  );
  expect(await shownDishes(page)).toEqual(namesIn("Sweet").sort());
  // A page brought back is shown as it was: no card waits to rise in again.
  await expect(page.locator('[data-reveal-state="waiting"]')).toHaveCount(0);
});

test("homepage tabs filter the menu without leaving the page", async ({ page }) => {
  await page.goto("/");
  const tabs = page.getByRole("group", { name: "Product categories" });
  await expect(tabs.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");

  await tabs.getByRole("button", { name: "Sweets" }).click();
  await expect(tabs.getByRole("button", { name: "Sweets" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await expect(tabs.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false");
  await expect(page).toHaveURL(/\/$/);
  expect(await shownDishes(page, 3)).toEqual(namesIn("Sweet").sort());
});

test("the signature dish shows once, with its sticker, under All and Dishes only", async ({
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

test("every shop card has one link, to its dish page", async ({ page }) => {
  await page.goto("/shop");
  const cards = page.getByRole("article");

  await expect(cards).toHaveCount(products.length);
  for (const product of products) {
    const card = cards.filter({ has: page.getByRole("heading", { name: product.name }) });
    const links = card.getByRole("link");
    await expect(links).toHaveCount(1);
    // The visible cue text is part of the name, so voice control users can say it.
    await expect(links).toHaveAccessibleName(`${product.name}, View details`);
    await expect(links).toHaveAttribute("href", `/shop/${product.id}`);
    await expect(card.getByText("View details")).toBeVisible();
  }
});

const tresLechesCard = (page: Page) =>
  page.getByRole("article").filter({ hasText: "Tres Leches Cake" });

// The card's photo: a spot away from the dish name, under the card's link layer.
const photoOf = (card: Locator) => card.locator('[data-dish-photo="card"]');

test("clicking anywhere on a card opens the dish page", async ({ page }) => {
  await page.goto("/shop");
  // Click the photo, not the dish name: the card's link layer covers it, so a real click there
  // must open the dish page. (A locator click on the photo itself is refused by Playwright for
  // exactly that reason: the link layer is on top.)
  const photo = photoOf(tresLechesCard(page));
  await bringIntoView(photo);
  const box = await photo.boundingBox();
  if (!box) throw new Error("Tres Leches Cake photo not rendered");
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page).toHaveURL(/\/shop\/tres-leches-cake$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Tres Leches Cake");
});

test("opening a dish plays the sheet transition, and Back slides it away", async ({ page }) => {
  await page.goto("/shop");
  // Records every value <html data-page-transition> takes, so the test sees the transition
  // even though it is over in well under a second.
  await page.evaluate(() => {
    const seen: string[] = [];
    (window as unknown as { seenTransitions: string[] }).seenTransitions = seen;
    new MutationObserver(() => {
      const value = document.documentElement.dataset.pageTransition;
      if (value) seen.push(value);
    }).observe(document.documentElement, { attributeFilter: ["data-page-transition"] });
  });
  const seen = () =>
    page.evaluate(() => (window as unknown as { seenTransitions: string[] }).seenTransitions);

  await page.getByRole("link", { name: "Tres Leches Cake, View details" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Tres Leches Cake");
  expect(await seen()).toEqual(["up"]);
  // Cleared afterwards, so later navigations aren't styled by a stale transition.
  await expect(page.locator("html")).not.toHaveAttribute("data-page-transition");

  await page.getByRole("link", { name: "Back to Sweets" }).click();
  await expect(page).toHaveURL(/\/shop\?category=sweet$/);
  await expect(page.locator("html")).not.toHaveAttribute("data-page-transition");
  expect(await seen()).toEqual(["up", "down"]);
  expect(await shownDishes(page)).toEqual(namesIn("Sweet").sort());
  // No card photo keeps the flight name once the photo has landed.
  await expect(page.locator('[data-dish-photo="card"][style*="view-transition-name"]')).toHaveCount(
    0
  );
});

test("double-clicking a card opens the dish page once, without freezing", async ({ page }) => {
  // Counts view transitions: a second one would cut the first short and freeze the screen
  // until it timed out, which the page's HTML alone wouldn't show.
  await page.addInitScript(() => {
    const start = document.startViewTransition.bind(document);
    const counted = window as unknown as { viewTransitions: number };
    counted.viewTransitions = 0;
    document.startViewTransition = (...args: Parameters<typeof start>) => {
      counted.viewTransitions += 1;
      return start(...args);
    };
  });
  await page.goto("/shop");
  await page.getByRole("link", { name: "Tres Leches Cake, View details" }).dblclick();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Tres Leches Cake", {
    timeout: 1200
  });
  await expect(page.locator("html")).not.toHaveAttribute("data-page-transition", {
    timeout: 1200
  });
  expect(
    await page.evaluate(() => (window as unknown as { viewTransitions: number }).viewTransitions)
  ).toBe(1);
});

test("with reduced motion, dish links navigate without any transition", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/shop");
  await page.getByRole("link", { name: "Tres Leches Cake, View details" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Tres Leches Cake");
  await expect(page.locator("html")).not.toHaveAttribute("data-page-transition");
});

test("homepage cards show their cues and open the dish pages", async ({ page }) => {
  await page.goto("/");
  const cards = page.getByRole("article");
  await expect(cards.getByText("View Product").first()).toBeVisible();
  await expect(cards.getByText("Order Now")).toBeVisible();
  await page.getByRole("link", { name: "Mauritian Biryani" }).click();
  await expect(page).toHaveURL(/\/shop\/mauritian-biryani$/);
});

// The press is pure CSS (:active), so these tests hold a pointer down. Playwright's touch
// taps don't hold, so real phones (iPhone Safari above all) are checked by hand at M6.
const style = (element: Locator, property: "transform" | "boxShadow" | "animationName") =>
  element.evaluate((node, name) => getComputedStyle(node)[name], property);

// Holds the pointer down at a point inside the target (default: its centre). The caller lets go.
async function pressDown(page: Page, target: Locator, at?: { x: number; y: number }) {
  await bringIntoView(target);
  const box = await target.boundingBox();
  if (!box) throw new Error("Nothing to press");
  await page.mouse.move(box.x + (at?.x ?? box.width / 2), box.y + (at?.y ?? box.height / 2));
  await page.mouse.down();
}

// The stamp shadow's colour, brand charcoal; a pressed card has none left.
const charcoal = "rgb(42, 33, 27)";

test("pressing a card sinks it into its shadow, then it pops forward (owner picks A, 2B)", async ({
  page
}) => {
  await page.goto("/shop");
  const card = tresLechesCard(page);
  await pressDown(page, photoOf(card));
  await expect.poll(() => style(card, "transform")).toBe("matrix(1, 0, 0, 1, 6, 6)");
  await expect.poll(() => style(card, "boxShadow")).not.toContain(charcoal);

  // Listen before letting go: the pop starts on the click. The name is kept on <html>,
  // which outlives the card once the dish page replaces the menu.
  await card.evaluate((node) =>
    node.addEventListener(
      "animationstart",
      (event) =>
        (document.documentElement.dataset.cardPop = (event as AnimationEvent).animationName),
      { once: true }
    )
  );
  await page.mouse.up();
  await expect
    .poll(() => page.evaluate(() => document.documentElement.dataset.cardPop))
    .toBe("card-pop");
  await expect(page).toHaveURL(/\/shop\/tres-leches-cake$/);
});

for (const edge of ["top", "left"] as const) {
  test(`a click released near a pressed card's ${edge} edge still opens the dish`, async ({
    page
  }) => {
    await page.goto("/shop");
    const card = tresLechesCard(page);
    await bringIntoView(card);
    const box = await card.boundingBox();
    if (!box) throw new Error("No card");
    // The card slides away from this edge while pressed; the click area must follow.
    const at = edge === "top" ? { x: box.width / 2, y: 4 } : { x: 3, y: box.height / 2 };
    await pressDown(page, card, at);
    await page.mouse.up();
    await expect(page).toHaveURL(/\/shop\/tres-leches-cake$/);
  });
}

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the tab pill moves straight to the chosen tab", async ({ page }) => {
    await page.goto("/shop");
    const pill = page
      .getByRole("navigation", { name: "Product categories" })
      .locator(':scope > span[aria-hidden="true"]');
    await page.getByRole("link", { name: "Sweets", exact: true }).click();
    await expect(page).toHaveURL(/\/shop\?category=sweet$/);
    expect(await pill.evaluate((element) => getComputedStyle(element).transitionDuration)).toBe(
      "0s"
    );
  });

  test("a pressed card only drops its shadow, like the buttons", async ({ page }) => {
    await page.goto("/shop");
    const card = tresLechesCard(page);
    await pressDown(page, photoOf(card));
    await expect.poll(() => style(card, "boxShadow")).not.toContain(charcoal);
    expect(await style(card, "transform")).toBe("none");
    await page.mouse.up();
  });
});

test("pressing a category tab dips it", async ({ page }) => {
  await page.goto("/shop");
  const tab = page.getByRole("link", { name: "Sweets", exact: true });
  await pressDown(page, tab);
  await expect.poll(() => style(tab, "transform")).toBe("matrix(1, 0, 0, 1, 0, 2)");
  await page.mouse.up();
  await expect(page).toHaveURL(/\/shop\?category=sweet$/);
});

test("cards lift on hover with a mouse, and stay still on phones", async ({ page, isMobile }) => {
  await page.goto("/shop");
  const card = tresLechesCard(page);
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
