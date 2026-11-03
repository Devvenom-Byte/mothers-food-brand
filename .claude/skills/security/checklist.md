# Security checklist — Next.js App Router

Sources this is based on (re-check them during skill reviews):

- Arcjet Next.js security checklist: https://arcjet.com/learn/nextjs-security-checklist
- Next.js security advisories: https://github.com/vercel/next.js/security/advisories
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- FSA allergen guidance for distance selling: https://www.food.gov.uk/business-guidance/allergen-information-for-non-prepacked-foods-best-practice-distance-selling-and-pre-ordering

## 1. Dependencies

- [ ] `npm run audit` shows no critical advisories, and high ones are in `accepted-risks.md` with a reason.
- [ ] `next` and `react` are on the latest patch of their current minor.
- [ ] `package-lock.json` is committed. Install with `npm ci` in CI and deployment.
- [ ] Before adding a package: is it actively maintained, widely downloaded, and could we do without it?

## 2. Secrets and configuration

- [ ] No keys, tokens or passwords in code, commits, or `NEXT_PUBLIC_*` variables.
- [ ] `.env.example` lists the required variables with empty values. Real values live in `.env.local` and the hosting dashboard.
- [ ] Server-only code imports `server-only`, so a client import fails the build.

## 3. Input and server entry points

- [ ] Every Server Action and route handler validates its input with a schema (e.g. zod) before use.
- [ ] Authorisation is checked inside each action or route. Hiding a button is not a control.
- [ ] Unknown or malformed query and route parameters fall back safely. They never throw stack traces to users.
- [ ] Errors shown to users are generic. Details go to server logs only, and never include personal data.

## 4. Headers (set in `next.config.ts` `headers()`)

- [ ] `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (production)
- [ ] `X-Content-Type-Options: nosniff`
- [ ] `Referrer-Policy: strict-origin-when-cross-origin`
- [ ] `Permissions-Policy` disabling camera, microphone and geolocation unless needed
- [ ] `Content-Security-Policy` with at least `frame-ancestors 'none'`, `object-src 'none'` and `base-uri 'self'`. Tighten `script-src` with nonces before launch. Verify with Google's CSP Evaluator.
- [ ] Do not set `X-XSS-Protection` (it is deprecated).

## 5. Payments (Phase 4)

- [ ] Use the provider's hosted checkout. No card fields in our pages.
- [ ] Prices and totals are calculated on the server from our product data, never from the request.
- [ ] Webhook signatures are verified, and order state changes only via verified webhooks.
- [ ] Use test-mode keys outside production; live keys exist only in the hosting dashboard.

## 6. Customer data and legal (UK)

- [ ] A privacy notice is published before any personal data is collected.
- [ ] Collect only name, contact details and address, and only where delivery needs them.
- [ ] Allergen information for the 14 major allergens is available before purchase and at delivery.
- [ ] Cookie consent is in place only if non-essential cookies or analytics are added.

## 7. Abuse

- [ ] Rate-limit forms and order endpoints (e.g. Arcjet or Upstash) before launch.
- [ ] Add bot protection on public forms (honeypot field or a provider) before launch.

## 8. Release (Phase 5)

- [ ] Hosting provider has 2FA enabled. GitHub has 2FA, Dependabot alerts and secret scanning on.
- [ ] Preview deployments don't use live payment keys.
