---
title: "Wine Club Subscriptions on Shopify With Recurpay"
description: "A wine club subscription Shopify guide with Recurpay: monthly and quarterly shipments, prepaid and gift memberships, mixed cases, release dates and sold-out wines."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Wine Club", "Shopify Apps"]
keywords: ["wine club subscription shopify", "recurpay wine club", "wine subscription box", "prepaid wine club membership"]
readingTime: "7 min read"
cover:
    url: "/blog/wine-club-subscriptions-shopify.webp"
    alt: "Poster-style cover for Wine Club Subscriptions on Shopify With Recurpay"
---

A wine club subscription on Shopify asks more of a subscription app than a refill product does. Members pick reds or whites, some pay a year upfront, others give the club as a gift, and the whole club ships on release dates rather than whenever someone signed up. This guide maps those needs to Recurpay settings, and keeps Recurpay’s wine marketing separate from what its help center documents.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Checked against the Recurpay help center on December 15, 2026.** For the install and basic plan form, see [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup); this post doesn’t repeat it.

## Marco’s situation

Marco Bellini runs Cedar Hollow Cellars, a US winery that sells bottles on Shopify. He wants to turn his mailing list into a wine club with three ways to join: a monthly shipment, a quarterly case, and a prepaid gift for the holidays. Members should be able to choose reds, whites or a mix, and every shipment should leave on the same release date so his team packs once.

## Alcohol shipping is outside this guide

Recurpay’s help center doesn’t cover selling or shipping alcohol, and neither does this guide. Age checks at checkout and delivery, which states you can ship to, licenses, and adult signature rules are all outside what Recurpay documents. Check them with your carrier and a lawyer before you launch a club, and treat everything below as subscription setup only.

## What Recurpay says works for wine clubs

