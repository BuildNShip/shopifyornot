---
title: "Add Upsells and Free Gifts to Your Shopify Cart"
description: "Add a Shopify cart upsell carousel and free gifts with Hype Cart Drawer: what the drawer does itself, what Hype Discounts handles, and how cart lines look."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Cart Drawer Guides"
tags: ["Hype Cart Drawer", "Cart Drawer", "Upsells", "Tutorial"]
keywords: ["shopify cart upsell", "shopify in-cart upsell", "shopify free gift in cart", "Hype Cart Drawer upsells"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cart-upsells-free-gifts.webp"
    alt: "Poster-style cover: “One more thing in the cart” beside a cart drawer with a recommended $18 mug and a free gift line"
---

A Shopify cart upsell works best when the extra product is one tap away, right where the shopper is already looking at their order. In Hype Cart Drawer, that’s the **Product recommendations** module, and earned gifts sit in a **Free gifts** module beside it. One of those the drawer runs itself; the other needs Hype Discounts.

We’re a Shopify agency, and we don’t build Hype Cart Drawer or have any tie to its developer. This guide is an independent walkthrough based on [Hype Cart Drawer’s public documentation](https://cart-docs.usehype.com/).

**Steps checked against the Hype Cart Drawer docs on December 10, 2026.** This is one of our [Hype Cart Drawer guides](/blog/hype-cart-drawer-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Most Ridgeline Roasters orders are a single $24 bag of coffee. Dana Whitfield knows many of those shoppers brew with a dripper, and a mug makes the bag a gift.

She decided to show her $32 dripper and $18 mug in the cart drawer, and to offer a free tasting sample once a cart reaches $100. The sample comes from a Hype Discounts Cart Goals campaign she already runs, shown inside the drawer.

## When to use it

- **You want an in-cart upsell without a separate upsell app.**
- **You run Hype Discounts Cart Goals** and want shoppers to pick their gift in the drawer. For the goals bar itself, see our [cart drawer progress bar guide](/blog/shopify-cart-drawer-progress-bar).
- **You want Hype Discounts to add a gift on its own:** see our [free gift with purchase guide](/blog/shopify-free-gift-with-purchase).

## Who does what: the drawer vs Hype Discounts

Hype Cart Drawer is its own app, separate from Hype Discounts and Hype Bundles. Each installs on its own and has its own setup, permissions and plan.

| Feature | Which app does it |
| --- | --- |
| **Product recommendations** carousel | Hype Cart Drawer, on its own |
| Free gift tiers and the gift’s discount | Hype Discounts, in a Cart Goals campaign |
| Showing the gift so shoppers can add it | Hype Cart Drawer’s **Free gifts** module, once a campaign is linked |
| Bundles shown as one line | Hype Bundles creates them; the drawer shows them with nothing to set up |

[Hype Upsell](/blog/hype-upsell-review) offers don’t show in the drawer. The docs point to the drawer’s own **Product recommendations** module instead.

## How to add product recommendations to your Shopify cart

**Product recommendations** shows a carousel of products in the drawer, each with a button that adds it to the cart. It starts off in every new cart.

1. In the cart editor, open **Product recommendations** in the module list.
2. Turn on its switch.
3. Choose **Manual picks** or **Automatic recommendations** under **Product source**.
4. For **Manual picks**, click **Pick products** and select up to 12. The card adds the first variant you select.
5. For **Automatic recommendations**, set **Maximum products** from 1 to 10. The default is 4.
6. Change the text fields if you want, then click **Save**.

| Field | Default |
| --- | --- |
| **Title** | Complete your order |
| **CTA label** | Add |
| **Add failed label** | Could not add. Try again. |

![Hype Cart Drawer listing art: a recommended product with an Add button inside the cart drawer](/blog/hype-cart/listing-upsells.webp)

*Image: Hype Cart Drawer App Store listing.*

## Manual picks or automatic recommendations?

| | Manual picks | Automatic recommendations |
| --- | --- | --- |
| Where products come from | Products you choose | Shopify, based on the cart’s items |
| Badge, like Bestseller | Yes, per product | No |
| How many | Up to 12 | 1 to 10, default 4 |

Automatic recommendations skip products already in the cart, and the editor preview doesn’t show them: they only appear on your store. Either way, the carousel hides while the cart is empty and skips sold-out or unpublished products. A compare-at price shows struck through next to the price, but the drawer doesn’t add a discount badge.

## How to show free gifts in the Shopify cart drawer

The **Free gifts** module lets shoppers add a gift they’ve earned. The gifts come from a Hype Discounts Cart Goals campaign linked to the cart, and Hype Discounts applies the rewards. You need both apps installed.

First, link the campaign in Hype Discounts:

1. Open the campaign’s **Campaign blocks** step in Hype Discounts.
2. Click **Add campaign block** on the **Storewide** tab.
3. Choose **Hype progress bar (in Hype Cart)**.
4. Keep **All carts** under **Show in**, or choose **Specific carts**.
5. Click **Save**, then turn on the cart’s **Progress bar** module in Hype Cart Drawer and click **Save**.

Then turn on the gifts in Hype Cart Drawer:

1. Open **Free gifts** in the **Footer** group of the module list.
2. Turn on its switch.
3. Choose a **Layout**: **List** shows every gift, **Carousel** shows one at a time.
4. Click **Save**.

**Celebrate with confetti** and **Show a gift badge** are on by default. The area shows at the top of the cart footer while there’s a gift to add. A gift with several variants has a picker, and when shoppers choose between gifts, **Add** becomes **Swap** once they’ve chosen as many as the tier allows.

## What happens when the cart changes

- **With Auto-add to cart and the Hype Discounts app embed on,** Hype Discounts adds the gifts itself.
- **If the cart falls below the tier,** the gift is removed when **Auto-remove gift when no longer eligible** is on. Otherwise it stays at its regular price.
- **Gift with Purchase campaigns don’t show** in **Free gifts**. Only a linked Cart Goals campaign does.

## How products look in the cart

**Products in cart** lists the image, title, variant, price, a quantity stepper and a remove button. It’s on in every new cart.

| Field | Where it shows | Default |
| --- | --- | --- |
| **Empty cart message** | In place of the list when the cart is empty | Your cart is empty. |
| **Continue shopping button** | Under the empty cart message. It closes the drawer | Continue shopping |
| **Loading message** | Read out by screen readers while the cart loads | Loading… |

A discounted line shows its original price struck through and a badge like “Save 10%”. A Hype Bundles bundle merged into one line lists its products under it, has no quantity stepper, and its remove button removes the whole bundle.

## Good to know

- **Hype Cart Drawer is its own app,** so free gifts need Hype Discounts installed and a Cart Goals campaign; the drawer doesn’t create gifts.
- **Free gifts stays at the top of the footer.** You can switch it off, but not move or remove it.
- **Progress bar, Free gifts and Product recommendations hide** while the cart is empty.
- **With no campaign linked,** the editor preview shows one of your products as an example gift.
- **Clearing a Products in cart field restores its default,** so you can’t hide the **Continue shopping** button that way.

## How Dana uses it now

Dana uses **Manual picks** with her dripper and mug, and a Bestseller **Badge** on the dripper. Her Cart Goals campaign in Hype Discounts is linked to the cart, so shoppers who reach $100 pick their sample in **Free gifts**.

## FAQ

### How do I add an upsell to my Shopify cart drawer?

Turn on **Product recommendations** in Hype Cart Drawer, choose **Manual picks** or **Automatic recommendations**, and click **Save**.

### Do Hype Upsell offers show in Hype Cart Drawer?

No. The drawer uses its own **Product recommendations** module.

### Why isn’t my free gift showing in the cart drawer?

The module may be off, the cart may not be linked to a Cart Goals campaign with a free gift tier, or no gift is unlocked and in stock.

### Can Hype Cart Drawer give free gifts without Hype Discounts?

No. The gifts come from a Hype Discounts Cart Goals campaign linked to the cart.

### Why don’t automatic recommendations show in the editor?

They come from Shopify based on the cart’s items, and the editor preview doesn’t show them. Check on your store.

**Next:** [Shopify Cart Drawer Sections, Explained One by One](/blog/shopify-cart-drawer-sections).
