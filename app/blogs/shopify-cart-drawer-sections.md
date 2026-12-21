---
title: "Shopify Cart Drawer Sections, Explained One by One"
description: "Every Hype Cart Drawer section explained: announcement bar, progress bar, trust badges, shipping protection, discount code, order note, checkout and payment logos."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Cart Drawer Guides"
tags: ["Hype Cart Drawer", "Cart Drawer", "Cart Sections", "Tutorial"]
keywords: ["shopify cart drawer sections", "shopify cart announcement bar", "shopify cart trust badges", "Hype Cart Drawer sections"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cart-drawer-sections.webp"
    alt: "Poster-style cover: “Every section, one by one” beside a list of cart sections from announcement bar to checkout button"
---

Shopify cart drawer sections are the building blocks between the shopper’s items and the checkout button: a banner, a progress bar, badges, a discount field and more. Hype Cart Drawer calls them modules, and each one has its own switch and settings in the cart editor’s module list.

We’re a Shopify agency, and we don’t build Hype Cart Drawer or have any tie to its developer. This guide is an independent walkthrough based on [Hype Cart Drawer’s public documentation](https://cart-docs.usehype.com/).

**Steps checked against the Hype Cart Drawer docs on December 10, 2026.** This is one of our [Hype Cart Drawer guides](/blog/hype-cart-drawer-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield’s new drawer at Ridgeline Roasters already shows products and a checkout button. Gift buyers often ask her to include a card, and she wants shoppers to see how close they are to free shipping over $75. She decided to go through every module once and switch on only what helps.

## When to use it

- **You’ve just put a drawer live** and want to fill it in: start with [how to add a slide-out cart drawer](/blog/shopify-slide-cart-drawer).
- **You want a free shipping bar:** see our [free shipping progress bar guide](/blog/shopify-free-shipping-progress-bar).
- **You want upsells or gifts in the drawer:** that’s covered in [upsells and free gifts](/blog/shopify-cart-upsells-free-gifts).

## Announcement bar

The **Announcement bar** is a band of text with an optional countdown. It shows only while the cart has items.

1. Open **Announcement bar** in the module list and turn on its switch.
2. Type your **Message**. Use `{timer}` to show the countdown.
3. Turn **Show a countdown** on or off, and set the **Duration**, from 1 to 720 minutes.
4. Choose an action under **When time runs out**, then click **Save**.

| When time runs out | What shoppers see |
| --- | --- |
| **Hide the banner** | The bar disappears, and comes back with a fresh countdown on their next page load |
| **Restart the countdown** | The countdown starts again from the full Duration |
| **Clear the cart** | The cart is emptied, with no warning |

## Progress bar: how close to free shipping

The **Progress bar** shows shoppers how close they are to a reward. It doesn’t apply the reward: the docs say to set that up as a Shopify shipping rate or discount, or with a Hype Discounts campaign.

1. Open **Progress bar** in the module list and turn on its switch.
2. Click **Add goal**. You can have up to six.
3. Choose a **Reward**, enter a **Spend threshold** and type a **Label**.
4. Click **Save**.

Progress uses the cart total after any discounts. If you link a Hype Discounts Cart Goals campaign, its goals replace your own and Hype Discounts applies the rewards; you need both apps installed. We cover that set-up in [show Hype Discounts goals in the cart drawer progress bar](/blog/shopify-cart-drawer-progress-bar).

## Trust badges

**Trust badges** show short reassurances, like “Worldwide shipping” or “100% secure”, as a row of icons.

Open **Trust badges** in the module list, pick an **Icon** and type a **Label** for each badge, click **Add badge** for more (up to five), then click **Save**. New carts start with those two badges, so check that both are true for your store before you publish. Keep each label to two or three words so the row fits on one line.

## Shipping protection

**Shipping protection** adds a toggle that puts a product you choose in the cart, usually a small protection fee. The module starts off in every new cart.

1. In Shopify, create an active product, priced at what you want to charge.
2. In the cart editor, open **Shipping protection** and turn on its switch.
3. Click **Pick product** and select the product, then turn on **On by default** if you want it added automatically.
4. Click **Save**.

Until you pick a product, the toggle shows but adds nothing. A shopper who turns it off keeps it off for that visit. For the fee product and what you still handle yourself, see [add shipping protection to your cart drawer](/blog/shopify-shipping-protection-cart).

## Discount code

**Discount code** adds a field and an **Apply** button so shoppers can enter a code without leaving the cart. It’s on in every new cart.

A code Shopify rejects, or one that can’t combine with the others, stays as a crossed-out chip, and the drawer shows no error message.

## Order note for gift messages

**Order note** adds a text box for things like a gift message or a delivery instruction. It’s off in every new cart, and the note is saved to the order.

1. Find **Order note** in the module list. If it isn’t there, click **Add module** and pick **Order note**.
2. Turn on its switch, change the settings if you want, and click **Save**.

| Setting | What it does | Default |
| --- | --- | --- |
| **Show the text box open** | Shows the text box right away. When off, shoppers tap one row to open it | Off |
| **Character limit** | How long a note can be, from 1 to 5000 | 500 |
| **Label** | Text on the row and above the box | Add a note to your order |
| **Placeholder** | Grey hint text inside the empty box | Blank |

You find the note on the order in your Shopify admin, under **Notes**.

## Summary and checkout button

These are two modules, both on in every new cart. **Summary** lists each discount, the total saved and the subtotal after discounts. **Checkout button** sends the shopper to checkout.

In **Checkout button**, keep **Show cart total on the button** on to show the total beside your label. The default **Label** is “Checkout - {amount}”; remove `{amount}` and the button shows no total. The drawer has no express buttons like Shop Pay or PayPal.

## Payment logos

**Payment logos** shows a row of logos under the checkout button. They’re images and don’t start a payment.

Open **Payment logos** in the module list, click logos under **Payment marks** in the order you want (up to eight), then click **Save**. New carts start with Visa, Mastercard, PayPal and Apple Pay, and there are 26 to choose from. Show only the methods you accept: the docs say Hype doesn’t check the logos against your Shopify payment settings.

## Custom text and custom HTML

Click **+** on **Top bar**, **Content** or **Footer** in the module list, choose **Custom text** or **Custom HTML**, fill in **Text** or **HTML**, then click **Save**. Custom text is plain text with **bold** and *italic*; Custom HTML renders your markup, including `<style>` and `<script>`. The developer side is in [style a Shopify cart drawer with CSS and JavaScript](/blog/shopify-cart-drawer-css-javascript).

## Good to know

- **Hype Cart Drawer is its own app, separate from Hype Discounts and Hype Bundles.**
- **Several modules hide while the cart is empty:** the announcement bar, progress bar, shipping protection, discount code, order note and summary.
- **The Clear the cart action empties the cart with no warning.**

## How Dana uses it now

Dana’s **Progress bar** shows the goals from her linked Hype Discounts Cart Goals campaign, which replace the drawer’s own: free shipping at $75, then her free sample at $100. She also turned on **Order note** labeled for gift messages. She changed the default “Worldwide shipping” badge to “Ships US, CA, UK”, because that’s where she ships, swapped in the payment logos she accepts, and left the announcement bar and shipping protection off for now.

For whether to show the code field, see [discount code box: add it or not](/blog/shopify-discount-code-box-cart). For wording, see [20 cart drawer messages](/blog/shopify-cart-drawer-messages). For gifts, see [adding a gift message box](/blog/shopify-cart-gift-message).

Looking for Shop Pay or PayPal? See [express buttons missing from the drawer](/blog/shopify-express-checkout-cart-drawer).

## FAQ

### How do I add a gift message box to my Shopify cart drawer?

In Hype Cart Drawer, turn on the **Order note** module. The note is saved to the order and shows under **Notes** in your Shopify admin.

### Does the cart drawer progress bar give free shipping?

No. It only shows progress. Set up the reward as a Shopify shipping rate or discount, or with a Hype Discounts campaign.

### Why is my discount code crossed out in the cart?

Shopify rejected it or it can’t combine with another code. The drawer shows a crossed-out chip but no error message.

### Can I add Shop Pay or PayPal buttons to the cart drawer?

No. The drawer has no express buttons; shoppers reach them at checkout. You can show their logos with **Payment logos**.

**Next:** [A/B Test Your Shopify Cart Drawer and Track Results](/blog/shopify-cart-ab-test-analytics).
