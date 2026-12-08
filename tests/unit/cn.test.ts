import { describe, expect, it } from "vitest";
import { cn } from "@/lib/cn";

describe("cn", () => {
  it("lets a later class override a conflicting earlier one", () => {
    expect(cn("bg-brand-charcoal px-6", "bg-brand-chilli")).toBe("px-6 bg-brand-chilli");
  });

  it("treats the stamp shadows and stall border as their own utilities", () => {
    expect(cn("shadow-stamp-sm", "shadow-none")).toBe("shadow-none");
    expect(cn("shadow-stamp-md", "shadow-stamp-chilli-md")).toBe("shadow-stamp-chilli-md");
    expect(cn("border-2", "border-stall")).toBe("border-stall");
    for (const side of ["border-y-stall", "border-t-stall", "border-b-stall"]) {
      expect(cn(side, "border-brand-charcoal")).toBe(`${side} border-brand-charcoal`);
    }
  });

  it("treats the card and panel radii as radius utilities", () => {
    expect(cn("rounded-card", "rounded-2xl")).toBe("rounded-2xl");
  });

  it("drops falsy values", () => {
    expect(cn("text-sm", false, undefined, null, "font-semibold")).toBe("text-sm font-semibold");
  });
});
