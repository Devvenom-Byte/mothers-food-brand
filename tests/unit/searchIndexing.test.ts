import { describe, expect, it } from "vitest";
import { robotsHeaders, robotsMetadata, searchIndexingAllowed } from "@/lib/searchIndexing";

// Placeholder prices and allergens must not reach search results before launch.
// A deliberate gate: at launch, update these tests together with the flag in lib/searchIndexing.ts.
describe("search indexing (pre-launch)", () => {
  it("is switched off until launch", () => {
    expect(searchIndexingAllowed).toBe(false);
  });

  it("asks search engines not to index pages or follow links", () => {
    expect(robotsMetadata).toEqual({ index: false, follow: false });
    expect(robotsHeaders).toEqual([{ key: "X-Robots-Tag", value: "noindex, nofollow" }]);
  });
});
