---
title: "Shopify Cart Fixes to Make Before a Redesign"
description: "Half the cart is a theme setting. Here are the Shopify cart checks we would run first: cart type, discounts shown per line, shipping surprises, and recovery."
date: "2026-11-28"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Cart", "Checkout", "Shopify Themes", "Conversion Optimization"]
readingTime: "5 min read"
cover:
    url: "/blog/shopify-cart-fixes.webp"
    alt: "Poster-style cover: a Shopify cart showing shipping up front and a working discount code"
---

The cart is the last page you control before Shopify’s checkout takes over. A shopper who reaches it has chosen a product and decided to buy. When they leave here, we would look first at what the cart told them that they did not expect, or failed to tell them that they needed.

We run a store and build Shopify apps, and our view is that most cart problems are settings and missing information, not layout. None of the fixes below needs a new theme.

**Shopify documentation checked December 5, 2026.**

## First, check whether the cart is the problem

Open the **Conversion rate breakdown** report under **Analytics → Reports** and compare sessions that added to cart with sessions that reached checkout. If a large share of people who add to cart never reach checkout, the cart is worth your time. If nearly all of them do, look elsewhere; our [prioritisation guide](/blog/prioritize-shopify-conversion-work) explains how to read that report.

Then do the manual check. On a phone, add a product, open the cart, and go to checkout. Write down every moment where you had to stop and think.

## Fix 1: Choose the cart type on purpose

Shopify themes offer three cart types. According to [Shopify’s theme settings documentation](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/theme-settings), you set this in the theme editor under **Theme settings → Cart → Cart type**.

| Cart type | What happens after “Add to cart” | Suits |
| --- | --- | --- |
| Drawer | A panel slides in; the shopper stays on the product page | Stores where people buy several items |
| Page | The shopper is sent to the cart page | Stores where most orders are one item |
| Popup notification | A small confirmation appears; the shopper stays put | Browsing-heavy catalogs |

There is no universally correct choice. What matters is that it matches how your customers shop. If most of your orders are a single item, sending people to the cart page moves them toward checkout. If you want people to keep adding, a drawer keeps them shopping. If your store is still on whatever the theme shipped with, nobody has decided yet.

## Fix 2: Show the discount where the shopper can see it

If a discount applies but the cart does not show it, the shopper assumes it did not work. Shopify’s [cart template guidance for theme developers](https://shopify.dev/docs/storefronts/themes/architecture/templates/cart) says discounts should be shown both per line and in the cart total.

Test it: add a discounted item, open the cart, and check that you can see the original price, the discount, and the new total. Then test an automatic discount and a code. If your theme hides any of this, that is a fix worth paying a developer for. For the rules on which discounts apply together, see our [discount stacking guide](/blog/shopify-discount-stacking).

## Fix 3: Remove the shipping surprise

An unexpected cost at checkout gives a shopper a reason to stop. You cannot always show an exact shipping price in the cart, but you can remove the surprise:

- State your shipping price or your free-shipping threshold in the cart.
- If you have a threshold, show how far the shopper is from it.
- If prices include tax, make sure the cart says so. Shopify’s [Theme Store requirements](https://shopify.dev/docs/storefronts/themes/store/requirements) expect themes to show tax-included messaging when that applies.

Whatever the cart promises must match what checkout charges. Check that with our [free-shipping threshold guide](/blog/shopify-free-shipping-threshold).

## Fix 4: Check the express payment buttons

Shopify’s accelerated checkout buttons let a shopper pay with a method such as Shop Pay, Apple Pay, or Google Pay and skip steps. [Shopify’s documentation on these buttons](https://help.shopify.com/en/manual/online-store/dynamic-checkout) explains the unbranded and branded versions, and notes one limit: only one variant can be bought through an accelerated checkout from the product page.

That limit matters. A “Buy it now” button on the product page sends the shopper to checkout with that one item, skipping the cart and anything else they planned to add. If you want larger baskets, look at whether that button is working against you. If most orders are single items, it is probably helping.

## Fix 5: Decide whether you need the cart note

The cart note is the “special instructions” box. Shopify’s [guide to order notes](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/common-customizations/add-order-notes) says all free Shopify themes support it, and it can be switched on in the cart settings.

Only keep it if someone reads the notes and acts on them. An instructions box that fulfillment ignores creates a promise you will break. If you need structured information, such as a delivery date or engraving text, Shopify offers cart attributes and line item properties, which are more reliable than free text.

## Fix 6: Cut what does not help someone check out

Look at everything in your cart that is not the items, the total, and the checkout button. For each element, ask whether it helps the shopper finish. Upsell blocks, banners, and trust badges added by apps over the years all compete with the one button that matters. As app developers, we would say this even about our own widgets: if it is not earning its place in the cart, remove it.

## Fix 7: Turn on abandoned checkout recovery

Some shoppers will leave anyway. Shopify can email them. According to [Shopify’s abandoned checkouts documentation](https://help.shopify.com/en/manual/orders/abandoned-checkouts):

- A checkout counts as abandoned 10 minutes after the customer enters their email.
- You can see them under **Orders → Abandoned checkouts**.
- Abandoned checkouts are deleted after three months.

The recovery email is now an automation in the Shopify Messaging app, named “Abandoned checkout emails by Shopify”. Shopify’s [migration guide](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/migrate-abandoned-checkout) notes that it replaces the older emails under checkout settings, that opting in is permanent, and that it defaults to marketing subscribers only. Read that last point carefully before you switch, because it changes who receives the email.

## What we would fix first

1. Anything broken: a discount that does not show, a total that changes at checkout.
2. The shipping surprise.
3. Cart type, if nobody has ever chosen it.
4. Clutter.
5. Recovery emails.

Record each change and its date so you can compare the add-to-cart and reached-checkout numbers afterwards.

If one click adds two items, see [fixing the wrong cart quantity](/blog/shopify-cart-adds-wrong-quantity).

## FAQs

### How do I change the cart type in Shopify?

In the theme editor, go to Theme settings → Cart → Cart type and choose Drawer, Page, or Popup notification.

### Is a cart drawer better than a cart page?

Not always. A drawer keeps shoppers on the product page, which suits multi-item orders. A cart page moves them toward checkout, which suits single-item orders.

### When does Shopify count a checkout as abandoned?

Ten minutes after the customer enters their email address at checkout.

### Should I remove the cart note field?

Remove it if nobody acts on the notes. Keep it only if your fulfillment process reads and uses them.
