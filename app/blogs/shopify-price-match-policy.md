---
title: "Offer a Price Match on Shopify: Policy and Setup"
description: "How to offer a Shopify price match: a policy to copy, the lowest price you can afford, and how to give one customer the lower price online or in person."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Price Match", "Discounts", "Draft Orders", "Store Policy", "Tutorial"]
keywords: ["shopify price match", "price match policy template", "shopify draft order discount", "price match shopify store"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-price-match-policy.webp"
    alt: "Poster reading “Offer a price match” beside a checklist: their item – $55; their shipping – $8; delivered – $63; you match – $63"
---

To offer a Shopify price match, check the other store’s delivered price, then send the customer a draft order with the item discounted to match. A one-use code for that customer works too. You don’t need an app, but you do need a written policy and a lowest price you won’t go below.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield sells a coffee scale for $65 at Ridgeline Roasters, shipped free. A customer sent her a link: the same scale at another shop for $55. She wrote a $10 code and thanked them.

Later she opened the link herself. The other shop charged $8 for shipping, so its real price was $63. She had given away $8 more than she needed to. Two days later, a stranger used the same code.

## Should you offer price matching at all?

It suits you if:

- you sell brands that other stores sell too
- your margin on those items can take it
- someone has time to check each request

Skip it if you make your own products, since there’s nothing to match. It’s also a poor fit when your rivals are mostly marketplaces, where the seller and the price can change by the hour.

Before you promise anything, read your supplier agreements. Some brands set rules about the prices you can advertise.

## Compare the delivered price

Match what the customer would really pay, not the number on the product page.

| | Other shop | Dana |
| --- | --- | --- |
| Item | $55 | $65 |
| Shipping | $8 | Free |
| **Delivered** | **$63** | **$65** |

The fair match here is $2 off, not $10.

Check these five things while you’re on their page:

1. Same brand, model, size and color?
2. New, not used, refurbished or open box?
3. In stock now?
4. Sold by the shop itself, or by a third-party seller?
5. Is the price open to everyone, or does it need a code or membership?

Save a screenshot with the date.

## Work out your floor price first

Your floor is the lowest price that still leaves the profit you need:

**Floor = (product cost + shipping + packing + fixed card fee + smallest profit you’ll accept) ÷ (1 − card fee %)**

For Dana’s scale, using a card fee of 3% plus $0.30 as an example:

- $38 cost + $8 shipping + $1 packing + $0.30 + $4 profit = $51.30
- $51.30 ÷ 0.97 = **$52.89**

| Price | Profit after costs and fees |
| --- | --- |
| $65 | $15.75 |
| $63 (true match) | $13.81 |
| $55 (what she gave) | $6.05 |
| $52.89 (floor) | $4.00 |

Put the floor in your price list before the first request arrives. Below it, the answer is no. You can offer something else instead, such as a free bag of beans or [store credit](/blog/shopify-store-credit-vs-gift-card) toward the next order.

## A price match policy to copy

> **Price match**
>
> Found it for less? Send us a link before you order, or within 7 days after. If it qualifies, we’ll match the delivered price: the item plus standard shipping.
>
> **We match when the item is:**
>
> - the same brand, model, size and color, and new
> - in stock and ready to ship to your address today
> - sold by a US store that’s an authorized seller of that brand
>
> **We don’t match:**
>
> - marketplace sellers, auctions or resale sites
> - clearance, open-box, refurbished or damaged items
> - prices that need a membership, a personal code or a trade-in
> - pricing mistakes, bundles or free gift offers
>
> One match per customer per item, up to 2 units. It can’t be combined with other discounts. We check every request ourselves and may say no.

Change the numbers to suit you, and link the page from your FAQ.

Avoid “lowest price anywhere”. It’s a claim about every other store. The FTC’s pricing guides say an advertised comparison with other sellers must be [based on fact](https://www.law.cornell.edu/cfr/text/16/233.2).

## Set up a price match on Shopify before the customer pays

### Option 1: A draft order invoice

This is our pick. The price is tied to one order, and there’s no code to share.

1. Go to **Orders → Drafts** and click **Create order**.
2. Add the item, the customer and their address.
3. [Click the item’s price](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/discounts), choose a **Discount type** and enter the value. For a fixed amount, that’s per unit.
4. In **Reason for discount**, write “Price match”. The customer sees this.
5. Click **Done**, then add shipping.
6. Open the **⋯** menu and click **Reserve inventory** if stock is low. Set when the hold ends.
7. Click [**Send invoice**](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/send-draft), leave **Product prices** locked, leave discount codes off, review and send.

The customer pays from the link in the email.

Shopify’s page doesn’t mention an expiry for the invoice, so put a date in your message and delete the draft when it passes.

### Option 2: A one-use code

Use this when the customer has a full cart and wants to check out alone. In **Discounts**, create an **Amount off products** discount with these settings:

| Setting | Value |
| --- | --- |
| **Method** | **Discount code**, using **Generate code** |
| **Discount value** | **Fixed amount**, $2 |
| **Applies to** | That product only |
| **Only apply discount once per order** | Ticked, so one unit |
| **Eligibility** | **Specific customers**, if they have a customer profile |
| **Maximum discount uses** | 1 in total |
| **Combinations** | All unticked |
| **Active dates** | Ends in 3 days |

A new shopper may have no profile yet. The total limit of 1 still protects you.

### After they’ve paid

You can’t add a code to a finished order. Discount the item on the order and refund the difference instead. The steps, including the sales tax, are in [what to do when a customer forgot their code](/blog/shopify-customer-forgot-discount-code).

## Price match at your counter

In Shopify POS:

1. Tap the item in the cart, then tap [**Apply custom discount**](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/discount-management/applying-discounts).
2. Tap **Amount**, and type the matched price in **Price after discount**.
3. Tap **Apply**.

Staff need the **Apply custom discounts** permission. With POS Pro roles, you can set it to [**Approval required**](https://help.shopify.com/en/manual/your-account/users/roles/permissions/pos-permissions), so a manager enters a PIN. Keep the floor prices where staff can see them.

Decide whether you match the other store’s item price or its delivered price at the counter, and say so in the policy.

## Replies to paste

**Yes**

> Hi [name], thanks for the link. I checked, and with their shipping it comes to $63 delivered. I’ve matched that. Your invoice is on its way with the lower price, and I’ll hold one for you until Friday at 5 p.m.

**Not the same item**

> Hi [name], I had a look, and that one is the older model without the timer, so I can’t match it. If you find this same model for less, send it over.

**Below your floor**

> Hi [name], I can’t get down to that price on this one. I can include a free 12 oz bag of our house blend if you’d like to order from us.

## Keep a record

Tag each matched order `price-match` and keep a small sheet: date, product, their store, their delivered price, your price and your profit.

Look at it every three months. If one product keeps coming up, your regular price may be too high, or it may be time to stop selling it.

## How Dana handles it now

Dana checks the shipping line before anything else. Her scale matches come out at $63, sent as a draft order that she deletes after three days if it isn’t paid.

Her price list has a floor column, and her counter staff ask her before they go under it. She no longer writes shared codes for one person.

## FAQ

### Can Shopify match prices automatically?

We didn’t find a setting for it in Shopify’s discount pages. You check the request and create the draft order or code yourself.

### Do I have to match sale prices?

No. Say in your policy whether another store’s short sale counts.

### Should a price match combine with my other discounts?

Usually not. A match plus a welcome code can take you under your floor. Leave **Combinations** unticked and say so in the policy.

**Related:** [Customer Forgot the Discount Code? What to Do After the Order](/blog/shopify-customer-forgot-discount-code) · [Shopify Store Credit vs Gift Card: Which to Use](/blog/shopify-store-credit-vs-gift-card) · [How Much More Must You Sell to Afford a Discount?](/blog/shopify-discount-break-even-math) · [How to Raise Prices on Shopify Without Losing Regulars](/blog/shopify-raise-prices-without-losing-customers)
