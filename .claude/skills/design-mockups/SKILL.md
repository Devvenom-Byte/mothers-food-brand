---
name: design-mockups
description: Present design choices to the owner as visual mockups — 2–3 options side by side on a private page — instead of describing them in text. Use whenever a decision involves colour, layout, typography, imagery, or how something looks.
---

# Design mockups

The owner decides design. They choose from things they can **see**, not from hex codes or descriptions.

## When

Any decision about colour, layout, spacing rhythm, typography, imagery, iconography, or a new visual component. Copy-only choices can stay as text options.

## How

1. **Prepare 2–3 genuinely different options**, each fitting the brand (CLAUDE.md tokens, home-orders business, warm Mauritian and Pakistani feel). Mark one as recommended, with a one-line reason.
2. **Render each option in context, not in isolation.** Use the site's real backgrounds (hero gradient, linen and ivory sections, cards), its real fonts (Playfair Display, Manrope) and real content (actual product names and copy). Show the current version alongside as a reference. For layout or imagery choices, show a desktop frame and a phone frame side by side.
3. **Check accessibility before showing anything.** Compute contrast for every text and background pair (at 360, 390 and 1440px when text sits on a photo or gradient), show the ratios on the page, and drop any option that fails WCAG AA.
4. **Build one self-contained HTML page** in the session scratchpad and publish it with the Artifact tool (private to the owner). Keep the option letters (A/B/C) consistent between the page and your message.
5. **In your message**, give the link, one line per option, and your recommendation, then wait for the owner's pick.
6. **After the pick**, implement it through tokens and variants, so the change is a single source edit. Then point the owner to the real result on the dev server (no kept screenshot files).
7. **Delete the mockup page once the owner has picked** (Artifact `delete`; the owner confirms each one). The decision lives on in the commit message, so decided mockups don't pile up in the owner's gallery.

## Good mockup page

- Option sections stacked, each with a short story (why it fits), the proof (in-context render), and swatches with contrast ratios.
- Works on a phone and in light and dark page themes. Previews keep fixed brand colours, so they read the same in either theme.
- No placeholder text. No stock imagery unless the decision is about imagery, and then only free-licence photos, credited on the page (see "Images" in `code-standards`).
