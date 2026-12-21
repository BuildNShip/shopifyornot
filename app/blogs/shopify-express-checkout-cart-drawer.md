---
title: "Shop Pay and PayPal Buttons Missing From Your Cart Drawer"
description: "No express checkout buttons in your cart drawer on Shopify? See why Shop Pay, PayPal and Apple Pay are missing, where they still show and how to add them."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Cart Drawer Guides"
tags: ["Cart Drawer", "Express Checkout", "Shop Pay", "Hype Cart Drawer", "Troubleshooting"]
keywords: ["express checkout buttons in cart drawer shopify", "shop pay button missing", "paypal button not showing in cart shopify", "accelerated checkout buttons"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-express-checkout-cart-drawer.webp"
    alt: "Poster reading “Where's Shop Pay?” beside a checklist: product page – one button; cart drawer – often none; checkout – look here; payments – usually fine"
---

If the express checkout buttons in your cart drawer are missing, the drawer probably doesn’t include them, or it needs extra code to load them. Your Shopify payment settings are usually fine. Shoppers can still use Shop Pay, PayPal and the rest at checkout.

We’re a Shopify agency, and we don’t build Hype Cart Drawer, the drawer app used as an example. This guide is an independent walkthrough based on [Hype Cart Drawer’s public documentation](https://cart-docs.usehype.com/) and Shopify’s own docs.

**Checked against Shopify’s Help Center, shopify.dev and the Hype Cart Drawer docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield switched Ridgeline Roasters from a cart page to a slide-out drawer. The next day she noticed the yellow PayPal button and the purple Shop Pay button were gone.

She was ready to call PayPal. Then she pressed **Checkout** on her phone, and both were at the top of the next page. Nothing was broken.

## Where express buttons normally appear

Shopify calls them [accelerated checkout buttons](https://help.shopify.com/en/manual/online-store/dynamic-checkout). There are three places to look:

| Place | What decides whether they show |
| --- | --- |
| **Product page** | Your theme’s **Show accelerated checkout buttons** setting. Shopify picks one button for each shopper |
| **Cart page or drawer** | The theme’s or app’s code. There may be no setting |
| **Checkout** | Your payment settings. They sit in an [**Express checkout**](https://help.shopify.com/en/manual/payments/accelerated-checkouts) section at the start |

So the product page setting won’t fix a cart drawer.

## Find your cause in five minutes

1. Add an item to your cart and go to checkout.
2. Look at the top of the page for the express section.
3. Go back and type `/cart` after your store’s address to open the full cart page.
4. Match what you saw to this table.

| At checkout | On the cart page | What it means |
| --- | --- | --- |
| Buttons show | Buttons show | Payments work. Your drawer doesn’t include them |
| Buttons show | No buttons | Payments work. Your theme’s cart doesn’t include them either |
| One brand is missing | Same brand missing | That method is off, or your device doesn’t qualify |
| No buttons at all | None | Check **Settings → Payments** |

If a drawer app opens when you visit the cart page, turn it off for that test. With Hype, open `/cart?hype_cart=off` [to see your theme’s own cart](https://cart-docs.usehype.com/docs/cart-drawer-faq-59c319dd-f5d5-43ab-8712-ae3fdfb411cc).

### It may be your device

Not everyone sees the same buttons. Shopify says the product page button depends on your payment settings, the shopper’s browser and device, and their payment history.

Apple Pay is the clearest case. On product and cart pages, the button includes it only [in Safari on a Mac, or in any browser on an iPhone or iPad](https://help.shopify.com/en/manual/payments/accelerated-checkouts/apple-pay). In Chrome on your laptop, its absence is normal.

## Express checkout buttons in cart drawer apps

A drawer app draws its own cart, so it shows only what its maker built in. For Hype Cart Drawer, the docs give a plain answer: the drawer has [no express buttons like Shop Pay or PayPal](https://cart-docs.usehype.com/docs/summary-and-checkout-button-285e7903-4fd9-4226-b545-95c8c5ab5a60), and shoppers reach those at checkout. There’s no switch to find.

It also has a **Custom HTML** block. The docs say it takes HTML and scripts. They don’t mention Liquid, Shopify’s theme language, so don’t expect the theme code further down to work there.

If you use another app, search its help pages for “express checkout” or “accelerated checkout”. If you find nothing, ask its team one question: “Does your drawer show Shopify’s accelerated checkout buttons, and on which plan?”

## Do you need them in the drawer?

Often, no. Here’s the trade:

| Buttons in the drawer | Buttons only at checkout |
| --- | --- |
| One step fewer for Shop Pay and PayPal users | One extra tap |
| Take up space, and can push your main button down on a phone | One clear button |
| Shoppers may skip offers and notes in the cart | Shoppers see your free shipping bar, note box and add-ons first |
| Look different from shopper to shopper | The drawer looks the same for everyone |

Skip them if you rely on the cart to collect something. Shopify says accelerated buttons [don’t support custom cart fields](https://help.shopify.com/en/manual/online-store/dynamic-checkout/compatibility), such as a terms checkbox, a gift wrap option or a delivery date picker.

Consider them if your cart is simple and most orders are one item. Compare completed orders, not clicks.

## Option 1: Show what you accept

This is the quickest fix for “do you take PayPal?”. In Hype Cart Drawer:

1. Open [**Payment logos**](https://cart-docs.usehype.com/docs/payment-logos-9e58770f-49ef-4021-90d1-71b441f5fbc5) in the module list.
2. Under **Payment marks**, click each method you accept, up to eight.
3. Remove any you don’t. New carts start with Visa, Mastercard, PayPal and Apple Pay, and the app doesn’t check them against your settings.
4. In **Footnote**, type: “Choose Shop Pay, PayPal or Apple Pay on the next page.”
5. Click **Save**.

The logos are pictures. They don’t start a payment, so the footnote matters: without it, some people may tap the PayPal logo and wait.

## Option 2: Use your theme’s cart page

Shopify requires themes in its Theme Store to have [accelerated buttons on the cart page](https://shopify.dev/docs/storefronts/themes/store/requirements), on by default. If yours does, you can send people there.

In Hype Cart Drawer, open **Behavior** and turn off [**Open on cart icon clicks**](https://cart-docs.usehype.com/docs/replace-your-theme-s-cart-04a36511-c901-4969-8ffa-45a3481fba2a). The cart icon then goes to your cart page, while the drawer can still open when someone adds an item.

You now have two carts to look after, so add any offer or message to both.

## Option 3: Add them to your theme’s own drawer

If your drawer is part of your theme, a developer can add the buttons. Shopify’s [developer guide](https://shopify.dev/docs/storefronts/themes/pricing-payments/accelerated-checkout) gives this Liquid, and says to place it near the checkout button in the cart form:

```liquid
{% comment %} Show express buttons only if the store has any turned on {% endcomment %}
{% if additional_checkout_buttons %}
  {{ content_for_additional_checkout_buttons }}
{% endif %}
```

Three things to tell your developer:

- **Work on a copy of the theme.** We haven’t run this on a live store, so test it with one real order.
- **The drawer may need JavaScript too.** Shopify says Apple Pay [might not appear in a drawer or pop-up](https://help.shopify.com/en/manual/payments/accelerated-checkouts/apple-pay) without it.
- **Styling is limited.** Shopify keeps the buttons’ inner code closed, so custom CSS and click tracking aimed at it won’t work.

This won’t change an app’s drawer. That code belongs to the app.

## Watch the Buy it now button

You might turn on product page buttons to make up for the drawer. They take the shopper [straight to checkout](https://help.shopify.com/en/manual/online-store/dynamic-checkout), so they skip your cart and everything in it: the gift message, the add-ons and the progress bar. They also buy one variant at a time.

Wallets have another effect after checkout. Shopify skips the [post-purchase upsell page](/blog/shopify-post-purchase-upsell) for wallet payments such as Apple Pay and Google Pay, wherever the button was.

## Test checklist

- [ ] iPhone in Safari: Apple Pay shows at checkout
- [ ] Android phone in Chrome: Google Pay shows, with the wallet set up
- [ ] Laptop in Chrome: PayPal and Shop Pay show at checkout
- [ ] A cart with two different products
- [ ] A cart with a discount code: the total matches before you pay
- [ ] The checkout button is visible on a small phone without scrolling

For product page buttons, Shopify has a [test address for each brand](https://help.shopify.com/en/manual/online-store/dynamic-checkout/test-buttons). Add `?shopify-debug=true&show=PayPal` to a product’s web address to see that version.

## How Dana handles it now

Dana kept the drawer without express buttons. Her orders often include a gift message, and she wants people to see the note box first.

She turned on **Payment logos** for the five methods she accepts, with the footnote about the next page. She also removed **Buy it now** from her gift products.

## FAQ

### Does a missing button mean PayPal is turned off?

Not by itself. Go to checkout first. If PayPal is there, it’s on, and only your drawer leaves it out.

### Can I add Shop Pay to Hype Cart Drawer?

No. Its docs say it has no express buttons. Use payment logos and a line of text, or send shoppers to your cart page.

### Why do I see Shop Pay when my customer sees PayPal?

Product pages show one button per shopper, based partly on device and payment history. The checkout page can show several.

### Do I lose sales without express buttons in the drawer?

That depends on your store. Compare the share of carts that become orders over two similar weeks.

**Related:** [Shopify Cart Drawer Sections, Explained One by One](/blog/shopify-cart-drawer-sections) · [Shopify Cart Drawer Not Showing? How to Fix It](/blog/shopify-cart-drawer-not-showing) · [Add a Gift Message Box to Your Shopify Cart](/blog/shopify-cart-gift-message) · [How to Add a Post-Purchase Upsell on Shopify](/blog/shopify-post-purchase-upsell)