Recurpay’s [wine club page](https://www.recurpay.com/recurring-tool-for-wine-club) describes three models. These are Recurpay’s marketing claims:

| Model on Recurpay’s page | What it claims | What the help center documents | Plan (per the pricing page) |
|---|---|---|---|
| Plan Selection | Monthly or Quarterly delivery, “prepaid or ongoing options” | Multiple frequencies; prepaid and ongoing plans | Launch |
| Gift Subscriptions | Subscription gift boxes customers can give | Gift plans with longer billing than delivery | Launch (prepaid plans) |
| Choose Your Mix | A quiz where customers pick “between whites and reds” and regions | Build a box; portal item edits | Grow (Build a box) |

The help center has no article on a quiz. If you want one, plan on a separate quiz tool or theme work, and ask Recurpay how it would connect.

Recurpay’s [pricing page](https://www.recurpay.com/pricing) lists Launch at $9 a month, Grow at $19 and Scale at $99, each with a “BFCM Special: 0% transaction fee”, so the 0% may be a promotion. The help center’s older pricing article lists different plans and transaction fees, so check the pricing page and your in-app billing screen before deciding.

## How to set up a wine club subscription on Shopify with Recurpay

### 1. Offer monthly and quarterly shipments

Inside a plan, click **Add frequency** to add a second delivery and billing option, or create a second plan for the same product ([creating a plan](https://help.recurpay.com/en/articles/12648625-how-to-create-a-subscription-plan-in-recurpay)). Recurpay shows the options together on the product page, and its [multiple frequencies article](https://help.recurpay.com/en/articles/6873233-how-to-configure-multiple-subscription-frequencies-weekly-monthly-etc) suggests a bigger discount on longer plans.

**For Marco:** one “Cellar Club” plan with every 1 month and every 3 months.

### 2. Decide between ongoing and prepaid

An ongoing plan bills each time it ships. For a prepaid plan, set the delivery frequency, then use **collect payment upfront (Prepaid)** to set how many orders the customer pays for at once ([prepaid vs ongoing](https://help.recurpay.com/en/articles/5854633-how-to-create-a-subscription-plan-prepaid-plan-vs-ongoing)). The [delivery vs billing article](https://help.recurpay.com/en/articles/12502855-difference-between-delivery-frequency-and-billing-frequency) explains the split: delivery is when the case ships, billing is when the card is charged.

**For Marco:** a quarterly case billed each quarter, and an annual membership that ships every 3 months but is paid for 4 orders upfront.

### 3. Add a gift membership

A gift plan ships often but bills once for a longer period. The billing interval must be longer than the delivery interval, or it won’t work as a prepaid gift ([gift subscriptions](https://help.recurpay.com/en/articles/13717997-a-guide-to-creating-gift-subscriptions)). Name it clearly, for example “3-Month Gift Subscription”, and choose a percentage off, an amount off or a fixed price.

Then make the gift end on time: under **Auto cancel subscription**, pick **Cancel subscription automatically after “X” orders** ([auto-expiry](https://help.recurpay.com/en/articles/12526596-how-to-set-auto-expiry-for-subscription-in-recurpay)). After the last order, Recurpay marks it **Completed**. The full gift walkthrough is in [Gift Subscriptions and Memberships on Shopify With Recurpay](/blog/recurpay-gifts-memberships).

### 4. Ship every member on release day

The [anchor date article](https://help.recurpay.com/en/articles/6649450-creating-an-anchor-date-on-a-subscription-plan) is written for stores “with fixed production schedules”. In the plan, open **Advanced settings**, turn on **Renew all subscriptions on a specific date or day**, and pick the date. You can add an optional cut-off and decide what happens to sign-ups that miss it ([renewal policies](https://help.recurpay.com/en/articles/9901602-managing-subscription-renewals-with-recurpay)).

**For Marco:** renewals on the 1st, with a cut-off so anyone joining in the last week waits for the next release.

### 5. Let members choose their mix with Build a box

Build a box lets customers “mix and match multiple products on the same page” and check out once ([Build-A-Box guide](https://help.recurpay.com/en/articles/12518239-create-your-first-build-a-box-subscription-with-recurpay-a-quick-guide)). A **Fixed Box** sets a number of items at a fixed price or percentage off. A **Dynamic Box** gives a bigger percentage off for more items. In **Plan Settings** you attach your subscription plans, then choose the products and variants allowed.

Customers pick bottles, choose a delivery interval, and later manage the box from the portal ([what customers see](https://help.recurpay.com/en/articles/13223915-how-customers-see-build-a-box-on-your-store)). Build a box is on Grow. Setup details are in [Build-a-Box Subscriptions on Shopify With Recurpay](/blog/recurpay-build-a-box).

**For Marco:** a 6-bottle fixed box where members choose any mix of his reds and whites.

### 6. Let members edit their case between shipments

Under **Settings > Subscription policies**, choose **Edit Subscription Item** and decide whether customers can edit with all products or only products with subscription options ([edit items](https://help.recurpay.com/en/articles/13286943-how-to-let-customers-edit-subscription-items)). In the portal, members click **Edit your upcoming orders** to add a product, swap to another item or change quantity, then **Confirm** ([swaps](https://help.recurpay.com/en/articles/5655531-how-to-edit-or-swap-products-via-the-customer-portal)). The change applies to all future renewals. Skips and date changes are covered in [Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel](/blog/recurpay-customer-portal).

### 7. Set a minimum number of shipments, if you want one

Under **Settings**, open the subscription policy and find the cancellation rule. Enter the number of orders required before customers can cancel ([minimum orders](https://help.recurpay.com/en/articles/13333399-how-to-set-minimum-orders-before-cancellation)). Recurpay suggests stating the policy clearly in your subscription terms.

This rule applies store-wide. To restrict skip and cancel for only one plan, Recurpay’s [plan-specific article](https://help.recurpay.com/en/articles/14482524-remove-skip-and-cancellation-option-for-specific-plans-upto-certain-orders) uses custom JavaScript in **Settings > General > Customer Portal**, which needs a developer.

### 8. Decide what happens when a vintage sells out

Under **Settings > Subscription Policies > Product Inventory Policy**, choose to continue selling (renewals still charge and wait unfulfilled) or deny selling, which pauses the renewal and retries after you restock ([inventory policies](https://help.recurpay.com/en/articles/13341044-how-to-manage-inventory-policies-for-subscription-products)).

**For Marco:** small-lot bottles get **Deny selling**, so nobody pays for a wine he can’t send.

## Mistakes to avoid

- **Expecting loyalty bots to reward prepaid members.** Recurpay’s bot articles say bots apply only to regular subscriptions; prepaid ones are unaffected ([repeat-order discounts](https://help.recurpay.com/en/articles/12679880-how-to-offer-discounts-on-repeat-orders-using-recurpay-bot)).
- **Making gift billing equal to delivery.** It then behaves as an ongoing plan, not a prepaid gift.
- **Forgetting auto-expiry on gifts.** Without it, the subscription renews until someone cancels.
- **Setting a store-wide cancellation rule for one plan.** The minimum-orders rule covers all active and future subscriptions.
- **Editing a plan to move existing members.** A plan’s default frequency affects new sign-ups only; existing subscriptions are changed one by one ([frequency](https://help.recurpay.com/en/articles/13177050-frequency-subscription-vs-plan)).
- **Skipping the legal check.** Recurpay doesn’t document alcohol rules.

## How Marco set it up

1. He spoke to his carrier and a lawyer about age checks and the states he can ship to, and launched only where both said yes.
2. He created “Cellar Club” with monthly and quarterly options, renewing on the 1st with a cut-off.
3. He added an annual prepaid membership, shipping every 3 months and billed for 4 orders upfront, with auto-cancel after 4 orders.
4. He added a “3-Month Gift Subscription” with monthly delivery, a fixed price and auto-cancel after 3 orders.
5. On Grow, he built a 6-bottle fixed box of reds and whites, linked to his club plans.
6. He turned on **Edit Subscription Item** for subscription products only and set small lots to **Deny selling**.

Afterward, he checks that the first release-day renewals land as Shopify orders, that gift subscriptions show **Completed** after the last shipment, and that a sold-out wine pauses renewals instead of charging members.

## FAQ

### Can a wine club offer prepaid and pay-per-shipment options?

Yes. Recurpay supports ongoing plans that bill each shipment and prepaid plans that collect payment upfront for a set number of orders.

### Does Recurpay handle age verification for wine?

Its help center doesn’t mention age verification or alcohol shipping. Check those rules with your carrier and a lawyer.

### Can members choose reds or whites?

Recurpay’s wine page describes a quiz for this, but the help center doesn’t document one. Build a box and portal item edits are the documented ways for members to choose bottles.

### Can all club shipments go out on the same day?

Yes. An anchor date renews every subscription in a plan on a set day, with an optional cut-off for late sign-ups.

**Related:** [Period Care Subscriptions on Shopify With Recurpay](/blog/period-care-subscriptions-shopify) · [Recurpay vs Bold Subscriptions: Features and Fit](/blog/recurpay-vs-bold) · [Gift Subscriptions and Memberships on Shopify With Recurpay](/blog/recurpay-gifts-memberships)

*Marco is a fictional composite, not a real client: we made him up to show how a typical US store would use these features.*
