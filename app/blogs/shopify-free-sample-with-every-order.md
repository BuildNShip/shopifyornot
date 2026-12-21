---
title: "Add a Free Sample to Every Shopify Order"
description: "Add a free sample with every order on Shopify: a packing slip line, a Buy X get Y discount or an app, plus cost math, a sample chart and a follow-up email."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Free Gifts", "Samples", "Packing Slips", "Shopify Flow", "Hype Discounts"]
keywords: ["free sample with order shopify", "add free sample to every order shopify", "shopify free samples", "shopify sample product"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-free-sample-with-every-order.webp"
    alt: "Poster reading “A sample in every box” beside a checklist: packing slip – no app; buy x get y – shopper adds it; app – adds it; cost – $0.86 a box"
---

The easiest way to put a free sample with every order on Shopify is to skip the cart: print a reminder on the packing slip and have the packer drop one in. If the sample needs its own line on the order, use a Buy X get Y discount, where the shopper adds it, or an app that adds it for them.

Most small stores should start with the packing slip.

We’re a Shopify agency, and we don’t build Hype Discounts, the app used as an example here. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

At Ridgeline Roasters, Dana Whitfield bought 500 small pouches so every order could include a 2 oz taste of another coffee. Two weeks in, a regular wrote back: his “something new to try” was the same Colombia he’d ordered three pounds of.

The packers had been grabbing from the nearest bin, and nobody could say who had received which coffee.

## Three ways to add a free sample with an order on Shopify

| | Packer adds it | Buy X get Y | App adds it |
| --- | --- | --- | --- |
| App needed | No | No | Yes |
| Shopper does something | No | Must add it to the cart | No |
| Shows on the order | No | Yes | Yes |
| Shopify counts the stock | No | Yes | Yes, if you track it |
| Best for | A surprise in every box | Letting shoppers pick a sample | A sample you advertise and track |

## Way 1: Put it on the packing slip

1. Go to **Settings > Shipping and delivery**.
2. Under **Documents**, click your [packing slip template](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/customizing-packing-slips). Keep a copy of the current code.
3. Paste this near the top, above the item list.
4. Click **Preview**, choose an order, then click **Save**.

```liquid
{% comment %} Sample line, US orders only. Change the coffee each month. {% endcomment %}
{% if shipping_address.country_code == "US" %}
  <p><strong>SAMPLE:</strong> Kenya 2 oz. If Kenya is in this order, pack Peru.</p>
{% endif %}
```

`shipping_address.country_code` is one of Shopify’s [packing slip variables](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/packing-slip-variable-reference). We haven’t run this on a live store, so test it on one order first.

### Record who got what

Use Shopify Flow to tag each order:

1. Start with the [**Order created**](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-created) trigger.
2. Add the [**Add order tags**](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-order-tags) action with a tag such as `sample-kenya-jan`.
3. Change the tag when you change the sample.

If a packer makes a swap, they change the tag. You can then [filter orders by tag](https://help.shopify.com/en/manual/fulfillment/managing-orders/viewing-orders/filtering-orders).

## Way 2: Let shoppers add a sample

1. Create a product for each sample, with a real price and tracked stock. Put them in a “Samples” collection.
2. Go to **Discounts > Create discount > Buy X get Y** and choose **Automatic discount**.
3. Under **Customer buys**, set a minimum quantity of 1 and choose a collection that leaves out the samples.
4. Under **Customer gets**, set the quantity to 1, choose “Samples” and pick **Free**.
5. Tick **Set the maximum number of uses per order**, enter 1 and save.

Shopify [never adds the free item to the cart](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) by itself. Say “Add one free sample” on the cart page and link to the collection, or most people won’t know it’s there.

## Way 3: Have an app add it

Hype Discounts has a [Gift with Purchase](https://discount-docs.usehype.com/docs/gift-with-purchase-89e7ed6a-54cf-4b5d-befe-fc7f0adf7857) type that puts the sample in the cart:

1. Set **Minimum quantity of items** to 1 and choose the products that count. Leave out the sample itself.
2. Choose **Auto-add to cart** and add **one** sample. Hype adds one of every in-stock gift on the list, so three samples means three in the cart.
3. Choose **Free**.
4. Turn on **Allow customer to remove free gift**. It’s off by default, and a removed sample comes straight back. Someone with an allergy should be able to say no.
5. Turn on **Auto-remove gift when no longer eligible**.

Three limits: it needs the app embed, it doesn’t run at POS, and it doesn’t look at what else is in the cart to choose a different coffee. Our [free gift guide](/blog/shopify-free-gift-with-purchase) covers the other settings.

## Which sample goes in which box?

Send something they didn’t buy but have a reason to like. Write the rule down so nobody has to guess. Dana’s:

| If the order has | Send | Never send |
| --- | --- | --- |
| Dark roast | Medium roast | Another dark |
| Light single origin | A different light origin | Flavored |
| Decaf only | The other decaf | Anything with caffeine |
| Ground coffee | The sample, ground | Whole beans |
| Gear only, no coffee | Best-selling medium | Decaf |

**Repeat customers.** Change the sample on the first of each month. Someone who orders monthly gets a new one each time, and you don’t have to look up their history. For weekly buyers, check the tags on their earlier orders.

## What does it cost?

This example is illustrative. Dana sends 400 orders a month.

| Item | Per order | Per month |
| --- | --- | --- |
| 2 oz of coffee | $0.70 | $280.00 |
| Pouch | $0.12 | $48.00 |
| Label | $0.04 | $16.00 |
| **Total** | **$0.86** | **$344.00** |

She makes $9.60 on a full bag. $344 ÷ $9.60 = 35.8, so the samples pay for themselves if they lead to **36 extra bags** a month, about one for every 11 orders.

Also weigh a packed box with the sample in it. Two ounces can push a parcel into the next price band.

## Keep the stock straight

- **Packer method:** Shopify doesn’t know the samples left. Count the pouches weekly, and lower the stock of the coffee you filled them from.
- **Buy X get Y or app:** make each sample its own product with tracked stock. Turn off **Continue selling when out of stock**.

## Allergens, customs and the word “free”

- **Allergens.** In the US, the FDA lists [nine major food allergens](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies) that packaged food labels must name.
- **International parcels.** A free sample still needs a value on the customs invoice: US rules ask for [the value of each item](https://www.law.cornell.edu/cfr/text/19/141.86) even when goods weren’t sold. Our [commercial invoice guide](/blog/shopify-commercial-invoice-customs) shows the wording. To skip the paperwork, the code above prints for US orders only.
- **The word “free”.** The FTC’s guide says a “free” offer tied to buying a product generally [shouldn’t run for more than six months in twelve](https://www.law.cornell.edu/cfr/text/16/251.1) for the same size of product in one area. If yours is permanent, “Every order includes a 2 oz sample” is a safer line.

## The follow-up email

Send this about ten days after delivery:

> **Subject:** How was the Kenya?
>
> Hi [first name],
>
> We put a 2 oz pouch of our Kenya in your last box. It’s brighter than what you ordered: think blackcurrant and grapefruit.
>
> If you liked it, the 12 oz bag is here: [link]
>
> Not for you? Reply and tell us. We’ll send something different next time.
>
> Dana

If the sample was a product on the order, build the list with a [customer segment](https://help.shopify.com/en/manual/customers/customer-segmentation/reference-guide/shopify-segments), using your sample’s product ID:

```
products_purchased MATCHES (id = 2012162031638, date BETWEEN 2027-01-01 AND 2027-01-31)
```

If the packer added it, leave out the `id` part to reach everyone who ordered that month. Send only to people who agreed to marketing email.

## How Dana handles it now

Dana stayed with the packing slip. The line names January’s sample and a backup, the chart is taped above the packing table, and Flow tags each order.

On the first of the month she changes three things: the slip, the tag and the email.

## FAQ

### Can the packing slip choose the sample by itself?

The simple code above can’t. It prints the same line on every US order, and the packer makes the swap.

### Can Shopify add a free product to every order automatically?

Not with its own discounts. The shopper has to add the free item to the cart. An app can add it, or your packer can.

### Should the sample be a $0 product?

No. Give it a real price and let the discount make it free. Otherwise anyone who finds the page can order samples alone.

### How do I limit it to one sample per order?

Set the maximum uses per order to 1. See [limiting a gift to one per order](/blog/shopify-limit-free-gift-one-per-order).

**Related:** [Shopify Free Gift With Purchase, Added Automatically](/blog/shopify-free-gift-with-purchase) · [Let Shoppers Choose a Free Gift Before Checkout on Shopify](/blog/shopify-choose-free-gift-popup) · [Free Gift Ideas That Cost Less Than a Discount](/blog/shopify-free-gift-ideas) · [Add a Thank-You Note and QR Code to Shopify Packing Slips](/blog/shopify-packing-slip-thank-you-message-qr)
