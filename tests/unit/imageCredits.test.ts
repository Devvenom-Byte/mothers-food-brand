import { existsSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";
import { heroContent } from "@/data/hero";
import { imageCredits } from "@/data/imageCredits";

const publicDir = join(process.cwd(), "public");
const imagesDir = join(publicDir, "images");
const osJunk = /^(\..*|Thumbs\.db|desktop\.ini)$/i;

// Every image under public/images as a site path ("/images/..."), with its exact letter case:
// Windows ignores case but the live (Linux) server doesn't, so "Hero.jpg" ≠ "hero.jpg" there.
const imageFiles = existsSync(imagesDir)
  ? readdirSync(imagesDir, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && !osJunk.test(entry.name))
      .map(
        (entry) =>
          "/" + relative(publicDir, join(entry.parentPath, entry.name)).split(sep).join("/")
      )
  : [];

describe("image credits", () => {
  it("cover every image in public/images", () => {
    const credited = new Set(imageCredits.map((credit) => credit.file));
    for (const file of imageFiles) {
      expect(credited.has(file), `${file} has no entry in data/imageCredits.ts`).toBe(true);
    }
  });

  it("point at files that exist (matching case), once each, from a free-licence source", () => {
    const files = imageCredits.map((credit) => credit.file);
    expect(new Set(files).size).toBe(files.length);
    for (const credit of imageCredits) {
      expect(imageFiles, credit.file).toContain(credit.file);
      expect(credit.source, credit.file).toMatch(/^https:\/\/unsplash\.com\/photos\//);
    }
  });
});

describe("hero background image", () => {
  it("is either unset or a credited file", () => {
    const { backgroundImage } = heroContent;
    if (backgroundImage !== null) expect(imageFiles).toContain(backgroundImage);
  });
});
