import { expect, test } from "@playwright/test";

// The axe scan can't measure text on gradients or see-through bars, which is how the header's
// white text on the sky-blue page top (about 2.5:1) slipped through. This measures it directly:
// the header's own colour laid over the page colour behind it, against white text.

type Rgba = [number, number, number, number];

const parse = (css: string): Rgba => {
  const [r, g, b, a = 1] = (css.match(/[\d.]+/g) ?? []).map(Number);
  return [r, g, b, a];
};

const luminance = ([r, g, b]: Rgba) => {
  const channel = (value: number) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};

for (const path of ["/shop", "/shop/milk-cake", "/about", "/contact"]) {
  test(`${path}: header text is readable before scrolling`, async ({ page }) => {
    await page.goto(path);
    const header = page.locator("header").first();
    // Let the colour transition finish.
    await page.waitForTimeout(400);
    const [bar, behind] = await header.evaluate((element) => [
      getComputedStyle(element).backgroundColor,
      getComputedStyle(document.body).backgroundColor
    ]);

    const [r, g, b, a] = parse(bar);
    const [br, bg, bb] = parse(behind);
    const shown: Rgba = [r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a), 1];
    const contrast = 1.05 / (luminance(shown) + 0.05);

    expect(contrast, `white on ${bar} over ${behind}`).toBeGreaterThanOrEqual(4.5);
  });
}
