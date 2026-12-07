"use client";
import { useState } from "react";
import { trustItems, trustStripLabels } from "@/data/trustItems";
import { cn } from "@/lib/cn";

// The scrolling track repeats the items so one half is always wider than a wide screen.
const repeats = 4;
const loop = Array.from({ length: repeats }, () => trustItems).flat();

// One run of the items with a star after each; the track shows two runs back to back.
function Run() {
  return (
    <div className="flex shrink-0 items-center">
      {loop.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center whitespace-nowrap">
          <span className="px-5">{item.label}</span>
          <span className="text-white/80">★</span>
        </span>
      ))}
    </div>
  );
}

// "Market Stall" style (owner pick, 2026-12-07): the trust items scroll past on a bougainvillea
// band (cream text, 6.3:1). Moving content needs a way to stop it (WCAG 2.2.2), so the strip has
// a pause button. With "reduce motion" on, it shows the items once as a still, wrapped row.
// Screen readers get the plain list, never the repeated track.
export function TrustStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label={trustStripLabels.region}
      className="flex items-center border-b-stall border-brand-charcoal bg-brand-bougainvillea font-body text-lg font-bold text-brand-cream"
    >
      <ul className="sr-only motion-reduce:not-sr-only motion-reduce:flex motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-8 motion-reduce:gap-y-1 motion-reduce:px-4 motion-reduce:py-3">
        {trustItems.map((item) => (
          <li key={item.label}>{item.label}</li>
        ))}
      </ul>

      <div aria-hidden="true" className="flex-1 overflow-hidden py-3 motion-reduce:hidden">
        <div
          className={cn("animate-marquee flex w-max", paused && "[animation-play-state:paused]")}
        >
          <Run />
          <Run />
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? trustStripLabels.play : trustStripLabels.pause}
        className="mx-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-brand-charcoal bg-brand-cream text-brand-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:hidden"
      >
        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2h3v12H4zM9 2h3v12H9z" />}
        </svg>
      </button>
    </section>
  );
}
