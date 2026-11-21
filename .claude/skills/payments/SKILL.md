---
name: payments
description: How this site takes money — Stripe Checkout (hosted), prices rebuilt on the server, signed webhooks, test mode, and the food-info ordering gate. Use when building or changing the cart, checkout, order confirmation, webhooks, refunds, or anything that touches prices or payment keys (Phase 4 onward).
---

# Payments

The site takes real money for home-cooked food. The goals: card data never touches our code, nobody can change what they pay, an order only counts once Stripe confirms it, and nothing unsafe can be ordered. Owner approval comes first for: creating the Stripe account, adding the `stripe` package (and any validation library), keys, and switching to live mode (CLAUDE.md safety protocol).

Sources (re-check during skill reviews):

- Stripe Checkout: https://docs.stripe.com/payments/checkout
- Webhooks and signature checks: https://docs.stripe.com/webhooks
- Testing and test cards: https://docs.stripe.com/testing
- API keys and restricted keys: https://docs.stripe.com/keys

## Non-negotiables

1. **Hosted Stripe Checkout only.** The browser is sent to Stripe's own payment page. No card fields on our site, ever.
2. **The server builds every order from `/data`.** The browser sends only dish ids, quantities and option choices (e.g. the biryani's meat). The server looks each one up in `data/products.ts`, rejects unknown ids, out-of-range quantities and invalid options, and sets every price itself. A price or total from the browser is never used.
3. **The ordering gate (food-info skill).** A dish can only be ordered when its price is real (not `£__`) and its allergens are owner-confirmed (not `null`). Enforce it on the server, not just by hiding a button. This turns on the `it.todo` in `tests/unit/products.test.ts`.
4. **An order is paid only when Stripe says so.** Mark an order paid only from the `checkout.session.completed` webhook, after verifying its signature with the webhook secret against the raw request body. The success page only says "thank you"; it never marks anything paid.
5. **Webhooks are idempotent.** Stripe can send the same event more than once; record handled event ids and ignore repeats.
6. **Keys stay on the server.** The secret key and webhook secret live in env vars (never `NEXT_PUBLIC_`), in modules starting with `import "server-only"`. Use test keys everywhere except the live site; preview deployments get test keys only. Prefer restricted keys with only the permissions needed.
7. **Content policy.** Add `https://checkout.stripe.com` to `form-action` in `lib/securityHeaders.ts` (and only what Stripe's docs require), then re-run the security browser test.

## Customer data

- Collect only what the order needs: name, phone, email, and the address only for delivery. Let Stripe hold payment details; never store card data.
- Never log customer data or full webhook payloads.
- A privacy notice must be live before the first real order (security skill, UK GDPR).

## Order information (food-info skill)

- Before payment: each dish's allergens, size, price, notice period and the meat choice are shown in the cart and checkout.
- After payment: the confirmation (page and email) repeats the dishes, choices, allergens, collection or delivery details and date.

## Tests

- Unit: order building from ids (unknown id, bad quantity, bad option, placeholder price and unconfirmed allergens are all rejected; totals come from `/data`).
- Unit: the webhook handler rejects a bad signature and ignores a repeated event.
- Browser: add, edit and remove items in the cart, and reach Stripe test checkout. Full test orders use Stripe's test cards in test mode only (milestone M5).
