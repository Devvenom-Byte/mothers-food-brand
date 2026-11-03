---
name: food-info
description: UK rules and house standards for food information on this site — the 14 allergens, allergen info before ordering and at delivery, "may contain" wording for a home kitchen, prices, lead times, claims and product structured data. Use when adding or changing products, product or menu pages, cart, checkout, order confirmations, or any copy about the food.
---

# Food information

Customers with allergies rely on what this site says. Getting it wrong can make someone ill, so **every food fact comes from the owner, never from us.** Anything customers rely on (allergens, ingredients, prices, lead times, serving sizes) is under the CLAUDE.md safety protocol: ask the owner, and mark gaps as `[OWNER: …]`.

This is the site's standard, based on FSA guidance. It isn't legal advice: flag legal questions to the owner as questions.

## The 14 allergens (UK)

Declare these when used as an ingredient or processing aid. Use these labels:

celery · cereals containing gluten (wheat, rye, barley, oats) · crustaceans · eggs · fish · lupin · milk · molluscs · mustard · tree nuts (almond, hazelnut, walnut, cashew, pecan, Brazil, pistachio, macadamia) · peanuts · sesame · soya · sulphites (over 10 mg/kg)

Model them as a typed union in `data/`, never free text, so a typo can't hide an allergen.

## Selling at a distance (online orders, delivery, collection)

From the FSA's best-practice guidance for non-prepacked food (section 13):

1. **Before ordering:** written allergen information for every product, on the product page or no more than one click away, with a clear link.
2. **Ask about allergies** before the order is taken: a clear prompt at checkout, plus a way to contact the owner (phone or WhatsApp) to talk it through.
3. **At delivery or collection:** written allergen information comes with the food (a label on each container or a printed menu with the order), so it can be checked before eating.
4. **Changes:** if an order is customised, the label says so.

## A home kitchen

- One kitchen handles everything, so cross-contact is real. Show a short kitchen statement that the owner confirms, e.g. "Everything is made in one home kitchen that also uses [OWNER: e.g. nuts, sesame, milk, gluten]. Please tell us about any allergy before you order."
- Use "may contain" only for a real risk the owner can't remove. It isn't a blanket disclaimer.
- **No free-from claims** ("gluten-free", "nut-free", "dairy-free"): a home kitchen can't guarantee segregation, and the FSA treats these claims as guarantees.

## Data and code rules

- Each product has `allergens: Allergen[] | null`. `null` means "the owner hasn't confirmed yet", and such a product must not be orderable. An empty array means "contains none of the 14", but only once the owner has said so.
- Add a unit test that every product offered for sale has confirmed allergens before launch (M6).
- The product page shows allergens as text, not colour or icons alone, in a clearly headed section.

## Prices, timing and claims

- Prices are in £ and include everything the customer must pay. Show any delivery fee clearly before checkout. No hidden or drip fees; check the exact rules at Phase 4 checkout.
- Lead times and order cut-offs are shown before ordering and match what the kitchen can really do.
- No health or nutrition claims ("healthy", "good for you", "low fat") and no unverifiable superlatives ("best", "authentic", "award-winning").

## Structured data

Product pages may carry schema.org `Product` with an `Offer` (price in GBP, availability). Never put anything in structured data that isn't visible on the page.

## Owner flags (raise them, don't decide them)

- Registering the food business with the local council before trading (the FSA says at least 28 days before opening)
- Food hygiene rating, training and insurance
- Who answers allergy questions, and how fast

## Sources

- FSA allergen best practice for non-prepacked food (distance selling: section 13; 14 allergens: section 8; may-contain: section 14): https://www.gov.uk/government/publications/allergen-information-for-non-prepacked-foods-best-practice/allergen-information-for-non-prepacked-foods-best-practice
- FSA allergen guidance for food businesses: https://www.gov.uk/government/publications/allergen-guidance-for-food-businesses
