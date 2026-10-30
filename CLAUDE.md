# Project: Mother's Food Brand

A real food brand website selling homemade Mauritian and Pakistani food, and a portfolio project.
Stack: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3.

## How we work (autonomous mode)

The owner is the lead and approver. Claude plans, builds, verifies and commits.

1. **Plan** — for each task, post a short plan (files to create or change, approach, open questions). Small, obvious fixes skip straight to building.
2. **Build** — implement the plan following the rules below. Don't stop to ask about choices that have a sensible default; decide, and mention it in the summary.
3. **Verify** — run `npm run check` (typecheck, lint, format check, production build). Fix everything it reports.
4. **Review** — for features, run the reviewers in parallel and fix what they find:
   - `code-reviewer` — every feature
   - `design-reviewer` — any visible UI change
   - `security-backend-reviewer` — forms, API routes, server actions, payments, auth, env vars
5. **Report** — a short summary: what changed, decisions made, anything that needs the owner's call.
6. **Commit** — only after the owner approves ("approve", "yes", "carry on"). One commit per feature, lowercase imperative message (e.g. "add about section").

"Carry on" means: commit the approved work, then start the next task in the current phase.

Owner decides: design and brand choices (colours, layout, copy tone, imagery), new services or dependencies with visible impact, and anything that changes how the site looks or behaves for customers. Present 2–3 options with a recommendation, then wait.

Never without explicit approval: `git push`, deleting files the owner created, installing third-party Claude skills or plugins, adding paid services, or changing the locked decisions below.

## Coding rules

### Architecture

- `app/` pages (App Router) · `components/` reusable UI · `data/` all content and product data · `lib/` helpers · `public/` static assets
- Never hardcode content in components — it lives in `/data` and is passed in or imported
- One job per component; if one passes ~80 lines, split it
- Anything used twice becomes a component
- Server Components by default; add `"use client"` only for hooks or browser APIs

### TypeScript and React

- Type every prop and data shape; no `any`
- `const` over `let`, never `var`; destructure props
- Keep state minimal and local; never mutate state
- `next/link` for internal links, `next/image` for real images

### Styling

- Tailwind only — no inline styles; plain CSS only in `app/globals.css` for keyframes
- Use `cn()` from `lib/cn.ts` (clsx + tailwind-merge) for conditional or overridable classes
- Mobile-first (`sm:` → `md:` → `lg:`); use Tailwind's spacing scale
- Colours come from `brand.*` tokens in `tailwind.config.ts` — no raw hex values except one-off decorative effects (e.g. the hero sun)
- Prettier with the Tailwind plugin sorts classes — run `npm run format`, don't hand-order

### Accessibility

- WCAG AA contrast; decorative elements get `aria-hidden`; semantic HTML; visible focus states; no skipped heading levels

### Honesty

- Never invent library APIs; if unsure, check the docs or say so
- Flag tradeoffs and anything that could break in production

## Locked decisions

### Homepage section order

1. Hero
2. Trust strip
3. Featured products
4. How ordering works
5. About
6. Final CTA

### Brand tokens

`turmeric` #B45309 (primary CTA fills with white text — 5:1; use `spice` for small text on cream) · `fresh` #4D7A35 (secondary CTA fills with white text — 4.9:1) · `charcoal` #2a211b (text, dark sections) · `spice` #8d3d23 (small accent text, eyebrows) · `cream` #f7f1e8 · `sand` #ead8bf · `clay` · `leaf` · `sky` / `sunset` / `coral` (tropical gradient) · `lagoon` (reserved)

## Project phases

- Phase 1: Brand direction + scaffold ✅
- Phase 2: Homepage UI refinement ← current
- Phase 3: Shop + product pages
- Phase 4: Cart + checkout
- Phase 5: GitHub + deployment
- Phase 6: Admin + improvements
- Phase 7: Mobile app

## Known follow-ups

- Hero background photo and real palm artwork (Phase 6 TODOs in `HeroSection.tsx`)
- Unused powder-splash CSS in `globals.css` can be removed
- Product links go to `/shop` until product detail pages exist (Phase 3)
