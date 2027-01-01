---
title: "Add Shipping Protection to Your Shopify Cart Drawer"
description: "Add a shipping protection toggle to your Shopify cart drawer with Hype Cart Drawer: create the fee product, set it up, and see what you still handle yourself."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Cart Drawer Guides"
tags: ["Hype Cart Drawer", "Cart Drawer", "Shipping Protection", "Tutorial"]
keywords: ["shopify shipping protection", "shipping protection cart drawer", "shopify package protection fee", "Hype Cart Drawer shipping protection"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-shipping-protection-cart.webp"
    alt: "Poster-style cover: a shipping protection toggle in the cart drawer"
---

Shipping protection in a Shopify cart drawer is a small toggle that adds a fee to the order, usually to cover a parcel that’s lost or damaged in transit. In Hype Cart Drawer, it’s a module that puts a product you choose into the cart. This guide covers the set-up and, just as important, what the module doesn’t do for you.

We’re a Shopify agency, and we don’t build Hype Cart Drawer or have any tie to its developer. This guide is an independent walkthrough based on [Hype Cart Drawer’s public documentation](https://cart-docs.usehype.com/).

**Steps checked against the Hype Cart Drawer docs on December 11, 2026.** This is one of our [Hype Cart Drawer guides](/blog/hype-cart-drawer-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield sells glass drippers and ceramic mugs alongside her coffee at Ridgeline Roasters. A few breakages in transit got her thinking about offering shipping protection. Before switching anything on, she wanted to know where the money goes, who handles a broken mug, and whether shoppers can opt out.

## When to use it

- **You want an optional fee at the cart** that shoppers can turn on or off.
- **You want to see the other modules first:** our [cart drawer sections guide](/blog/shopify-cart-drawer-sections) covers each one briefly, including this one.
- **You sell fragile or high-value items** and want shoppers to choose whether to pay for cover.

## How the module works

The **Shipping protection** module adds a toggle to the drawer. When it’s on, a product you created in Shopify goes into the cart as a normal line, at that product’s price. That’s all it does: there’s no insurance policy or claims service behind it in the docs. The module starts off in every new cart.

## Step 1: Create the protection product in Shopify

1. In your Shopify admin, go to **Products** and click **Add product** ([Shopify Help](https://help.shopify.com/en/manual/products/add-update-products)).
2. Give it a clear title, such as “Shipping protection”.
3. Set the **Price** to what you want to charge.
4. Make sure the product is active.
5. Click **Save**.

The Hype docs only ask for an active product, priced at what you want to charge. Shopify’s **Publishing** section controls which sales channels and markets a product is available in, so if your cart drawer runs in several markets, we’d suggest checking the product is available in each of them.

If you want different fees, you can give the product variants. You pick one variant in the next step.

## Step 2: Turn on the module

1. In the cart editor, open **Shipping protection** in the module list.
2. Turn on its switch.
3. Click **Pick product** and select your product. If it has variants, select the one to charge for.
4. Turn on **On by default** if you want it added automatically. Selling in India? Read about [basket sneaking](/blog/basket-sneaking-shopify-add-ons) first.
5. Change the text fields if you want. `{amount}` prints the price.
6. Click **Save**.

| Field | Default |
| --- | --- |
| **Title** | `Shipping protection - {amount}` |
| **Description** | `Covers loss or damage in transit` |

Until you pick a product, the toggle shows but adds nothing and charges nothing ([docs](https://cart-docs.usehype.com/docs/shipping-protection-a938ce0a-0daf-426a-bdd3-072c3899e9c5)).

## What shoppers see

- **The toggle hides while the cart is empty.** It appears once there’s an item.
- **On by default adds the product once per visit,** when the cart has an item.
- **A shopper who turns it off keeps it off for that visit.** It won’t switch itself back on.
- **The product also shows in Products in cart,** because it’s a normal cart line.
- **The price comes from the product in Shopify.** To change the fee, change the product’s price, not the module.

## What you still handle yourself

The module adds a product to the cart. Everything after that is your store’s process. The docs don’t describe claims, coverage or payouts, so these are decisions for you:

- **What the fee covers.** The default description says “Covers loss or damage in transit”. Make sure that matches what you’ll actually do, and edit it if not.
- **How shoppers claim.** We’d suggest a short page or FAQ entry explaining how to report a lost or damaged parcel, and linking it from your shipping policy.
- **Replacing or refunding.** You’ll do that from the Shopify order, as with any other item.
- **How the fee interacts with your other settings.** Because it’s a normal product, check how your discounts, taxes and any free shipping threshold treat it. Place a test order to see the totals.

## Translate and style it

If your store publishes more than one language, a translate icon appears beside the module’s text fields. Click it, type each language or click **Auto-translate empty**, click **Done**, then **Save**. The product’s own name comes from Shopify and isn’t translated here.

To restyle it with **Custom CSS** in **Advanced**, the module exposes the parts `protection`, `toggle-track` and `toggle-knob`, and variables such as `--hype-cd-knob` for the toggle knob. Our [CSS and JavaScript guide](/blog/shopify-cart-drawer-css-javascript) explains how parts and variables work.

## See whether shoppers keep it

Hype Cart Drawer’s **Add. revenue** number counts the value of products added from inside the drawer, and the docs list shipping protection as one of them. It’s an all-time total for the whole cart, so it mixes protection with recommendations and gifts.

To compare **On by default** with off, you could run an [A/B test of your cart drawer](/blog/shopify-cart-ab-test-analytics), since each variant can change a module’s settings. The test’s **Revenue** column counts products added from inside the drawer, not the full order.

You can also ask Shopify Sidekick “Is shipping protection turned on?”. It can answer, but it can’t change the cart.

## Good to know

- **The module starts off in every new cart.** Turn it on in each cart where you want it.
- **Each cart has its own module settings,** so a cart for one market can use a different product. See [running a different cart per market](/blog/shopify-cart-drawer-schedule-markets).
- **Clearing a text field brings back its default text.** It doesn’t hide the line.

## How Dana uses it now

Dana created a “Shipping protection” product at a small flat price and picked it in the module. She left **On by default** off, so shoppers opt in. She rewrote the **Description** to say it covers breakage and loss, and added a line to her shipping policy about emailing a photo of any damage.

When something arrives broken, see [sending a replacement on Shopify](/blog/shopify-replacement-order-damaged-item).

## FAQ

### How do I add shipping protection to my Shopify cart?

Create an active product priced at your fee, then in Hype Cart Drawer turn on the **Shipping protection** module, click **Pick product**, select it and click **Save**.

### Does shipping protection in the cart drawer handle claims?

No. The module only adds your product to the cart. You decide what it covers and handle any replacement or refund from the Shopify order.

### Can shipping protection be added automatically?

Yes. Turn on **On by default**. It’s added once per visit when the cart has an item, and a shopper who turns it off keeps it off for that visit.

### Why does my shipping protection toggle add nothing?

No product is picked yet. Until you click **Pick product** and select one, the toggle shows but adds nothing.

### How do I change the shipping protection price?

Change the product’s price in Shopify. The drawer takes the price from the product.

**Next:** [Run a Different Shopify Cart Drawer per Market](/blog/shopify-cart-drawer-schedule-markets).
