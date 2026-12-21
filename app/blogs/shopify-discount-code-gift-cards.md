---
title: "Can a Discount Code Buy a Gift Card on Shopify?"
description: "Most codes skip gift cards on Shopify. See how a Shopify discount gift card offer works, what $50 for $40 costs you, bonus card setup and what to exclude."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Gift Cards", "Discounts", "Discount Codes", "Promotions"]
keywords: ["shopify discount gift card", "discount code gift card shopify", "buy $50 gift card get $10 free shopify", "exclude gift cards from discount shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-discount-code-gift-cards.webp"
    alt: "Poster reading “Discount on a gift card?” beside a checklist: store code – skips it; card discount – works; buyer pays – $40; card worth – $50"
---

Usually not. Shopify says most discounts can’t be applied to gift cards, so a storewide code normally skips them. The exception is a discount you point at the gift card product itself, and that’s how you set up a Shopify discount gift card offer on purpose, such as a $50 card for $40.

Before you do, check what it costs. The card keeps its full value, and the buyer can add another code when they spend it.

We’re a Shopify agency, and we don’t build Hype Discounts, which comes up once below. That part is based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

It was four days before Christmas and past Ridgeline Roasters’ last shipping date. Dana Whitfield wanted to sell gift cards to late shoppers. She emailed her list: “15% off everything with LASTCALL”.

People tried the code on a $50 gift card and it didn’t work. A few wrote to ask why. Dana’s first idea was to switch the code to cover gift cards too. Then she wondered what a 15% cheaper card would do when someone spent it during her January sale.

## Which Shopify discounts work on a gift card?

| What the customer tries | Does it work? |
| --- | --- |
| A storewide or order code on a gift card | [Usually no](https://help.shopify.com/en/manual/discounts/discounts-faq). Most discounts can’t be applied to gift cards |
| A code for a collection that contains the gift card | [No](https://help.shopify.com/en/manual/discounts/discount-gift-card). Collection discounts skip gift cards |
| A code for the gift card product, or one of its variants | Yes |
| Paying with a gift card *and* using a code on coffee | [Yes](https://help.shopify.com/en/manual/products/gift-card-products/redeem-gift-card) |
| Using a gift card to buy another gift card | No |

Two of these get mixed up. **Buying** a gift card with a code is a discount on the card. **Paying** with a gift card is a payment, taken after discounts are worked out. Paying with one doesn’t stop a code working and doesn’t change whether an order meets a minimum spend.

## Sell a $50 gift card for $40

Shopify’s [gift card discount page](https://help.shopify.com/en/manual/discounts/discount-gift-card) confirms the card keeps its face value: a customer can pay $80 for a card worth $100.

1. Go to **Discounts** and click **Create discount**.
2. Choose **Amount off products**.
3. Pick **Discount code** or **Automatic discount**, and enter a code or title.
4. Under **Discount value**, choose **Fixed amount** and enter 10.
5. Under **Applies to**, choose **Specific products** and select only the $50 variant of your gift card.
6. Decide on **Only apply discount once per order**. Leave it on and a customer buying three cards saves $10. Turn it off and they save $30.
7. Set limits under **Maximum discount uses**, and an end date under **Active dates**.
8. Click **Save**, then test with one card in the cart.

Don’t use the compare-at price for this. Shopify’s [gift card page](https://help.shopify.com/en/manual/products/gift-card-products/overview) says to use a discount instead. And if you’re on Shopify Plus and use Launchpad, note that it works differently: a discount there [lowers the card’s value](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/launchpad/considerations) as well as its price.

## What it really costs you

A $50 card for $40 is 20% off, paid now and used later. The risk is the second discount:

| When the card is spent | What the customer gets | What you received | Total discount |
| --- | --- | --- | --- |
| On full-price goods | $50 of goods | $40 | 20% |
| With a 15% code | $58.82 of goods | $40 | 32% |

The second row: $50 pays for $58.82 of goods after 15% off, and you were paid $40. If your margin can’t carry 32% off, limit the offer or avoid it. The arithmetic for your products is in our [discount break-even guide](/blog/shopify-discount-break-even-math).

Sell 100 of these cards and you hold $4,000 in cash against $5,000 of promised goods. That’s fine if you planned the stock. It’s a surprise if you didn’t.

## “Buy a $50 card, get $10” costs less

A bonus offer sounds similar and gives away less:

| Offer | Customer pays | Customer can spend | Discount if all is spent |
| --- | --- | --- | --- |
| $50 card for $40 | $40 | $50 | 20% |
| $50 card plus a $10 bonus | $50 | $60 | 16.7% |

You also take in $50 rather than $40. There are three ways to deliver the bonus.

**1. A second gift card, with Buy X get Y.** Shopify lists this as an option. Create a **Buy X get Y** discount, select the $50 card under **Customer buys** and a $10 card under **Customer gets**, and set the value to **Free**. The customer has to add both cards to the cart, so say that in the offer: “Add a $50 card and a $10 card. The $10 is on us.”

**2. A $10 discount code for later.** Shopify’s page on [creating gift cards](https://help.shopify.com/en/manual/products/gift-card-products/issue-gift-card) suggests a code instead of a promotional card, because you control the amount, the restrictions and the expiry date. You can give it a minimum spend and make it valid only in January. Send each buyer [their own single-use code](/blog/shopify-send-unique-discount-codes).

**3. A card you create by hand.** For a handful of buyers, go to **Products > Gift cards**, click **Create gift card**, enter $10, add the customer, save and send it. Shopify recommends Shopify Flow for doing this automatically, though its [list of actions](https://help.shopify.com/en/manual/shopify-flow/reference/actions) doesn’t show one named for issuing gift cards. Check what your Flow editor offers before you promise anything.

For most small stores, option 2 is the easiest to control.

### Offer text to copy

> Buy a $50 gift card by December 24 and we’ll email you a $10 code to use from January 2 to January 31 on orders of $40 or more. One per customer. The gift card itself doesn’t expire.

The last line has to match your settings. You’ll find them under **Settings > Payments > Gift card expiration**.

## Keep gift cards out of a sitewide sale

Shopify’s own storewide discounts mostly do this for you. Check three places anyway:

- **Your own “specific products” discounts.** If someone picked products from a list, the gift card may be in it.
- **Discount apps.** Apps make their own rules. In Hype Discounts, an [Order Discount](https://discount-docs.usehype.com/docs/order-discount-26dd9cc4-ed4e-415b-b591-f489685c2555) lets you exclude products, and its docs use a gift card as the example: with $80 of clothing and a $20 card, 20% off saves $16.
- **One test cart.** Put a gift card and a bag of coffee in the cart, apply the code, and read the discount on each line.

Then tell shoppers, so they don’t think the code is broken: “Excludes gift cards” in the email and next to the code.

## Rules, refunds and bookkeeping

**Expiry.** In the US, a federal rule says the money on a store gift card [can’t expire sooner than five years](https://www.consumerfinance.gov/rules-policy/regulations/1005/20/) after it was issued or last loaded. Promotional cards are treated differently but need their own disclosures, and states add rules. Ask a lawyer before you put an expiry on a bonus card.

**Refunds.** Refunding a purchased gift card [deactivates it permanently](https://help.shopify.com/en/manual/products/gift-card-products/manage-purchased-gift-cards). Check the balance first, and write down that only unused cards can be refunded, for the price paid. For a discounted card that’s $40, not $50.

**Reports.** Shopify [leaves gift card purchases out of sales reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report). The sale appears when the card is spent. Ask your accountant how to record the $10 you gave away and the balance you still owe.

**Selling in India?** GST on gift cards has its own rules. See [GST on Shopify gift cards](/blog/gst-on-gift-cards-vouchers-shopify), and check with your CA.

## How Dana handles it now

Dana left LASTCALL alone and added “excludes gift cards” to the next email. For the late shoppers, she sold $50 cards at full price with a $10 January code, on orders of $40 or more.

She also checked her January sale before sending it. The $10 code doesn’t combine with it, so nobody can stack the two.

## FAQ

### Why won’t my discount code work on a gift card?

Because most Shopify discounts skip gift cards. To discount one, create a discount with **Specific products** and select the gift card itself. Adding it to a collection won’t work.

### If I discount a gift card, does its value drop?

No, not with a discount code or automatic discount. The customer pays less and the card keeps its full value. Launchpad is the exception.

### Can customers use a discount code and a gift card together?

Yes. The code lowers the order total, and the gift card pays for what’s left.

### Can someone buy a discounted gift card with another gift card?

No. Shopify doesn’t allow a gift card to be used to buy a gift card.

### Is store credit better than a bonus gift card?

For refunds, often. For gifts, no, because credit stays with one customer. See [store credit vs gift cards](/blog/shopify-store-credit-vs-gift-card).

**Related:** [Shopify Store Credit vs Gift Card: Which to Use](/blog/shopify-store-credit-vs-gift-card) · [Shopify Sitewide and Collection Sales for BFCM](/blog/shopify-sitewide-and-collection-discounts) · [Send Unique Discount Codes to Customers on Shopify](/blog/shopify-send-unique-discount-codes) · [Shopify Discount Stacking: Rules, Limits, and Margin](/blog/shopify-discount-stacking)
