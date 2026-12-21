---
title: "Give VIP Customers Their Own Discount on Shopify"
description: "Set up a Shopify VIP customer discount: choose who counts as a VIP, limit the offer to that segment, show the right price, and compare gifts and early access."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["VIP Customers", "Customer Segments", "Discounts", "Hype Discounts", "Retention"]
keywords: ["shopify vip customer discount", "shopify discount for specific customers", "shopify vip segment", "vip pricing shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-vip-customer-discount.webp"
    alt: "Poster reading “A discount for VIPs” beside a checklist: who – $300 a year; offer – VIPs only; price on page – check it; or instead – a gift"
---

To create a Shopify VIP customer discount, build a customer segment of your best buyers, then limit a discount to that segment under **Eligibility**. No app is needed. What Shopify won’t do is show VIPs their lower price on the product page, and that’s where most of the confusion comes from.

This guide covers who to include, code or automatic, showing the price, and whether a discount is even the best thank-you. Hype Discounts is used as the example app for one step.

We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype Discounts’ public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Shopify Help Center, Shopify’s developer docs and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Forty customers buy from Ridgeline Roasters nearly every month. Dana Whitfield wanted to thank them, so she set up an app campaign with 10% off for that group and turned on sale prices across the store.

By lunchtime, new visitors were asking why the product page said $16.20 and checkout said $18. The discount was limited to VIPs. The price on the page wasn’t.

## Decide who’s a VIP

Use recent spending, not lifetime spending. Someone who spent $900 three years ago and never came back needs [a win back offer](/blog/shopify-win-back-discount), not a VIP one.

Go to **Customers** > **Segments** and start with this filter from Shopify’s [segment reference](https://help.shopify.com/en/manual/customers/customer-segmentation/reference-guide/shopify-segments):

```
orders_placed MATCHES (sum_amount >= 300, date >= -12m)
```

It finds customers who spent $300 or more in the last 12 months. Other filters you can use:

| You want | Filter |
| --- | --- |
| Frequent buyers | `orders_placed MATCHES (count >= 6, date >= -12m)` |
| Lifetime spend | `amount_spent >= 1000` |
| People you picked by hand | `customer_tags CONTAINS 'vip'` |
| Shopify’s own grouping of top customers | `rfm_group = 'CHAMPIONS'` |

Set the bar so the group is small enough to treat well. The segments list shows [what percentage of your customers](https://help.shopify.com/en/manual/customers/customer-segmentation/manage-customer-segments) each segment holds. If yours is 30%, raise the amount.

The segment updates itself. People join when they reach the bar and drop out when old orders pass the 12-month mark. Tell VIPs that up front, or use a hand-picked tag if you’d rather nobody lost their place.

## Set up the Shopify VIP customer discount

1. Open your segment, click **Use segment** > **Discount**, and choose **Amount off orders** or **Amount off products**.
2. Choose **Discount code** or **Automatic discount** (see below).
3. Enter the value.
4. Under **Eligibility**, check that **Customer segments** is selected with your VIP segment.
5. Choose what it can combine with. If it’s left off and you run a bigger sale, VIPs get the better of the two, not both.
6. Add an end date if this is a one-time thank-you. Click **Save**.

| | Automatic | Code |
| --- | --- | --- |
| VIP has to do | Nothing | Enter the code or open a link |
| Segments per discount | [Up to 5](https://help.shopify.com/en/manual/discounts/managing-discounts) | [Up to 100](https://help.shopify.com/en/manual/discounts/managing-discounts) |
| One use per customer | Not available | Available |
| Good for | A standing perk | A birthday, a launch, a one-time thank-you |

### VIPs have to be recognized

Shopify identifies segment customers [by the email address or phone number they check out with](https://help.shopify.com/en/manual/discounts/managing-discounts). A VIP who uses a work email gets full price. Put this in your message:

> Your 10% comes off when you check out with this email address. If you don’t see it, check the email on your order before you pay.

## Showing the VIP price on the page

A normal Shopify discount comes off in the cart or at checkout, so the product page stays at full price for everyone. You have three choices.

**Say it in words.** This is enough for most stores. Tag your VIPs `vip`, then show a line only to them when they’re signed in. A segment isn’t a tag, so you need the tag for this. In a **Custom Liquid** block on the product page:

```
{% comment %} Shows only to signed-in customers tagged "vip" {% endcomment %}
{% if customer and customer.tags contains 'vip' %}
  <p>VIP: 10% comes off this order at checkout.</p>
{% endif %}
```

It uses Shopify’s [`customer` object](https://shopify.dev/docs/api/liquid/objects/customer), which is empty when nobody is signed in. We haven’t run it on your theme, so try it on a copy first. Shopify Flow can [add the tag for you](/blog/shopify-flow-tag-customers-orders).

**Use a link.** In Hype Discounts, a [link campaign with live pricing](https://discount-docs.usehype.com/docs/show-discounted-prices-on-your-store-8416dd23-125b-4699-aec2-aebeb3452f88) shows the lower price only to visitors who came through the link, for the rest of that session. Limit the campaign to your VIP segment too, because links get forwarded.

**Don’t use an automatic campaign with live prices.** Hype’s docs say live pricing doesn’t check **Customer eligibility**. An automatic campaign’s prices show to every visitor in its markets, even though only VIPs get them at checkout. That was Dana’s mistake.

## Is a discount the best thank-you?

VIPs already buy at full price, so a standing discount comes straight out of profit you were making. Compare it with a gift. Say 40 VIPs spend $480 a year each, or $19,200 together, at a 55% margin:

| Perk | Cost a year | Extra sales needed to pay for it |
| --- | --- | --- |
| 10% off everything | $1,920 | About $4,267 (22% more) |
| A gift each quarter that costs you $6 | $960 | About $1,745 (9% more) |
| Early access to new roasts | Your time | None |

The first row assumes a 45% margin after the discount: $10,560 ÷ 45% = $23,467 in list-price sales, against $19,200 now. The gift is $960 ÷ 55%. Swap in your own figures.

Perks that don’t cut the price:

- **Early access.** Email VIPs a day before a launch. Set the new product’s status to [**Unlisted**](https://help.shopify.com/en/manual/products/product-status) and send its direct link. Anyone with the link can buy, so set stock aside for everyone else.
- **A gift.** Make a code for a free item, limited to the segment. For bigger gifts on bigger orders, see [tiered free gifts](/blog/shopify-tiered-free-gift).
- **Free shipping.** A free shipping discount can be limited to the same segment.
- **A say.** Ask them to vote on the next seasonal blend.

You can mix them: a gift most of the year, and one VIP discount on a quiet week.

## Keep it private

- Don’t put the VIP code in your announcement bar or on social posts.
- Say how someone becomes a VIP, in one sentence on your FAQ page: “Customers who spend $300 in 12 months get early access and a gift each quarter.”
- Check it as three people before you announce it: a VIP, a regular customer and a guest.

## When to use a loyalty app instead

A segment gives you one group and one perk. If you want several tiers, points, or a page where customers see their progress, you need a loyalty program. Our [VIP tiers guide](/blog/shopify-vip-tiers-loyalty) shows how one app does it. For one group of 40 people, a segment is plenty.

## How Dana handles it now

Dana turned off live prices on the VIP campaign, and the complaints stopped the same day. Signed-in VIPs now see a line of text instead.

Then she did the sum and dropped the standing 10%. Her 40 VIPs get a 2 oz sample of a new roast each quarter and first pick of small lots a day early. Once a year, in the slowest week of summer, they get a code of their own.

For a yearly treat, see [birthday discounts](/blog/shopify-birthday-discount).

## FAQ

### Can I give a discount to specific customers on Shopify?

Yes. Under **Eligibility**, choose **Specific customers** for a few people or **Customer segments** for a group.

### Do VIP customers need an account to get the discount?

They need a customer profile in the segment and must check out with its email or phone number. Signing in helps, and it’s required for messages that show only to VIPs.

### Can Shopify show different prices to VIP customers?

Its standard discounts don’t change the product page price. You can show a message to signed-in VIPs, or use an app that shows a price to visitors from a private link.

### Why does my VIP see full price?

They may not be signed in, or may be using another email address. Remember that a normal discount shows in the cart or at checkout, not on the product page.

### How many VIPs should I have?

As many as you can treat well. Start with your top 5% by spend over the last year and adjust from there.

**Related:** [How to Set Up VIP Tiers in Your Shopify Store](/blog/shopify-vip-tiers-loyalty) · [Run a Private Sale on Shopify With a Secret Link](/blog/shopify-private-sale-link) · [Tiered Free Gifts on Shopify: Bigger Cart, Better Gift](/blog/shopify-tiered-free-gift) · [First-Order Discount on Shopify: New Customers Only](/blog/shopify-first-order-discount)
