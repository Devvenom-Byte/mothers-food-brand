---
name: code-standards
description: Engineering standards for this codebase — clean, professional, scalable React/Next.js/TypeScript/Tailwind code. Use whenever writing, refactoring or reviewing code in this repo.
---

# Code standards

CLAUDE.md holds the architecture map and locked decisions. This skill is the "how" for writing code a senior engineer would approve on first read.

## Before writing

- Read the files you will touch and their neighbours. Match existing patterns before inventing new ones.
- Search for an existing component, helper, type or token first (`components/ui`, `lib/`, `data/`, `tailwind.config.ts`).
- If a change spreads across many files, consider whether a shared piece belongs one level lower.

## Structure

- **Pages compose, components render, data informs.** `app/` routes assemble sections; `components/` hold markup; `data/` holds every customer-facing string, link and list.
- **One job per component**, roughly 80 lines max. Split sub-parts into their own files when a file grows.
- **Feature folders:** `components/<area>/` (home, products, shop, cart…). Only truly generic pieces go in `ui/`.
- **Server Components by default.** Add `"use client"` only for state, effects or browser APIs, and keep client components small: anything they import ships to the browser.
- **Shared shapes** go in `lib/types.ts`; data-specific types live beside their data.

## TypeScript

- Type every prop and data shape. No `any`; use `unknown` and narrow it.
- Model "maybe missing" honestly (`T | null`) and make invalid states unrepresentable (e.g. a photo type that requires alt text).
- Derive types from data where possible (`keyof typeof variantStyles`) so they can't drift.

## React

- Destructure props; `const` only; never mutate state.
- Avoid setState inside effects; prefer derived values, event handlers, or a `key` to reset a component.
- Every effect that subscribes (listeners, timers) returns a cleanup.
- Lists need stable keys from data (ids, slugs), not array indexes, unless the list never changes.

## Styling

- Tailwind classes only; no inline styles. Plain CSS only for keyframes in `app/globals.css`.
- Colours only from `brand.*` tokens. Add a token rather than a raw hex.
- Conditional or overridable classes go through `cn()`.
- Repeated class bundles become a component or a variant: `Button` variants and sizes, `Container`, `Pill`.
- Run `npm run format`; Prettier sorts classes.

## Images

- **Self-host** every image in `public/images/`; never hotlink a stock site (no `remotePatterns` needed).
- **Licence first.** Stock images come only from free-licence sources (Unsplash License, Pexels). Unsplash+ looks free but is paid; check each photo page.
- **Stock food photos** only while Mum's own are missing (owner-approved 2026-12-07): set `illustrative: true` so the site labels them "Illustrative photo", and never use a shot showing ingredients or extras the dish may not have (nuts, cheese, side dishes, watermarks). A dish with no suitable photo shows its drawing.
- **Credit every file** in `data/imageCredits.ts` (source, photographer, licence, date). The unit test fails on uncredited files and on letter-case mismatches (the live server is case-sensitive).
- **`next/image` always.** Decorative: `alt=""`. Meaningful: alt that describes it. Only the hero image gets `priority`; size every image with accurate `sizes`.
- **Text over photos:** measure contrast against the brightest pixel behind the text at 360, 390 and 1440px wide, and in phone landscape. Wrapping moves the text, so a pass at one width proves nothing about another.

## Accessibility (part of "done")

- Semantic elements; one `h1` per page and no skipped levels.
- WCAG AA contrast: 4.5:1 for text, 3:1 for large text and UI boundaries. Check it, don't guess.
- Visible focus on everything interactive. Tap targets at least 44px, inline text links included (e.g. a back link: `py-3 -my-3` adds height without adding space).
- Label in name (WCAG 2.5.3): a control's accessible name contains its visible text, so voice-control users can say what they see. Whole-card links (`components/products/CardLink.tsx`) put the button text in the link's `aria-label`.
- Decorative graphics get `aria-hidden`. Toggles expose `aria-expanded` / `aria-controls`.
- Respect `prefers-reduced-motion`.

## Comments

- Explain **why**, not what. Delete comments that restate the code.
- TODOs carry an owner or phase: `TODO (Phase 3): …`, `TODO (owner): …`.

## Tests

- **Unit tests** (Vitest, `tests/unit/*.test.ts`, `npm run test`): plain logic in `lib/` and content rules in `/data` that TypeScript can't enforce (unique ids, links that match their category). Logic that needs a test lives in `lib/` as a pure function, not inside a page.
- **Browser tests** (Playwright, `tests/e2e/*.spec.ts`, `npm run test:e2e`): what a customer does, run against the production build at desktop and mobile sizes, plus an axe WCAG scan of every page. A new page gets added to `accessibility.spec.ts`.
- Query by role and visible text (`getByRole("link", { name: "Shop Sweets" })`), the way a person finds things, not by CSS classes.
- Test behaviour, not markup: a restyle shouldn't break a test; a broken feature should.
- Every new feature adds tests for its main path. Every bug fix adds the test that would have caught it.
- Prove a new behaviour test can fail: break the feature briefly (remove the class, loosen the rule), rebuild, watch the test go red, then restore. Twice in M2/M3 a test passed against broken code.
- Make interactions real: scroll an element into view before clicking by coordinates (an off-screen `page.mouse.click` silently hits nothing). If headless browsers can't reproduce a bug (e.g. hover flicker), don't keep a test that passes either way; leave a comment saying why it isn't tested.

## Definition of done

1. `npm run check` passes (typecheck, lint, format, unit tests, build, browser tests).
2. `npm run audit` passes when dependencies changed (see the `security` skill).
3. You've read your own `git diff`: no debug code, dead code, or stray files.
4. Reviewers ran per `/feature`, and valid findings are fixed.
5. No visible change ships without owner approval.
