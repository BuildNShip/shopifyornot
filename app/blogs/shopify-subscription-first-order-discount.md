---
title: "Discount Only the First Subscription Order on Shopify"
description: "Set up a Shopify subscription first order discount that stops after one payment: the setting to use, the math on renewals, and how to word the later price."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Subscriptions", "Discounts", "Discount Codes", "Hype Discounts"]
keywords: ["shopify subscription first order discount", "shopify subscription discount first payment only", "recurring payments for subscriptions shopify", "subscribe and save discount code"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-subscription-first-order-discount.webp"
    alt: "Poster reading “First box only” beside a checklist: box 1 – 25% off; box 2 – plan price; box 3 – plan price; setting – first payment"
---

To give a Shopify subscription first order discount, create a discount code, set **Purchase type** to **Subscription**, and limit it to the first payment under **Recurring payments for subscriptions**. Don’t put the offer in the subscription plan itself, because a plan discount is for every delivery.

One section covers Hype Discounts. We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center, Shopify’s developer docs and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield launched a monthly coffee subscription at Ridgeline Roasters. Subscribers save 10% on a $24 bag, so they pay $21.60. To get it moving, she made a code, `FIRSTBOX`, for 50% off the first bag.

In the second month, the renewals came in at $10.80 again. The code had been set to cover all payments. She turned it off, and the next renewals were still half price.

## Where to put each part of the offer

| Part of the offer | Where it goes | How long it lasts |
| --- | --- | --- |
| Subscribe and save 10% | The subscription plan | Every order |
| Extra money off the first box | A discount code | The number of payments you choose |
| Extra money off for everyone, no code | An automatic discount | Test this one first (see below) |

In the free Shopify Subscriptions app, a plan option takes [a percentage off, an amount off or a fixed price](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/add-edit-plans). Shopify’s page doesn’t list a separate first-order price there. Other subscription apps may have one, so check yours.

## Set up a first-payment-only discount

1. Go to **Discounts** and click **Create discount**.
2. Choose **Amount off products**, then **Discount code**.
3. Enter the code and the percentage or amount.
4. Under **Purchase type**, choose **Subscription**. You only see this if your store has subscriptions.
5. Choose the subscription products or collection.
6. Find **Recurring payments for subscriptions** and choose the option for the first payment only.
7. Tick **Limit to one use per customer**.
8. Leave **Combinations** off, unless you’ve worked out both offers together.
9. Set an end date and click **Save**.

Shopify calls this setting [the only way to automatically limit how many billing cycles a discount applies to](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/manage-subscriptions/subscription-discounts). The choices are the first payment, a set number of payments, or all of them.

That page walks through the setting for free shipping. Shopify’s developer docs list the same billing-cycle limit for [amount off codes](https://shopify.dev/docs/api/admin-graphql/latest/objects/DiscountCodeBasic). If you can’t find it on your discount, stop and check before you share the code.

### Why not use an automatic discount?

It’s easier for shoppers, but riskier here. Shopify’s [subscription considerations](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/considerations) say automatic discounts made in your admin can be applied to subscription orders, with each order getting the discount. A code also gives you the one-use limit, which automatic discounts don’t have.

## Turning off the code doesn’t fix old subscriptions

When someone subscribes with a code, Shopify saves a copy of the discount on their subscription contract. Expiring or deactivating the code stops new sign-ups from using it. Existing contracts keep it.

To change one in Shopify Subscriptions:

1. Go to **Apps > Subscriptions > Contracts** and open the contract.
2. For a product discount, click the product’s price. For an order discount, click it under **Payment Summary**. You can [change how many orders it covers, or remove it](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/manage-contracts).
3. Check the new totals and click **Save**. The change affects future orders.

Before you do, read what you advertised. If the page said “50% off” without “first box”, the mistake was yours. Tell subscribers first, or let the discount stand for a few more boxes.

## What a first order discount costs over six boxes

This example is illustrative. A bag sells for $21.60 on subscription. The coffee costs $9, and packing plus the shipping Dana covers costs $6. We’ve assumed the code comes off the plan price, and left out payment fees.

| Offer | Profit on box 1 | Profit on each later box | Six boxes |
| --- | --- | --- | --- |
| No code | $6.60 | $6.60 | $39.60 |
| 25% off, first box only | $1.20 | $6.60 | $34.20 |
| 50% off, first box only | −$4.20 | $6.60 | $28.80 |
| 25% off, every box | $1.20 | $1.20 | $7.20 |
| 50% off, every box | −$4.20 | −$4.20 | −$25.20 |

The same code, with one setting changed, swings from $28.80 to a $25.20 loss.

### What if people cancel after the first box?

With 50% off, each person who leaves after one box costs $4.20. Of 10 new subscribers:

- If 6 take a second box, you’re at −$42.00 + $39.60 = **−$2.40**.
- If 7 take a second box, you’re at −$42.00 + $46.20 = **+$4.20**.

The share you need is **loss on box 1 ÷ profit on box 2**: 4.20 ÷ 6.60, or about 64%. If you don’t know your figure yet, choose a discount where box 1 at least breaks even. At 25% off, nobody can cost you money by canceling.

## Say what the second box costs

Put both prices next to the offer:

> First bag $10.80 with code FIRSTBOX. Then $21.60 a month until you cancel. Cancel or skip any time from your account.

Only write “cancel any time from your account” if you’ve turned that on. Shopify’s [subscription design guidelines](https://shopify.dev/docs/storefronts/themes/pricing-payments/subscriptions/subscription-ux-guidelines) use the same pattern: the first payment, then the later price.

It’s a legal point too. For online subscriptions, US law ([15 U.S.C. 8403](https://www.law.cornell.edu/uscode/text/15/8403)) requires clear disclosure of the important terms before you take billing details, consent before you charge, and a simple way to stop the charges. States can add rules, so ask a lawyer about your wording.

## If you use Hype Discounts

In Hype, [**Purchase type**](https://discount-docs.usehype.com/docs/common-settings-b5b9d5a8-7340-4566-9273-3fe00e724e52) is under **Common settings** and starts on **One-time purchase**. Choose **Subscription** to reach a subscriber’s first order.

- **Renewals:** Hype’s docs say the discount [isn’t worked out again on recurring orders](https://discount-docs.usehype.com/docs/where-hype-discounts-work-3b1ebd61-d813-4180-a736-8fb47a68971d). We found no setting there for the number of payments. Shopify says app discounts cover only the first payment by default, and that the app controls it.
- **Shipping:** a shipping discount on the first order becomes free shipping on every renewal. Leave shipping out of subscription campaigns.

For this one job, Shopify’s own code is the clearer choice, because you can see the limit.

## Test it before you share it

1. Add the subscription to a cart and apply the code.
2. Read the checkout summary. It should show today’s price and the later one.
3. Place one real order for yourself.
4. Open its contract and check the discount says one order and the next payment shows the plan price.
5. Cancel the test subscription.

## How Dana handles it now

Dana made a new code: 25% off, subscription only, first payment only, one use per customer. She emailed the early subscribers to say box three would be the last at half price, then set that end on each contract.

Now she opens the first contract from every new offer and reads the next payment before she advertises it.

## FAQ

### Can I discount only the first month of a Shopify subscription?

Yes. Use a discount code with **Purchase type** set to **Subscription**, and limit **Recurring payments for subscriptions** to the first payment.

### Why is my discount code still applying to renewals?

A copy of the discount is saved on each subscription. Deactivating the code doesn’t remove it. Edit the discount on the contract in your subscription app.

### Can a first order code work on top of subscribe and save?

The plan sets the subscription price, and a code can apply to subscription items. Check one test cart to see the exact total before you publish a price.

### How do I stop existing subscribers from using the code?

**Limit to one use per customer** stops repeat use, not a first use by a current subscriber. For new customers only, limit the code to a segment, as in our [first-order discount guide](/blog/shopify-first-order-discount).

**Related:** [How to Set Up Subscriptions on Shopify, Step by Step](/blog/shopify-subscriptions-setup) · [App Discounts on Draft Orders and Subscriptions](/blog/shopify-discounts-draft-orders-subscriptions) · [First-Order Discount on Shopify: New Customers Only](/blog/shopify-first-order-discount) · [Coffee Subscriptions on Shopify: A Recurpay Setup Playbook](/blog/coffee-subscriptions-shopify)
