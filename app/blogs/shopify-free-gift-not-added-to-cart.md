---
title: "Free Gift Not Added to Cart on Shopify? Fix It"
description: "Free gift not adding to cart on Shopify? Shopify’s own discount never adds it. In Hype Discounts, check the gift choice, the minimum, the code and the stock."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Discounts", "Free Gift", "Troubleshooting"]
keywords: ["free gift not adding to cart shopify", "shopify free gift not showing in cart", "shopify gift with purchase not working", "shopify automatic gift not added"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-free-gift-not-added-to-cart.webp"
    alt: "Poster reading “Free gift not added?” beside a checklist: app embed – on?; minimum – reached?; code – on the cart?; gift – in stock?"
---

If a free gift is not adding to the cart on Shopify, first check what made the offer. Shopify’s own **Buy X get Y** discount never adds the gift: the shopper has to. An app such as Hype Discounts can add it, but only when the rule is set to auto-add, the cart qualifies and the gift is in stock.

This guide works through the causes in order. If you haven’t built the offer yet, start with our [free gift with purchase set-up guide](/blog/shopify-free-gift-with-purchase).

We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield emailed Ridgeline Roasters customers a code, `COZY`, for a free tasting spoon on orders over $60. She tried it herself: three $24 bags in the cart, on to checkout, code typed in. No spoon.

Her earlier gift, a mug on an automatic campaign, had always landed in the cart on its own. She used the same settings this time, so she assumed the app had stopped working. The difference was where the code went in.

## Find your cause first

| What you see | Likely cause | Go to |
| --- | --- | --- |
| The offer was made in Shopify under **Discounts** | Shopify doesn’t add gifts | Check 1 |
| The gift never appears for anyone | **Let the customer choose** is on, or the app embed is off | Check 2 |
| It appears for some carts only | The minimum isn’t met, or another rule was met first | Check 3 |
| It fails when the code is typed at checkout | The code was never on the cart | Check 4 |
| It worked last week | The gift is out of stock or off your online store | Check 5 |
| The gift is there, at full price | Another product discount is on it | Check 6 |
| The gift appears after a page refresh | The cart drawer doesn’t redraw | Check 7 |

## Check 1: Is it Shopify’s own Buy X get Y discount?

Open **Discounts** in your Shopify admin and see what type the offer is. If it’s **Buy X get Y**, nothing is wrong. Shopify’s [Buy X get Y page](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) says customers must add all items themselves, and the “get” item is never added automatically.

You have two choices:

- **Keep it and say so.** Write the offer as an instruction: “Add a mug to your cart and it’s free over $60.” Link the words to the gift’s product page.
- **Use an app that adds the gift.** The rest of this guide uses Hype Discounts’ Gift with Purchase as the example.

## Check 2: Free gift not adding to cart: is auto-add on?

In Hype Discounts, only one of the two gift options adds anything. Open the campaign’s **Discount** step and look under **Customer gets**.

1. If it says **Auto-add to cart**, Hype adds one of every in-stock gift once the rule is met. Move on to step 3.
2. If it says **Let the customer choose**, the shopper claims the gift in the **Gift banner**. Either switch to auto-add, or add that block in the **Campaign blocks** step. Without it, there’s nowhere to claim the gift.
3. On **Home** in Hype, click the count on the **App Embeds** card and check that Hype is enabled.
4. Check that the campaign shows as **Active**, not **Draft**, **Scheduled** or **Expired**.

The **Gift banner** only shows on product pages of products listed under **Customer buys**. If you look for it on the gift’s own page, you won’t find it.

For buy two, get one offers, use **Minimum quantity of items**. With a **Minimum purchase amount**, Hype doesn’t add the free unit.

## Check 3: Does the cart really meet the rule?

Look at **Customer buys** and count only what the rule counts:

- **The right products.** If you picked specific products or collections, check that the ones in your cart are included.
- **The price after earlier discounts.** In a campaign with several discounts, each minimum spend counts the product discounts listed above it. A $62 cart can fall below $60.
- **Not shipping.** Hype’s docs say shipping doesn’t count toward a minimum.
- **The market.** A shopper outside the discount’s **Target markets** doesn’t get it.

With several gift rules, Hype auto-adds only the gifts of the first **Auto-add to cart** rule the cart meets. List the highest minimum first; our [tiered free gift guide](/blog/shopify-tiered-free-gift) shows the order.

For how each kind of minimum is worked out, see [minimum spend before or after discounts](/blog/shopify-minimum-spend-before-after-discount).

## Check 4: Was the code entered only at checkout?

This is the one that catches email offers. Hype’s [gift with purchase page](https://discount-docs.usehype.com/docs/gift-with-purchase-89e7ed6a-54cf-4b5d-befe-fc7f0adf7857) says that on a campaign with a code, Hype adds the gift once the code is on the cart, and a code entered only at checkout doesn’t add it.

Two ways around it:

- **Send a link, not just a code.** A [link campaign](https://discount-docs.usehype.com/docs/automatic-code-and-link-campaigns-eafd70e7-62ba-4896-9668-141446d5ddf8) keeps the code applied while the customer browses, and the link works on any page of your store.
- **Make the campaign automatic** if the gift is for everyone. No code is needed.

## Check 5: Is the gift in stock and on your online store?

Hype adds a gift only if it’s in stock and available on your online store. Open the gift in **Products** and check both.

If you limited the gift to certain variants, check the stock of those variants. Hype adds the gift’s first variant, or the first in-stock variant you picked.

## Check 6: The gift is in the cart at full price

Here the adding worked and the discount didn’t. The usual reasons:

- **Another product discount is on the gift.** A sitewide sale that includes the gift is the common one. Exclude the gift from the other discount.
- **The wrong variant.** A variant you didn’t pick is charged at its regular price.
- **The cart no longer qualifies.** **Auto-remove gift when no longer eligible** is off by default, so a gift stays at full price after the shopper removes items. Tick it to have the gift taken out.

## Check 7: The gift shows only after a refresh

Some themes’ cart drawers don’t redraw when Hype changes the cart. The gift is there, but the drawer shows the old list. The docs give a [short snippet for Custom JS](https://discount-docs.usehype.com/docs/my-campaign-or-block-doesn-t-show-3b37e113-3996-4645-a361-3446dc5b89c9) in the Hype app embed; you or your developer replace one line with your theme’s cart refresh.

## What about Buy it now buttons?

A **Buy it now** button [skips the cart](https://help.shopify.com/en/manual/online-store/dynamic-checkout) and goes to checkout. Hype’s docs describe adding the gift to the cart, and they don’t say what happens when a shopper skips it. Test that button with a qualifying quantity before you promise the gift. If the gift doesn’t arrive, hide the button on those products while the offer runs.

Shopify POS is different: gift auto-add runs only on your online store, so staff add the gift to the sale.

## How Dana handles it now

Dana’s code worked; it just reached the order too late to add anything. She rebuilt the offer as a link campaign and put the link behind the button in her email. The code is now on the cart from the first page, and the spoon drops in when the cart passes $60.

She also excluded the spoon from her sitewide sale and ticked the auto-remove setting. Before each send, she opens the email’s own link in a private window and fills a cart.

If your gift list is very long, see [keeping a 100+ choice free gift working](/blog/shopify-free-gift-many-choices).

## FAQ

### Does Shopify add a free gift to the cart automatically?

Not with its built-in **Buy X get Y** discount. Shopify says customers must add every item themselves. An app can add it.

### Why does my free gift work for some customers and not others?

Usually the cart falls short of the minimum, the shopper is in a market you didn’t include, or they typed the code at checkout instead of using it on the cart.

### Why was only one of my two gifts added?

If they belong to different rules, Hype adds only the gifts of the first auto-add rule the cart meets. Put both gifts in the same rule if you want both added.

### Why does the free gift come back after a customer removes it?

**Allow customer to remove free gift** is off by default, so a removed gift is added back. Turn it on to let shoppers decline.

**Related:** [Shopify Free Gift With Purchase, Added Automatically](/blog/shopify-free-gift-with-purchase) · [Tiered Free Gifts on Shopify: Bigger Cart, Better Gift](/blog/shopify-tiered-free-gift) · [Shopify Discount Not Working? A BFCM Fix List](/blog/shopify-discount-not-working) · [Minimum Spend: Before or After Discounts on Shopify?](/blog/shopify-minimum-spend-before-after-discount)
