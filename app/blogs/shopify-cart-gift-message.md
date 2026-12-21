---
title: "Add a Gift Message Box to Your Shopify Cart"
description: "Add a Shopify gift message in cart with your theme’s free note box, a cart drawer or a message per item, then get it to the packing table without mistakes."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Cart Drawer Guides"
tags: ["Gift Message", "Cart Drawer", "Hype Cart Drawer", "Order Notes", "Gifting"]
keywords: ["shopify gift message in cart", "shopify gift note", "shopify cart note", "gift message per item shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-cart-gift-message.webp"
    alt: "Poster reading “Add a gift message” beside a checklist: coffee – 3 bags; message – happy birthday; packing slip – prints it; prices – left out"
---

To add a Shopify gift message in cart, turn on **Enable cart note** in your theme editor and rename its label to “Gift message”. It’s free, takes a few minutes, and the text is saved with the order.

That gives you one message per order. If you use a slide-out cart, or need a different message for each item, there are two other routes below. Then comes the part most stores skip: making sure the person packing actually sees it.

We’re a Shopify agency, and we don’t build Hype Cart Drawer. This guide is an independent walkthrough based on [Hype Cart Drawer’s public documentation](https://cart-docs.usehype.com/) and Shopify’s own docs.

**Steps checked against Shopify’s Help Center, shopify.dev and the Hype Cart Drawer docs on December 21, 2026.** We haven’t run the code on a live store, so test it on one order first.

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

A manager ordered three bags of coffee from Ridgeline Roasters as thank-you gifts for three colleagues. There was nowhere to type a message, so they emailed three of them to Dana Whitfield an hour later.

Dana copied the messages onto cards by hand. The email didn’t say which bag was whose, and two cards went on the wrong bags.

## Which gift message box do you need?

| You want | Use | Cost |
| --- | --- | --- |
| One message per order, on the cart page | Your theme’s cart note | Free |
| One message per order, in a slide-out cart | Your drawer’s note box, or Hype Cart Drawer’s **Order note** | Free |
| A different message on each item | A box on the product page (line item property) | Free, small code edit |
| Paid wrapping or a card | A gift wrap product | Free to set up |

## Shopify gift message in cart: the free way

Shopify says you can turn on [order notes](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/common-customizations/add-order-notes) in any of its free themes.

1. Open your theme in the theme editor and choose **Cart** from the page menu at the top.
2. Click **Sections**, then **Subtotal** under **Template**.
3. Tick **Enable cart note** and click **Save**.

Now change the label, so shoppers know what it’s for:

1. Go to **Online Store**, click **⋯** next to the theme and choose **Edit default theme content**.
2. Click **Sections** and scroll to **Cart**.
3. Type your label in the **Note** field and click **Save**.

### Labels you can copy

| Your situation | Label |
| --- | --- |
| Gifts only | Gift message (we’ll handwrite it on a card) |
| Gifts and delivery notes share the box | Gift message or delivery note |
| You print the message | Gift message (printed exactly as you type it) |
| You need a name on it | Gift message. Please include your name |

Promise only what you do. If you don’t handwrite cards, don’t say so.

## Add a gift message to a slide-out cart

Your theme’s setting may cover only the cart page. Open your slide-out cart and look. If there’s no box, check your theme’s cart settings first.

If you use Hype Cart Drawer, which is free, it has an [**Order note** module](https://cart-docs.usehype.com/docs/order-note-59663adb-44f6-4eab-89db-4324cb41a017). It’s off in every new cart.

1. In the cart editor, find **Order note**. If it isn’t there, click **Add module** and pick it.
2. Turn on its switch and open it.
3. Fill in the settings below and click **Save**.

| Setting | Default | For gift messages |
| --- | --- | --- |
| **Label** | Add a note to your order | Add a gift message |
| **Placeholder** | Blank | Happy birthday, Sam! Love, Jo |
| **Character limit** | 500 | 200, or whatever fits your card |
| **Show the text box open** | Off | On in gift season, off the rest of the year |

To find your limit, write a message in your normal handwriting until the card is full, then count the characters. The limit can be [anything from 1 to 5,000](https://cart-docs.usehype.com/docs/order-note-59663adb-44f6-4eab-89db-4324cb41a017).

The message is saved in the order’s **Notes**, so it’s one per order here too. The other modules are in our [cart drawer sections guide](/blog/shopify-cart-drawer-sections).

## A different message for each item

Dana’s manager needed three messages, so an order note wasn’t enough. For that, collect the message on the product page as a line item property, which is extra text attached to one item.

Shopify says property inputs must sit [inside the product form](https://shopify.dev/docs/storefronts/themes/architecture/templates/product). Work on a copy of your theme, find the product form in your theme code, and add this inside it:

```liquid
{% comment %} Optional gift message, saved with this item only {% endcomment %}
<p>
  <label for="gift-message-{{ product.id }}">Gift message for this item (optional)</label>
  <textarea
    id="gift-message-{{ product.id }}"
    name="properties[Gift message]"
    maxlength="200"
    rows="3"
  ></textarea>
</p>
```

Then place a test order: add one item with a message, add the same item with a different message, and check out. Shopify [splits the same item into separate lines](https://shopify.dev/docs/storefronts/themes/architecture/templates/cart) when the properties differ, so each message should stay with its own bag.

Check two more things. The cart should show the message under the item, so shoppers can catch a typo. And an item bought without a message shouldn’t show an empty “Gift message” line. If either looks wrong, ask your theme’s developer.

## Sell gift wrap alongside the message

A message box is free to use. Wrapping takes time, so charge for it.

1. Create a product called “Gift wrap and card”, with its own price and a clear photo.
2. Turn on inventory tracking if you have a fixed number of boxes.
3. Suggest it in the cart. In Hype Cart Drawer, add it under **Product recommendations** as a [manual pick](https://cart-docs.usehype.com/docs/product-recommendations-52c1591c-81c5-41ba-8f56-952eca8122d5).
4. In its description, say whether one unit wraps one item or the whole order.

Say Dana charges $5. The box and ribbon cost $1.60 and wrapping takes four minutes. At $18 an hour, that’s $1.20 of labor, so she keeps $2.20 before card fees.

## Buy it now skips your cart

A **Buy it now** button takes the shopper [past the cart to checkout](https://help.shopify.com/en/manual/online-store/dynamic-checkout). They never see a box that’s only in the cart. You have three options:

- Put the message box on the product page as well, then test it with **Buy it now**.
- Hide the button on gift products, if your theme’s product page settings allow it.
- Add a line near the button: “Sending a gift? Add to cart to include a message.”

## Get the message to the packing table

Order notes appear in the **Notes** section of the order. To print them, edit your packing slip in **Settings → Shipping and delivery**, under **Documents**. Shopify’s [packing slip variables](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/packing-slip-variable-reference) include both `order.note` and `line_item.properties`.

Look for `order.note` in your template. If it isn’t there, add this above the item list:

```liquid
{% comment %} Order-level gift message or note {% endcomment %}
{% if order.note != blank %}
  <p><strong>Message:</strong> {{ order.note | escape }}</p>
{% endif %}
```

For messages per item, add this inside the loop that prints each item:

```liquid
{% comment %} Gift message attached to this item {% endcomment %}
{% for property in line_item.properties %}
  {% if property.last != blank %}
    <p>{{ property.first }}: {{ property.last | escape }}</p>
  {% endif %}
{% endfor %}
```

Click **Preview**, choose your test order, then save. If the note still won’t print, see [order notes not showing on invoices](/blog/order-notes-not-showing-shopify-invoice).

**Keep prices out of the box.** Shopify’s packing slip has no price variables, so it’s the right paper for a gift. Our guide to [gift slips without prices](/blog/shopify-gift-invoice-without-prices) covers the rest.

### Packing checklist

1. Read the note before you pick the items.
2. Copy or print the message exactly as typed. Don’t fix names.
3. Match each message to its item and tick it off on the slip.
4. Put the card in, and leave the invoice out.
5. Ask the buyer if a message is cut off, or a name is missing.

## How Dana handles it now

Dana’s drawer has a box labeled “Add a gift message”, limited to 200 characters. Her gift bags have their own box on the product page.

The packing slip prints each message under its bag. She writes the card with the bag in front of her, then ticks the slip. The next office order had four names on it, and nobody had to send an email.

## FAQ

### Where do I find the gift message on a Shopify order?

A cart note is in the order’s **Notes** section. A message for one item is listed under that item.

### Can I charge for a gift message?

Not for the text box itself. Sell a “Gift wrap and card” product, and say in the label that a message needs it.

### Can the message be changed after ordering?

Yes, by you. With the right permission, staff can [edit the order’s note](https://help.shopify.com/en/manual/fulfillment/managing-orders/managing-order-details). Tell buyers how to reach you, and by when.

### Will the person receiving the gift see the price?

Not from a standard packing slip. They will if you put an invoice in the box, or if the buyer entered the recipient’s email address at checkout.

**Related:** [Gift Orders on Shopify: Send a Slip Without Prices](/blog/shopify-gift-invoice-without-prices) · [Order Notes Not Showing on Your Shopify Invoice?](/blog/order-notes-not-showing-shopify-invoice) · [Shopify Cart Drawer Sections, Explained One by One](/blog/shopify-cart-drawer-sections)
