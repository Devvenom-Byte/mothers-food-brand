---
name: security
description: Security standards and checklist for this Next.js site — dependencies, secrets, input validation, server actions, headers, payments, customer data and GDPR. Use when changing dependencies, adding forms, routes, server actions, env vars, third-party services or anything handling customer data, and at every review milestone.
---

# Security

Security is a priority, not a phase. This is a solo-run business site that will take orders and payments, so the aim is a small attack surface, nothing secret in the browser, and no surprises in dependencies.

The full checklist is in [checklist.md](checklist.md). Read it when a change touches anything in the "when to use" list above. Accepted risks live in [accepted-risks.md](accepted-risks.md).

## Non-negotiables

1. **Patched dependencies.** Run `npm run audit` (production dependencies, fails on critical) whenever dependencies change and at every milestone. Treat any high or critical advisory in `next`, `react` or anything that runs on the server as a stop-ship: tell the owner straight away, in plain English, and propose the fix. Every install, uninstall and upgrade needs the owner's approval first (CLAUDE.md safety protocol); prefer upgrades within the current major.
2. **No secrets in the repo or the browser.**
   - `.env*.local` stays git-ignored.
   - Only values that are safe to publish use the `NEXT_PUBLIC_` prefix.
   - Server-only modules start with `import "server-only"`.
3. **Every server entry point is public.** Server Actions and route handlers can be called directly by anyone. Validate every input on the server with a schema, and never trust client-sent prices, totals or ids.
4. **Payments go through the provider's hosted checkout** (planned: Stripe Checkout). Card data never touches our code. Webhooks verify signatures, and amounts are recalculated on the server.
5. **Customer data is minimal.** Collect only what fulfilling an order needs, never log it, and add a privacy notice before collecting any of it (UK GDPR).
6. **No raw HTML from data.** Never use `dangerouslySetInnerHTML` with content anyone else could influence.

## Every change

- Does this add, remove or upgrade a dependency? Ask the owner first, every time, with what it's for and the alternatives. Once approved: pin a release at least a week old (brand-new releases are where supply-chain attacks land), check the package is maintained and widely used, and run `npm run audit`.
- Did this add an input (a form, a query parameter, a route parameter)? Validate it, and handle unknown values safely. Example: `/shop?category=` ignores unknown slugs.
- Did this add a link to an external site? Use `rel="noopener noreferrer"` with `target="_blank"`.
- Did this add an image host? Allow only that exact host in `next.config.ts` `images.remotePatterns`, never a wildcard.

## Every phase and milestone

- **Phase start and before every deployment:** run the `security-engineer` agent for a threat model and plan. It proposes; the owner approves anything paid, account-related, installed or settings-related.
- **Each milestone: read the full `npm audit --omit=dev` output**, not just the pass/fail of `npm run audit` (that only fails on critical). Fix or record every moderate and high item in `accepted-risks.md`. In M3 three moderate Next.js advisories passed the gate silently.
- **Security headers** live in `lib/securityHeaders.ts` (applied in `next.config.ts`, tested in unit and browser tests). A new outside service (Stripe, analytics, a CAPTCHA) needs its exact host added to the content policy, and nothing wider.

## Reporting

When a security issue is found, fix it in its own commit with a clear message ("upgrade next to 15.5.28 for critical advisories"). Tell the owner in plain English what the risk was and what changed. If something can't be fixed yet, record it in `accepted-risks.md` with the reason and when to recheck.
