import { describe, expect, it } from "vitest";
import { cn } from "@/lib/cn";

describe("cn", () => {
  it("lets a later class override a conflicting earlier one", () => {
    expect(cn("bg-brand-charcoal px-6", "bg-brand-lagoon")).toBe("px-6 bg-brand-lagoon");
  });

  it("treats the custom shadow-soft as a shadow utility", () => {
    expect(cn("shadow-soft", "shadow-lg")).toBe("shadow-lg");
  });

  it("drops falsy values", () => {
    expect(cn("text-sm", false, undefined, null, "font-semibold")).toBe("text-sm font-semibold");
  });
});
