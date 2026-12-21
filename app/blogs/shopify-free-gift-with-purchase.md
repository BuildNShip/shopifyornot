---
title: "Shopify Free Gift With Purchase, Added Automatically"
description: "Part 6 of our Black Friday discounts series: set up a Shopify free gift with purchase that lands in the cart by itself, with variants, auto-remove and drawers."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "Free Gift", "Tutorial"]
keywords: ["shopify free gift with purchase", "shopify automatic free gift", "shopify add free gift to cart", "shopify gift with purchase app", "Hype Discounts gift with purchase"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-free-gift-with-purchase.webp"
    alt: "Poster-style cover: “The gift adds itself” in burgundy beside a gift box and a free mug offer on orders over $75."
---

A Shopify free gift with purchase works best when the shopper doesn’t have to do anything: they reach the spend, and the gift is already in the cart. Hype Discounts can add the gift for them or let them pick one. This guide sets up a BFCM gift and the settings that decide what happens when the cart changes.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 11, 2026.** This is part 6 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 5](/blog/shopify-buy-x-get-y-bogo), Dana set up buy 2 bags, get 1 free on her whole-bean coffee.

Her mugs were next. In past years she had promised “a free mug over $75” in an email, then asked Marcus to slip one into each qualifying order while packing. Some orders got missed, and customers wrote in asking where theirs was.

This year the mug would add itself at $75, and come back out if the cart dropped below it.

## Why it matters for BFCM

A gift offer can go wrong two ways. If the shopper has to add the gift, some won’t. If the gift stays after they remove items, they may pay full price for something they thought was free. Over a busy weekend, fixing either by hand takes time you don’t have.

## When to use it

- **A free product once the cart reaches a spend or quantity:** Gift with Purchase, this part.
- **A free extra unit of the product they bought:** the buy X get Y option in [part 5](/blog/shopify-buy-x-get-y-bogo).
- **A gift as one step on a spend ladder:** Cart Goals in [part 8](/blog/shopify-tiered-discount-spend-more-save-more).
- **A gift at your tasting counter:** auto-add runs only online, so see [part 13](/blog/shopify-pos-and-international-discounts).

## How to set up a free gift with purchase on Shopify

Create a campaign and pick **Gift with Purchase** under **Choose discount type** ([part 2](/blog/shopify-automatic-discount-vs-code) covers the steps). Title, code and **Active dates** live on **Common settings**. On the **Discount** step:

1. Choose your **Target markets**.
2. Set a **Minimum quantity of items** or **Minimum purchase amount** under **Customer buys**.
3. Tick **All products and collections**, or click **Add Products / Collections**.
4. Choose **Auto-add to cart** or **Let the customer choose** under **Customer gets**.
5. Click **Add Products** and pick the gifts.
6. To make only some variants of a gift free, click the edit icon on the gift and pick those variants.
7. Choose **Free**, **Percentage** or **Amount off each** under **At a discounted value**.
8. Click **Save**.
9. Add a **Gift banner** on the **Campaign blocks** step.

It needs the Hype: Discounts app embed.

## Auto-add to cart or let the customer choose?

The docs compare the two:

| | Auto-add to cart | Let the customer choose |
| --- | --- | --- |
| How the gift gets in the cart | Hype adds one of every in-stock gift when the rule is met | The shopper claims it in the Gift banner, so this option needs the block |
| How many | All of them | Up to **products max**, which can’t be more than the gifts you added. At the limit, another pick replaces the oldest |
| Variant | The gift’s first variant, or the first in-stock variant you picked | The shopper picks one of the variants you picked in the Gift banner |
| **Allow customer to remove free gift** | Off (the default): a removed gift is added back. On: it stays out | Not shown |
| **Auto-remove gift when no longer eligible** | Off (the default): the gift stays in the cart at full price once the rule isn’t met. On: it’s removed | No effect: the gift stays in the cart at full price |

Two details are easy to miss. Auto-add adds one of *every* in-stock gift you listed. And a variant of the gift you didn’t pick is charged at its regular price.

## Should the gift come back out?

