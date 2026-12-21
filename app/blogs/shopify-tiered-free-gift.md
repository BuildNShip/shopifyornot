---
title: "Tiered Free Gifts on Shopify: Bigger Cart, Better Gift"
description: "Set up a tiered gift with purchase on Shopify: a small gift at $50, a better one at $100, in the right rule order, with one gift per cart and a margin check."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Discounts", "Free Gift", "Tiered Discounts", "Tutorial"]
keywords: ["tiered gift with purchase shopify", "shopify tiered free gift", "shopify spend more get better gift", "shopify multiple free gifts"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-tiered-free-gift.webp"
    alt: "Poster reading “Bigger cart better gift” beside a checklist: $50 – mini; $100 – full size; add first – highest rule; check – your margin"
---

For a tiered gift with purchase on Shopify, such as a mini at $50 and a full size at $100, create one rule per spend level and list the highest one first. Shopify’s own discounts can price the gifts, but the shopper has to add them. An app can add the right one for them.

The hard part isn’t making the tiers. It’s stopping a $100 cart from leaving with both gifts, or with only the small one.

We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield wanted January carts at Ridgeline Roasters to go past $50. Her plan was a 2 oz sample of her winter blend over $50, and a full 12 oz bag of it over $100.

She added the $50 rule, then the $100 rule. Her $110 test cart got the sample and no bag. The app had done what it was told: it stopped at the first rule that matched.

## Which set-up fits your tiers?

| You want | Use |
| --- | --- |
| Gifts at two or more spend levels, one gift each | Gift with Purchase with **Multiple rules** |
| Gifts mixed with free shipping or money off, and a progress bar | Cart Goals |
| More free units of the same product at higher quantities | Buy X get Y with **Tiered gift quantities** |
| No app, and shoppers add the gift themselves | Two Shopify Buy X get Y discounts |

## Option 1: Tiered gift with purchase using Multiple rules

If you’ve never made a gift campaign, our [free gift set-up guide](/blog/shopify-free-gift-with-purchase) covers every field. For tiers, the order is what matters. On the campaign’s **Discount** step:

1. Choose Gift with Purchase and turn on **Multiple rules**.
2. Make the **highest** tier first. Under **Customer buys**, choose the products that count and set **Minimum purchase amount** to 100.
3. Under **Customer gets**, choose **Auto-add to cart** and add only the full-size gift.
4. Under **At a discounted value**, choose **Free**.
5. Tick **Auto-remove gift when no longer eligible**.
6. Add the second rule with a minimum of 50 and only the mini as its gift. Use the same settings.
7. Click **Save**.

Why highest first? Hype’s [gift with purchase page](https://discount-docs.usehype.com/docs/gift-with-purchase-89e7ed6a-54cf-4b5d-befe-fc7f0adf7857) says it auto-adds only the gifts of the first **Auto-add to cart** rule the cart meets. A $110 cart meets both rules, so whichever comes first wins.

| Cart | $50 rule first | $100 rule first |
| --- | --- | --- |
| $40 | No gift | No gift |
| $60 | Mini | Mini |
| $110 | Mini | Full size |

### Can a shopper still end up with both?

Possibly. The docs say that if a shopper adds the gift of another rule the cart also meets, checkout discounts that one too. So at $110, someone who adds the mini themselves can get it free alongside the full size.

To make it less likely, use a gift that isn’t listed in your collections.

The docs don’t say what happens to a mini that was added at $55 when the cart then grows past $100. Test it: build a cart slowly through both levels, rather than starting at $110.

## Option 2: Gift tiers in Cart Goals

Cart Goals is a ladder of spend levels, each with a reward. It comes with a **Progress banner** that tells shoppers how far they are from the next one, which suits an offer meant to raise the cart.

1. Create a Cart Goals discount and choose what counts under **Customer buys from**.
2. Set **Minimum subtotal** for **Tier 1** to 50, click **Select what customer gets...** and choose **Free gifts** with the mini.
3. Click **Add Tier**, set 100 and choose the full-size gift.
4. Choose how rewards add up (below).
5. Click **Save**, then add a **Progress banner** in **Campaign blocks**.

Tiers go from low to high here, the opposite of Multiple rules. Hype’s [Cart Goals page](https://discount-docs.usehype.com/docs/cart-goals-8c4791b7-2ffa-40e6-9044-d4dad654adff) says auto-add gives the gifts of the highest gift tier reached.

| Setting | On a $110 cart |
| --- | --- |
| **Grant reward for the latest completed goal** | The reward for the $100 goal only |
| **Grant reward for all completed goals** | The full size is added, and the shopper can claim the mini in the **Progress banner** |

For one gift per cart, choose the latest completed goal. But if your ladder also has free shipping at a lower level, that setting drops the free shipping once a higher goal is reached. Our [spend more, save more guide](/blog/shopify-tiered-discount-spend-more-save-more) covers mixed ladders.

Only products under **Customer buys from** count toward the goals.

## Letting shoppers choose one of several gifts

Choose **Let the customer choose** instead of auto-add, add the gifts, and set **products max** to 1. When a shopper picks another gift, it replaces the first. They choose in the **Gift banner** (Gift with Purchase) or the **Progress banner** (Cart Goals), so you need that block.

Auto-add does the opposite: it adds one of *every* in-stock gift in the rule. Put two gifts in one auto-add rule and the cart gets two.

Auto-remove has no effect here: the gift stays at full price if the cart drops below the minimum.

## Tiers by quantity, not spend

“Buy 5, get 1 free; buy 9, get 3 free” is a different offer, because the gift is more of what they bought. Tick **Gifts will be the same as selected products (BXGY)**, then **Tiered gift quantities**, and click **Add tier** for each pair. The highest tier reached applies. It needs **Minimum quantity of items**. See our [buy X get Y guide](/blog/shopify-buy-x-get-y-bogo).

## Can you do it without an app?

Partly. Create two automatic **Buy X get Y** discounts in Shopify, one with a minimum purchase amount of $50 for the mini and one with $100 for the full size. On each, set the gift quantity to 1, choose **Free**, and set the maximum number of uses per order to 1.

Leave **Product discounts** unticked under **Combinations** on both. When two discounts can’t combine, Shopify [applies the best one for the cart](https://help.shopify.com/en/manual/discounts/discount-combinations).

The limit is the adding: Shopify says the “get” item [is never added automatically](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y). Your banner has to tell shoppers to add their gift.

## Check the margin before you pick the gifts

Count each gift at what it costs you, not its price. This example is illustrative: a 60% margin, a mini that costs $2 and a full size that costs $9.

| Cart | Gross profit before the gift | Gift cost | Left |
| --- | --- | --- | --- |
| $45, no gift | $27 | $0 | $27 |
| $50, mini | $30 | $2 | $28 |
| $95, mini | $57 | $2 | $55 |
| $100, full size | $60 | $9 | $51 |

The last two rows are the warning. A shopper who goes from $95 to $100 leaves you $4 worse off. The top tier pays only if it pulls carts up from well below it. Look at your recent orders first: if many already sit just over $100, set the tier higher. Our [discount break-even guide](/blog/shopify-discount-break-even-math) has the wider math.

## How Dana handles it now

Dana moved the $100 rule above the $50 rule, and the same $110 cart got the 12 oz bag. She then made the sample a separate product that isn’t in any collection, so nobody adds it by accident.

Her test takes three carts: one just under $50, one just over it, and one built up from there past $100. After that she removes items to see the gift leave. She runs it each time she changes a tier.

For a simple one-gift cap, see [limiting a free gift to one per order](/blog/shopify-limit-free-gift-one-per-order).

Offering a choice? See [where shoppers can pick a free gift](/blog/shopify-choose-free-gift-popup).

For what to give at each level, see [gift ideas that cost less than a discount](/blog/shopify-free-gift-ideas).

## FAQ

### How do I give different free gifts at different spend levels on Shopify?

Make one rule per level. In Hype Discounts, turn on **Multiple rules** in Gift with Purchase and list the highest minimum first, or use Cart Goals tiers.

### Why does my $100 cart get the $50 gift?

The $50 rule is probably listed first. Hype auto-adds only the gifts of the first auto-add rule the cart meets.

### How do I stop customers from getting two free gifts?

Put one gift in each auto-add rule. In Cart Goals, use **Grant reward for the latest completed goal**. If shoppers choose, set **products max** to 1.

### Can gift tiers use different amounts in other countries?

Yes. Under **Target markets**, tick **Customize amounts for each market** and set the minimum for each market. Without that, Shopify converts your main amount at checkout.

**Related:** [Shopify Free Gift With Purchase, Added Automatically](/blog/shopify-free-gift-with-purchase) · [Free Gift Not Added to Cart on Shopify? Fix It](/blog/shopify-free-gift-not-added-to-cart) · [Shopify Cart Drawer Progress Bar From Cart Goals](/blog/shopify-cart-drawer-progress-bar) · [How Much More Must You Sell to Afford a Discount?](/blog/shopify-discount-break-even-math)
