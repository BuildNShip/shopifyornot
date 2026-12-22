---
title: "Let Shoppers Choose a Free Gift Before Checkout on Shopify"
description: "Shopify choose your free gift offers fail when nobody sees the picker. Where to put it, which cart settings help, and how to set it up with or without an app."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Free Gift", "Discounts", "Hype Discounts", "Cart Drawer", "Buy X Get Y"]
keywords: ["shopify choose your free gift", "shopify free gift popup", "let customers choose free gift shopify", "shopify free gift cart drawer"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-choose-free-gift-popup.webp"
    alt: "Poster reading “Choose your free gift” beside a checklist: spend – reached; scoop – pick; sample – or pick; then – check out"
---

To run a Shopify “choose your free gift” offer, put the choice in the cart or cart drawer, because that’s where shoppers go after they qualify. A picker that sits only on the product page is easy to miss: the shopper adds the item, sees a small “added to cart” popup and goes straight to checkout.

You can do this without an app, using a gift page and a Buy X get Y discount, or use an app to show the gifts inside the cart.

We’re a Shopify agency, and we don’t build Hype Discounts or Hype Cart Drawer, the apps used as examples here. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center, the Hype Discounts docs and the Hype Cart Drawer docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

At Ridgeline Roasters, Dana Whitfield offered a choice of three gifts on orders over $60: a coffee scoop, a 2 oz sample or a bag clip. The picker sat on her product pages, above the add to cart button.

Most qualifying orders shipped without a gift. When she tried it on her phone, she saw why. She added a third bag, passed $60, and a popup offered **Checkout**. The picker was behind it, further up the page.

## Where can the choice go?

| Place | Who sees it | Good for |
| --- | --- | --- |
| Product page | Shoppers who scroll back after adding | Announcing the offer |
| Theme’s add-to-cart popup | Everyone who adds an item | A link to the gift, if your theme can show one |
| Cart drawer | Everyone who adds an item, if it opens by itself | Choosing |
| Cart page | Everyone who visits the cart | Choosing |
| Separate gift page | Only those who follow a link | Stores without an app |

Announce the gift early and let people choose it late.

## Fix the popup first

This needs no app. Many themes let you pick what happens after someone adds an item. Shopify’s [theme settings page](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/theme-settings) lists three cart types: **Drawer**, **Page** and **Popup notification**.

1. Go to **Online Store** and click **Edit theme**.
2. Click the **Theme settings** icon, then **Cart**.
3. Under **Cart type**, change **Popup notification** to **Drawer** or **Page**.
4. Click **Save** and add a product on your phone.

**Page** is hard to miss but interrupts browsing. **Drawer** is gentler, if you can show the gifts inside it.

## Choose your free gift on Shopify without an app

Shopify’s Buy X get Y discount can offer several gifts and make one of them free. The shopper adds the gift, because Shopify [never adds the “get” item for them](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y).

1. Create a collection called “Choose your free gift” with your three gifts. Give each one a real price.
2. Go to **Discounts → Create discount → Buy X get Y** and choose **Automatic discount**.
3. Under **Customer buys**, set **Minimum purchase amount** to 60 and choose the coffee that counts.
4. Under **Customer gets**, set the quantity to 1, choose **Specific collections** and pick your gift collection.
5. Under the discounted value, choose **Free**.
6. Tick **Set the maximum number of uses per order** and enter 1.
7. Click **Save**.

Then link to the collection where people will see it: your announcement bar, your navigation, and the cart if your theme has a text area there. Write an instruction, not a slogan: “Over $60? Add one free gift before you check out.”

Two things to expect. Anyone who adds a gift below $60 pays full price for it. And a second gift is charged, since the cap makes only one free.

## With an app: show the picker in the cart

Hype Discounts has two gift offers where the shopper chooses. The difference is where the picker can appear.

| | Gift with Purchase | Cart Goals |
| --- | --- | --- |
| Picker | **Gift banner** | **Progress banner** |
| Where it shows | Product pages only, even at an anchor | Any page, using an anchor |
| Works in Hype Cart Drawer’s gift area | No | Yes |

So for a choice in the cart, use Cart Goals, even with a single goal.

1. Create a campaign with a [Cart Goals](https://discount-docs.usehype.com/docs/cart-goals-8c4791b7-2ffa-40e6-9044-d4dad654adff) discount.
2. Under **Customer buys from**, choose the products that count.
3. Set **Minimum subtotal** for **Tier 1** to 60.
4. Click **Select what customer gets...**, choose **Free gifts**, then **Let the customer choose**.
5. Add your three gifts, choose **Free**, set **products max** to 1 and click **Save changes**.
6. Click **Save**, then add a **Progress banner** on the **Campaign blocks** step.
7. Set **Show offers** to **Next goal**, so shoppers see the gifts, locked, before they qualify.

With **products max** at 1, picking another gift replaces the first.

### Put it on the cart page

1. In the banner’s **Placement**, set **Position** to **At a placement anchor**.
2. Click **Add a placement anchor in the theme editor**.
3. Switch to the cart template and add the **Hype: Placement anchor** block.
4. Type the same anchor name in both places and save both.

For your theme’s own cart drawer, Hype’s [placement page](https://discount-docs.usehype.com/docs/place-a-block-3d9b1a94-48e7-4423-a7ca-4f697f7b3d69) gives a one-line anchor code to paste into the drawer’s code. Ask a developer if you don’t edit theme files, and work on a copy of the theme.

### Or use Hype Cart Drawer

This is a separate app, and it’s [free](https://cart-docs.usehype.com/docs/is-hype-cart-drawer-free-5891f88f-813b-4109-a869-627c608ef00e). Its [**Free gifts** module](https://cart-docs.usehype.com/docs/free-gifts-23d1e038-3305-4a62-9e33-5545ab1a6e81) shows the gifts a shopper has earned, with an add button on each.

Its set-up includes linking your campaign to the cart. It also deals with the popup. By default, the drawer [opens when an item is added](https://cart-docs.usehype.com/docs/replace-your-theme-s-cart-04a36511-c901-4969-8ffa-45a3481fba2a) and hides the theme’s own cart notification. Our [upsells and free gifts guide](/blog/shopify-cart-upsells-free-gifts) has the full set-up.

## Can the picker go inside the theme’s popup?

Hype’s docs don’t describe that. They name the cart page and cart drawer as places for a block, and don’t mention add-to-cart popups. The [JavaScript API](https://discount-docs.usehype.com/docs/hype-s-javascript-api-95d948c8-0e42-4d25-b1ae-e06a3b03a21d) lets a developer read campaigns, react to cart changes and add items, but the page lists no ready-made picker to open.

Three simpler answers:

- **Change the cart type**, as above, and the popup is gone.
- **Add a line to the popup** that links to the cart: “Over $60? Choose your gift.” This usually means a small theme edit.
- **Give one gift automatically.** Choose **Auto-add to cart** with a single gift. There’s nothing to miss, but nothing to choose either.

Hype’s own **Toast (Pop-up)** can announce the offer. Its message is plain text, though, so it can’t hold the picker.

## Buy it now skips all of this

A **Buy it now** button [skips the cart](https://help.shopify.com/en/manual/online-store/dynamic-checkout), so those shoppers never reach a cart picker. During the offer, you can turn it off:

1. In the theme editor, open your product template.
2. In **Product information**, click **Buy buttons**.
3. Clear [**Show accelerated checkout buttons**](https://help.shopify.com/en/manual/online-store/dynamic-checkout/add-buttons) and save.

Turn it back on when the offer ends.

## Test it on a phone

1. Open your store in a private window on a phone.
2. Add items until you’re just under the minimum. The gifts should be locked, or not shown.
3. Add one more. Can you see the gifts without scrolling back?
4. Pick one gift, then another. Only one should be free.
5. Remove an item to drop below the minimum. With **Let the customer choose**, Hype leaves the gift in the cart [at full price](https://discount-docs.usehype.com/docs/gift-with-purchase-89e7ed6a-54cf-4b5d-befe-fc7f0adf7857), so say in your offer that the minimum applies at checkout.
6. Go to checkout and read the total.

## How Dana handles it now

Dana moved the offer from Gift with Purchase to a one-step Cart Goals campaign. She placed the Progress banner on her cart page and changed the cart type from **Popup notification** to **Page** while the offer runs. Product pages still mention the gift, but in one sentence.

She now tests each offer by buying like a customer in a hurry: phone in one hand, straight to checkout.

Offering more than 100 gifts? See [free gifts with 100+ choices](/blog/shopify-free-gift-many-choices).

## FAQ

### Can customers choose their own free gift on Shopify without an app?

Yes. Use a Buy X get Y discount whose “get” side is a collection of gifts, with a quantity of 1. Shoppers must add the gift themselves.

### Why can’t I see the Gift banner in my cart?

Hype’s Gift banner shows only on product pages of products under **Customer buys**. For the cart, use Cart Goals and its Progress banner.

### How do I stop shoppers from taking two gifts?

Set **products max** to 1 in Hype, or the maximum uses per order to 1 in Shopify. See [limiting a gift to one per order](/blog/shopify-limit-free-gift-one-per-order).

### Does this work with a discount code?

Yes, if the code is on the cart. Hype’s docs say a code entered only at checkout doesn’t add the gift, so send customers a link instead.

**Related:** [Shopify Free Gift With Purchase, Added Automatically](/blog/shopify-free-gift-with-purchase) · [Free Gift Not Added to Cart on Shopify? Fix It](/blog/shopify-free-gift-not-added-to-cart) · [Tiered Free Gifts on Shopify: Bigger Cart, Better Gift](/blog/shopify-tiered-free-gift) · [Add Upsells and Free Gifts to Your Shopify Cart](/blog/shopify-cart-upsells-free-gifts)