Check **Auto-remove gift when no longer eligible** before BFCM. Off, a shopper who drops below the minimum keeps the gift at full price. On, Hype takes it out.

## Gift banner wording

The **Gift banner** has three states: **Pending state**, **Unlocked state** and **Added state**. Each takes variables, such as:

`{{eligibility_pending}}` shows the spend still needed (with a minimum quantity of items, it shows the full minimum instead) and `{{discount}}` the gift’s value, so a pending line could read “Add `{{eligibility_pending}}` more for a free mug.” Spell variables exactly, with no spaces inside the braces.

The banner shows only on product pages of products under **Customer buys**, and lists the first rule with that product.

## More than one gift rule

With **Multiple rules** on, Hype auto-adds only the gifts of the first **Auto-add to cart** rule the cart meets, so add the rule with the highest minimum first. If a shopper adds the gift of another rule the cart also meets, checkout discounts it too ([docs](https://discount-docs.usehype.com/docs/gift-with-purchase-89e7ed6a-54cf-4b5d-befe-fc7f0adf7857)).

For a worked example, see [tiered free gifts on Shopify](/blog/shopify-tiered-free-gift).

## Gifts on code and link campaigns

On a code campaign, Hype adds the gift once the code is on the cart. A code typed only at checkout doesn’t add it. A link campaign keeps the code applied while the shopper browses, so it suits an email-list gift.

## When the gift only shows after refreshing the cart drawer

Some theme drawers don’t redraw after Hype adds or removes a gift. In the theme editor, open **App embeds**, then **Hype: Discounts**, and paste the docs’ fix into **Custom JS**, replacing the line inside `refreshCart` with your theme’s cart refresh:

```js
(function () {
  function refreshCart() {
    document.dispatchEvent(new CustomEvent('cache.cart_render', { detail: true }))
  }
  document.addEventListener('hype:free-gifts-added', refreshCart)
  document.addEventListener('hype:free-gifts-removed', refreshCart)
})()
```

Click **Save**. The example suits a theme that redraws on a `cache.cart_render` event.

## Good to know

- **The gift isn’t added?** Check **Customer gets**, the cart against **Customer buys**, and the gift’s stock.
- **The gift stays at full price?** Another product discount may already be on that line. Exclude the gift from the other discount.
- **At POS,** gift auto-add doesn’t run. Staff add the gift to the sale.

Set up but nothing lands in the cart? See [why a free gift isn’t added on Shopify](/blog/shopify-free-gift-not-added-to-cart).

## How Dana uses it now

Dana’s rule is a $75 **Minimum purchase amount**, **Auto-add to cart**, one mug at **Free**, with **Auto-remove gift when no longer eligible** ticked. Marcus no longer adds mugs by hand. Next she wanted shoppers to see how close they were to free shipping, which is part 7.

To stop three items earning three gifts, see [limiting a free gift to one per order](/blog/shopify-limit-free-gift-one-per-order).

To let shoppers pick, see [choosing a free gift before checkout](/blog/shopify-choose-free-gift-popup). For a surprise, see [running a mystery gift](/blog/shopify-mystery-gift-promotion).

For what to give, see [free gift ideas by store type](/blog/shopify-free-gift-ideas). For a sample in every box, see [free samples](/blog/shopify-free-sample-with-every-order).

## FAQ

### How do I add a free gift to the cart automatically on Shopify?

With Hype Discounts, create a Gift with Purchase campaign, set a minimum under Customer buys, and choose Auto-add to cart under Customer gets.

### Why isn’t my Shopify free gift being added to the cart?

The cart must meet Customer buys, and the gift must be in stock and on your online store. A code entered only at checkout doesn’t add it either.

### Why does the free gift stay in the cart at full price?

Auto-remove gift when no longer eligible is off by default. Tick it to remove the gift once the cart no longer qualifies.

### Can customers choose their own free gift?

Yes. Choose Let the customer choose and add a Gift banner. Shoppers claim up to the products max you set.

**Next:** [Shopify Free Shipping Bar That Matches the Real Rule](/blog/shopify-free-shipping-progress-bar).
