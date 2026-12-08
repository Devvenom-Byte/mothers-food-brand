import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";
import { finalCta } from "@/data/finalCta";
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

  it("point at files that exist (matching case), once each, from a free licence or the owner", () => {
    const files = imageCredits.map((credit) => credit.file);
    expect(new Set(files).size).toBe(files.length);
    for (const credit of imageCredits) {
      expect(imageFiles, credit.file).toContain(credit.file);
      // Stock photos must link to their Unsplash page; the owner's own photos have no source.
      if (credit.licence === "Unsplash License") {
        expect(credit.source, credit.file).toMatch(/^https:\/\/unsplash\.com\/photos\//);
      }
    }
  });

  // The owner's photos are taken at home: camera data can hold GPS coordinates, which would
  // publish the address. Strip it before adding a photo (e.g. re-save it with sharp).
  // (Searching for "GPS" itself gives false alarms: some stock files contain those bytes by chance.)
  it("keep location and camera data out of the owner's own photos", () => {
    const markers = ["Exif\0", "http://ns.adobe.com/xap/1.0/", "eXIf"];
    for (const credit of imageCredits) {
      if (credit.licence !== "Owner's own photo") continue;
      const bytes = readFileSync(join(publicDir, credit.file));
      for (const marker of markers) {
        expect(
          bytes.includes(marker),
          `${credit.file} still has ${JSON.stringify(marker)} data`
        ).toBe(false);
      }
    }
  });

  it("credit the homepage's section photos, with matching case", () => {
    const credited = imageCredits.map((credit) => credit.file);
    for (const photo of [heroContent.photo, finalCta.photo]) {
      expect(credited).toContain(photo.src);
    }
  });

  // A stock photo stands in for Mum's food, so it must say "Illustrative photo"; the owner's
  // own photos must not.
  it("label the homepage's stock section photos as illustrative, and only those", () => {
    for (const photo of [heroContent.photo, finalCta.photo]) {
      const credit = imageCredits.find((entry) => entry.file === photo.src);
      expect(photo.illustrative, photo.src).toBe(credit?.licence !== "Owner's own photo");
    }
  });
});
