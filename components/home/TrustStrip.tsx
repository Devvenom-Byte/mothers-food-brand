"use client";
import { useState } from "react";
import { clsx } from "clsx";
import { trustItems, trustStripLabels } from "@/data/trustItems";
import { focusRing } from "@/components/ui/focusRing";

// The track repeats the items so one half is always wider than a wide screen.
const repeats = 2;
const loop = Array.from({ length: repeats }, () => trustItems).flat();

// One run of the items with a star after each; the track shows two runs back to back.
function Run() {
  return (
    <div className="flex shrink-0 items-center">
      {loop.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center whitespace-nowrap">
          <span className="pl-4 pr-5">{item.label}</span>
          <span>✺</span>
        </span>
      ))}
    </div>
  );
}

// Theme H "Bold" (owner pick, 2026-12-08): the trust items scroll past in capitals on a tilted
// saffron band that overlaps the hero (charcoal on saffron 9.8:1). Moving content needs a way to
// stop it (WCAG 2.2.2), so the strip has a pause button. With "reduce motion" on, it shows the
// items once as a still, wrapped row. Screen readers get the plain list, never the repeated track.
// The band is wider than the screen; the homepage's <main> clips the overhang.
export function TrustStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label={trustStripLabels.region} className="relative z-[2] -mx-6 -mt-10 -rotate-2">
      <div className="flex items-center overflow-hidden border-y-stall border-brand-charcoal bg-brand-saffron py-3.5 text-[clamp(1.25rem,2.6vw,1.875rem)] font-extrabold uppercase text-brand-charcoal">
        <ul className="sr-only motion-reduce:not-sr-only motion-reduce:flex motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-4 motion-reduce:gap-y-1 motion-reduce:px-10 motion-reduce:text-center">
          {/* A star before every item, like a bullet, so a wrapped line never starts with a
              stray one. */}
          {trustItems.map((item) => (
            <li key={item.label} className="flex items-center gap-x-3">
              <span aria-hidden="true">✺</span>
              {item.label}
            </li>
          ))}
        </ul>

        {/* The text grows with the screen, so wider screens get a longer loop: about 45px a
            second at every size. */}
        <div
          aria-hidden="true"
          className={clsx(
            "flex w-max shrink-0 animate-marquee motion-reduce:hidden md:[animation-duration:72s] lg:[animation-duration:85s]",
            paused && "[animation-play-state:paused]"
          )}
        >
          <Run />
          <Run />
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? trustStripLabels.play : trustStripLabels.pause}
        className={clsx(
          "absolute right-10 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-stall border-brand-charcoal bg-brand-cream text-brand-charcoal shadow-stamp-sm motion-reduce:hidden",
          focusRing
        )}
      >
        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2h3v12H4zM9 2h3v12H9z" />}
        </svg>
      </button>
    </section>
  );
}
