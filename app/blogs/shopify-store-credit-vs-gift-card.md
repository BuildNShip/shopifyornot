---
title: "Shopify Store Credit vs Gift Card: Which to Use"
description: "Part 7 of our Shopify loyalty series: Shopify store credit vs gift card in Flits, compared only on what the help center documents, with the gaps called out."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Gift Cards", "Tutorial"]
keywords: ["shopify store credit vs gift card", "shopify store credit meaning", "shopify gift card", "Flits gift card reward"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-store-credit-vs-gift-card.webp"
    alt: "Poster-style cover: “Credit or gift card?” in blue beside cards comparing store credit and a gift card."
---

Shopify store credit vs gift card is a fair question once you run a loyalty program, because Flits can give customers value both ways. Store credit is a balance you issue, mostly for refunds. A gift card is a real Shopify gift card a customer gets by trading in points. This part compares the two using only what Flits’ help center says, and flags where it says nothing.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 7 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 6](/blog/shopify-store-credit-refunds), Maya started refunding to store credit, beginning with a cracked refill jar.

Jonah then asked a fair question. A few customers had asked whether they could turn their points into a gift card to give a friend. Was that the same thing as store credit, and which should they offer?

Maya decided to read what the help center says about each before changing anything, and to keep store credit for refunds unless the docs gave her a reason not to.

## Why it matters

To a customer, both are money to spend in your store. But the docs describe different rules for who can use them, what limits apply and how they’re created. Pick the wrong one and a refund could end up as a code anyone can spend.

## When to use it

- **Refunding a return or making up for a problem:** store credit ([part 6](/blog/shopify-store-credit-refunds)).
- **Letting customers turn points into something they can pass on:** the gift card redeem rule, covered below.
- **Letting customers spend points as a discount:** other redeem rules ([part 3](/blog/shopify-loyalty-points-redemption)).
- **Spending either in person:** see [part 10](/blog/shopify-pos-loyalty-program) for what the POS docs cover.

## What each one is in Flits

**Store credit** is, in Flits’ words, a category built to handle refunds. You issue it to a customer for a returned or cancelled order, and they spend it at the store that issued it. It has no redeeming limits.

**A gift card reward** is a redeem rule. A customer converts loyalty points into a gift card, and Flits generates a real Shopify gift card. The help center says that card then behaves like any other Shopify gift card at checkout, with the same rules and limitations.

One scope note: this comparison is about Flits store credit. The help center doesn’t compare it with any store credit feature built into Shopify, so we don’t either.

## Store credit vs gift card, side by side

“Not covered” means we found nothing on that point in the Flits help center.

| | Flits store credit | Flits gift card reward |
| --- | --- | --- |
| Who creates it | You: by hand, in bulk, automatically on refund or via a returns app | The customer, by redeeming points |
| Spending limits | None: the full balance on any purchase, no cart-value or maximum limits | Shopify’s standard gift card rules |
| Expiry | Optional, in days, per manual adjustment | Optional, set with **Expire the gift card reward after** |
| Tied to the customer | Held as a balance on the customer, with an activity log | No: a bearer code anyone holding it can redeem |
| Orders with excluded products | Docs say any purchase in the store; exclusions aren’t mentioned | Works, because it applies to the order total |
| Combining | Pricing page lists points and store credit combined redemption; discount codes not covered | Several gift cards per order, plus discount codes |
| Buying a gift card with it | Not covered | Not allowed (a Shopify restriction) |
| Order later refunded | Credit spent can be restored automatically (Established) | Not covered |
| Shopify POS | Staff can apply it through the Flits tile | Not covered |

## How to set up a gift card reward

If you decide to offer it, the rule lives with your other redeem rules.

1. Go to **Loyalty program › Redeem › Add ways to redeem** and select **Gift card**.
2. Choose a **Points redemption style**:
   - **Fixed amount of points:** enter **For X points** and the **Gift card value**, for example 500 points for a $5 gift card.
   - **Increment-based point redemptions:** enter the **Customer redeems increment of** value and what the customer gets, for example every 100 points for $1. You can add a minimum points requirement and a maximum per transaction.
3. Add an internal **Comment**.
4. Optionally set **Reward expiry**, for example 30 days.
5. Upload an **Icon** (90 × 90 px, PNG or JPG).
6. Set the **Redemption location** with the **Manage** link, for example on cart.
7. Set **Status** to **Active** and click **Save**.

Customers can convert points into gift cards as often as their balance allows. Changing the rule later affects future redemptions only.

Flits’ pricing page (December 2026) lists gift card redemption in its comparison table; check there which plan includes it.

## Which to use, based on the docs

**Store credit fits refunds.** That’s the purpose Flits gives it, and two documented traits support it: no redeeming limits, and it stays on the customer’s balance with a reason in their activity log.

**A gift card fits a points reward customers might pass on.** It’s a bearer code, so a customer can share it, and it can be used even on orders with products you’ve excluded from loyalty.

The flip side: a gift card isn’t locked to the customer it was issued to. For refunds, store credit is the documented option that stays with the customer.

## What the docs don’t cover

- Whether store credit can be combined with discount codes.
- Whether store credit can buy a gift card.
- What happens to a gift card from points if the order that used it is refunded.
- Whether gift cards from points can be used through the Flits POS tile.

If any of these matter to your store, ask Flits support before you decide.

## How Maya uses it now

Maya kept store credit for refunds and goodwill fixes, since it stays with the customer and carries a reason she can look up later. She noted the gift card reward as an idea for customers who want to share points, and left it switched off for now. Next, she wanted shoppers to see what they’d earn before buying, which is part 8.

Want to discount the card itself? See [discount codes and gift cards](/blog/shopify-discount-code-gift-cards).

## FAQ

### What does store credit mean in Flits?

It’s a balance you issue to a customer, mostly as a refund for a returned or cancelled order. They can spend all of it on any purchase in your store, with no redeeming limits.

### Is a Flits gift card reward a real Shopify gift card?

Yes. Flits generates a real Shopify gift card when a customer redeems points, and it follows Shopify’s standard gift card rules.

### Can someone else use a gift card from points?

Yes. The help center says it’s a bearer code that isn’t tied to the account it was generated for, so anyone with the code can redeem it.

### Can gift cards from points expire?

Only if you turn on **Expire the gift card reward after** and set a number of days.

### Does a gift card work on products excluded from my loyalty program?

Yes. It applies to the order total, so product exclusions don’t block it.

**Next:** [Show Loyalty Points on Shopify Product Pages](/blog/shopify-show-loyalty-points-product-page).
