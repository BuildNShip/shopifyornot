---
title: "Stop Shopify Discount Codes Leaking to Coupon Sites"
description: "A Shopify discount code leaked? Use usage limits, one use per customer, eligibility, end dates and unique codes to contain it, plus a response plan for a leak."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Discounts", "Marketing", "Store Economics"]
keywords: ["shopify discount code leaked", "coupon sites shopify", "limit discount code use shopify", "one use per customer shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-discount-code-leaks.webp"
    alt: "Poster-style cover: “Your code got out” beside a code found on a coupon site and settings for once per customer, total uses and an end date"
---

A Shopify discount code leaked to a coupon site is rarely a security problem. It’s a settings problem. The code was built to be shared, and nothing on it said who could use it, how often or until when.

Once a code is public, anyone who searches “your store + coupon” before checkout can find it. Shopify gives you the controls to limit that, and most of them take a minute to set. This playbook covers why codes spread, which settings contain them, and what to do on the day you spot one in the wild.

**Shopify documentation checked December 10, 2026.** The settings below come from Shopify’s guides to [creating amount off discounts](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount), [discount codes](https://help.shopify.com/en/manual/discounts/discount-codes) and [managing discounts](https://help.shopify.com/en/manual/discounts/managing-discounts).

## Why discount codes spread

Codes leak through ordinary use, not theft. The usual sources:

- **Influencer and affiliate codes.** They’re meant to be posted publicly, so they’re the easiest to copy. Our [affiliate app comparison](/blog/best-affiliate-apps-shopify) shows which apps track each partner’s code.
- **Abandoned-cart and welcome codes.** One customer pastes the code into a forum or a browser extension, and it travels.
- **Staff, friends-and-family and support codes.** Made for a few people, often with no limits and no end date, and forgotten.
- **Old campaign codes.** A Black Friday code that’s still active in March is an open offer.

The common thread: a code with no limits works for anyone who has it. Our guide to [automatic discounts vs codes vs links](/blog/shopify-automatic-discount-vs-code) covers when a code is the right tool at all.

## The Shopify settings that contain a code

When you create a discount code, Shopify’s [amount off discount guide](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) lists these options:

| Setting | What it does | Use it for |
| --- | --- | --- |
| Limit number of times this discount can be used in total | Caps total uses | Influencer codes, giveaways |
| Limit to one use per customer | One use for each customer | Welcome and win-back codes |
| Eligibility: Specific customers | Only the customers you choose can use it | Support and staff codes |
| Eligibility: Customer segments | Only customers in chosen segments | Loyal or lapsed customers |
| Eligibility: Markets | Only customers in chosen markets | Market-specific offers |
| Minimum purchase amount or quantity | Order must reach a threshold | Keeping small orders full price |
| Active dates, with an end date | Code stops working after the end date | Every campaign |

A few details from Shopify’s [discount codes page](https://help.shopify.com/en/manual/discounts/discount-codes) worth knowing:

- A discount code can apply to up to 100 specific customers, products and variants.
- Start and end times use the store time zone set in your admin.
- A one-per-customer limit applies only to that specific discount. If you delete it and create a duplicate with the same limit, customers who used the old one can use the new one once.

Shopify tracks the one-per-customer limit [by email address or phone number](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount), so a shopper with a second email and phone can use the code again. Its [discounts FAQ](https://help.shopify.com/en/manual/discounts/discounts-faq) suggests searching **Orders** for the customer to check whether they’ve already used a code. So don’t treat one per customer as your only control on a valuable code; pair it with a total cap or an eligibility rule.

### Segments are the strongest control

Eligibility by customer segment means a leaked code fails for anyone outside the segment. Segments are built from filters in Shopify’s [segment reference](https://help.shopify.com/en/manual/customers/customer-segmentation/reference-guide/shopify-segments), such as `number_of_orders`, `amount_spent` and `last_order_date`. For example, Shopify’s reference shows `last_order_date > -8m` for customers whose last order was placed in the past eight months, and `number_of_orders > 10` for customers with more than 10 orders. A code for regulars limited to a segment like that fails for a stranger who found it online. Check the segment’s member list before attaching it to a discount.

## Unique codes: one per customer, not one for everyone

A single shared code is the easiest thing to leak. A unique code per recipient isn’t worth posting, especially with a usage limit on the discount.

In the admin, Shopify’s guide shows a **Generate code** button for a single random code. For many unique codes on one discount, Shopify’s Admin API has a [`discountRedeemCodeBulkAdd` mutation](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd) that adds codes in batches of up to 250 per request. In practice that means an app or a developer. Shopify’s discount codes page also sets a cumulative limit of 20,000,000 unique codes per store, which apps and custom solutions can’t bypass.

We didn’t find a Help Center page describing bulk generation inside the admin itself, so check your admin before assuming it’s there.

## Automatic discounts: nothing to leak

If an offer is for everyone, don’t use a code. An automatic discount applies in the cart and at checkout when its conditions are met, according to Shopify’s [discount methods page](https://help.shopify.com/en/manual/discounts/discount-methods). There’s no code to copy, so there’s nothing to leak.

The trade-off: Shopify’s [combinations page](https://help.shopify.com/en/manual/discounts/discount-combinations) allows at most 25 active automatic discounts. Save those slots for public, sitewide or collection offers, and keep codes for audiences you want to restrict.

### Links for specific audiences

Some discount apps can apply a code through a link so the shopper doesn’t type it. Hype’s apps are third-party; we don’t build them or have any tie to their developer. Hype Discounts’ documentation describes link campaigns, where a URL applies the campaign’s code while the customer browses. The same docs point out that a link doesn’t bypass the campaign’s other rules and that anyone with the code can still enter it at checkout. So a link is a convenience, not a lock: the usage limits and eligibility above still do the protecting.

Two more points from Hype’s docs. For the strictest one-use limit, they suggest also turning on **Logged-in customers only**, so Shopify always knows who the customer is ([common settings](https://discount-docs.usehype.com/docs/common-settings-b5b9d5a8-7340-4566-9273-3fe00e724e52)). And if another app adds bulk unique codes to a campaign’s discount, Hype shows the count (such as **500 Codes**) and its blocks show each customer’s own code ([code and link campaigns](https://discount-docs.usehype.com/docs/automatic-code-and-link-campaigns-eafd70e7-62ba-4896-9668-141446d5ddf8)).

## How to spot a leak

Shopify’s [Sales by discount codes report](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report#sales-by-discount) groups sales by discount name or code and shows orders and total sales for each. Check it weekly during a campaign. Signs worth a look:

- An influencer or support code with far more orders than its audience could explain.
- A welcome code used on orders from returning customers.
- An old campaign code still producing orders.

If you use combinable discounts, Shopify notes the same order can appear once for each discount applied, so don’t add rows together.

## A response plan when a code leaks

1. **Decide if it matters.** If the code is capped, segment-limited or close to its end date, the leak may already be contained.
2. **Deactivate it.** Under the discount’s name, click **Deactivate**, then confirm. Shopify’s [managing discounts guide](https://help.shopify.com/en/manual/discounts/managing-discounts) says customers who apply a deactivated code see an error that no valid discount matches the code.
3. **Replace it with a restricted code.** Give the intended audience a new code with a total cap, eligibility and an end date. Don’t just duplicate the old one with one use per customer: per Shopify, earlier users could use the duplicate once.
4. **Tell the people it was meant for.** The influencer, the support team or the email segment needs the new code.
5. **Review the orders.** Use the Sales by discount codes report to see how many orders used the leaked code. Shopify’s FAQ says deactivating or renaming a code doesn’t reset its usage history, so the record stays.
6. **Fix the template.** Whatever made this code leakable (no cap, no end date) is probably true of others. Apply the same limits to similar codes.

## Mistakes to avoid

- **Codes with no end date.** Shopify’s guide notes that a code with no end date doesn’t expire.
- **Relying only on one per customer.** Add a total cap or eligibility for valuable codes.
- **Using codes for public offers.** If everyone gets it, make it automatic.
- **Duplicating a leaked code.** Earlier users can use the duplicate once.
- **Forgetting old codes.** Filter your Discounts list and deactivate what no longer needs to run. Our [discount stacking guide](/blog/shopify-discount-stacking) covers a pre-sale cleanup.

Running a student offer? See [student discounts on Shopify](/blog/shopify-student-discount).

Codes also leak from paperwork: see [hiding the discount code on invoices and slips](/blog/hide-discount-code-shopify-invoice).

For creators, see [influencer codes you can track](/blog/shopify-influencer-discount-codes).

## FAQ

### Can I stop coupon sites from listing my codes?

Not directly. You can make a listed code useless with usage limits, customer eligibility, minimums and an end date.

### What happens when a customer enters a deactivated code?

According to Shopify, they see an error saying no valid discount matches the code.

### Can I make a code single-use for each customer?

Yes. Tick **Limit to one use per customer** under Maximum discount uses, and add a total cap if the code is valuable.

### Does Shopify create unique codes in bulk?

Shopify’s Admin API can add up to 250 codes per request to a discount, so bulk codes usually come from an app or developer.

### Should influencer codes be automatic discounts instead?

Usually not, since an automatic discount applies to every eligible cart. Keep influencer codes as codes with a total cap and an end date.

**Start here:** [How to Raise Average Order Value on Shopify](/blog/shopify-average-order-value-playbook).
