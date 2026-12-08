# Mother's Food Brand

A website for a real home-kitchen food business selling homemade Mauritian and Pakistani food, cooked to order for collection or local delivery.

It is a live project in progress: the homepage, shop and dish pages are built; the cart and Stripe checkout come next.

**Live demo: [mothers-food-brand.vercel.app](https://mothers-food-brand.vercel.app)**. This is a pre-launch preview: ordering is switched off and prices are placeholders.

## Stack

- **Next.js 15** (App Router, Server Components by default) and **React 19**
- **TypeScript** (strict; every prop and data shape typed)
- **Tailwind CSS 3** with a custom brand token palette, and `clsx` + `tailwind-merge`
- **Vitest** unit tests and **Playwright** browser tests, including **axe-core** accessibility checks

## What's built

- **Homepage**: hero, trust strip, featured dishes, how ordering works, about and a final call to action
- **Shop** (`/shop`): category tabs driven by the URL (`?category=`), with an empty state
- **Dish pages** (`/shop/[slug]`): statically generated, with allergen information laid out to UK food-information rules and a custom 404 page
- **Responsive navigation**, with an accessible mobile menu

## Engineering highlights

- **Content separated from components.** All copy, products and allergens live in `data/`, so components stay presentational and content changes never touch markup.
- **Security headers** (Content Security Policy, HSTS, `nosniff`, Referrer and Permissions policies). They live in `lib/securityHeaders.ts` and are covered by unit and browser tests.
- **Accessibility**: WCAG AA contrast, semantic HTML, visible focus states and automated axe scans in the browser tests.
- **Quality gate**: `npm run check` runs typecheck, lint, the Prettier format check, unit tests, the production build and the browser tests. A pre-commit hook runs the fast checks on every commit.
- **Image licensing and privacy enforced by tests.** Every image needs a credit entry in `data/imageCredits.ts`: free-licence stock or the owner's own photo. The owner's photos must carry no location or camera data.
- **AI-assisted workflow.** Built with Claude Code as a pair programmer, inside a defined team process: brief, build, verify, review, then owner sign-off. The agents, skills and rules are in `.claude/` and `CLAUDE.md`.

## Project structure

```
app/          routes (App Router); pages compose sections
components/
  ui/         generic building blocks: Button, Container, Pill, SectionHeading
  layout/     Navbar, Footer, MobileMenu
  home/       homepage sections
  products/   product cards and details, reused by the shop
  shop/       shop listing pieces
data/         all site content and products
lib/          helpers, shared types, security headers
tests/        unit (Vitest) and e2e (Playwright)
```

## Run locally

Requires Node.js 20+.

```bash
git clone https://github.com/Devvenom-Byte/mothers-food-brand.git
cd mothers-food-brand
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run check      # full quality gate
npm test           # unit tests
npm run test:e2e   # browser tests (run `npx playwright install` once first)
```

## Roadmap

1. Brand direction and scaffold ✅
2. Homepage ✅
3. Shop and dish pages ✅
4. Cart and Stripe Checkout (in progress)
5. Deployment (preview live)
6. Order admin
7. Mobile app

Prices and allergen details are placeholders until the kitchen confirms them, and ordering stays switched off until then.
