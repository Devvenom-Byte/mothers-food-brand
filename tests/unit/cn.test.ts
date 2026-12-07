import { describe, expect, it } from "vitest";
import { cn } from "@/lib/cn";

describe("cn", () => {
  it("lets a later class override a conflicting earlier one", () => {
    expect(cn("bg-brand-charcoal px-6", "bg-brand-lagoon")).toBe("px-6 bg-brand-lagoon");
  });

  it("treats the custom shadow-soft as a shadow utility", () => {
    expect(cn("shadow-soft", "shadow-lg")).toBe("shadow-lg");
  });

  it("treats the stamp shadows and stall border as their own utilities", () => {
    expect(cn("shadow-stamp-sm", "shadow-none")).toBe("shadow-none");
    expect(cn("border-2", "border-stall")).toBe("border-stall");
    for (const side of ["border-y-stall", "border-t-stall", "border-b-stall"]) {
      expect(cn(side, "border-brand-charcoal")).toBe(`${side} border-brand-charcoal`);
    }
  });

  it("drops falsy values", () => {
    expect(cn("text-sm", false, undefined, null, "font-semibold")).toBe("text-sm font-semibold");
  });
});
