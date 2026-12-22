---
title: "Collect GSTIN on the Shopify Product Page"
description: "Collect GSTIN on the product page in Shopify: add a GSTIN button by Add to cart, set its text and popup, and get the number onto the B2B invoice. No code needed."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST Pro", "GSTIN", "B2B", "Product Page", "Theme Editor"]
keywords: ["collect gstin on product page shopify", "gstin field product page", "shopify cart drawer gstin", "b2b gst invoice shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/collect-gstin-product-page-shopify.webp"
    alt: "Poster reading “GSTIN on product page” beside a checklist: button – by Add to cart; popup – GSTIN + company; saved to – order + customer; prints in – Bill to"
---

To collect a GSTIN on the Shopify product page, add an app block next to the **Add to cart** button that opens a small GSTIN popup. Business buyers enter the number before they add the product, so it reaches the order and the invoice even when they never see a cart page. Shopify has no GSTIN field of its own, so this guide uses the product page block in [GST Pro](https://apps.shopify.com/gst-invoice-pro). It’s on GST Pro’s Business plan and above.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against GST Pro’s [Collect GSTINs on the product page](https://docs.gstproindia.com/docs/collect-gstins-on-the-product-page-b656f070-64fc-4106-9c7e-56fd307999d3) guide on December 22, 2026.**

## Why cafés were missing the GSTIN box

*Kabir is a fictional composite, not a real client: we made him up to show a problem many Shopify stores with cart drawers run into.*

Kabir roasts specialty coffee in Pune and sells it to cafés and home brewers. Cafés need their GSTIN on the invoice. He had turned on a GSTIN box for the cart page, but his theme uses a cart drawer that goes straight to checkout, so almost nobody saw it.

GST Pro’s docs say plainly that the [cart page box](https://docs.gstproindia.com/docs/collect-gstins-on-the-cart-page-9783dfe3-a67c-48d8-8b19-f69e1ff21000) appears only on the cart page itself, not in a cart drawer. The two documented answers are a code snippet inside the drawer, or the product page block. Kabir didn’t want to touch code, so he chose the product page.

## Product page, cart or checkout: where to collect a GSTIN

GST Pro lists these methods under **Customers → Collect GST Number**, one card each. You can switch on more than one.

| Where | What the buyer sees | Best when | Verifies against the GST registry? |
| --- | --- | --- | --- |
| Product page | A button by **Add to cart** that opens a GSTIN popup | Buyers skip the cart, or you have a drawer and want no code | No |
| Cart page | A GST invoice details box on the cart page | Most stores with a real cart page | Yes, if you turn it on |
| Custom cart | Fields you add to your own cart form or drawer | Drawers, custom or headless themes, with code | No |
| Checkout (non-Plus) | Shopify’s company field, renamed to ask for the GSTIN | You want it collected at checkout | Not documented |
| GSTIN checkout block | A GSTIN field with **Verify** in checkout | Shopify Plus stores | Yes, always |
| Shopify POS | A tile on the POS home screen | Counter sales | Not documented |
| By hand | You add it to the customer in GST Pro | Phone, email or WhatsApp orders | No |

Table based on GST Pro’s [ways to collect a GSTIN](https://docs.gstproindia.com/docs/ways-to-collect-a-customer-s-gstin-60af0c3b-9fa8-4786-b829-03194331ac92) and [checkout](https://docs.gstproindia.com/docs/collect-gstins-at-checkout-bedd6166-c95a-4df6-8af1-d280d5ecbc4b) guides. For the drawer snippet, see [collecting GSTIN in a cart drawer](/blog/collect-gstin-shopify-cart-drawer). For the cart page and other methods, see [our B2B GSTIN guide](/blog/gst-pro-collect-gstin-b2b).

## How to collect GSTIN on the product page in Shopify

You need an Online Store 2.0 theme, because the docs say app blocks need one.

1. In GST Pro, go to **Customers** and click **Collect GST Number**.
2. In the **Product page** card, click **Enable App Block**. Your theme editor opens on the product template.
3. Place the **Collect Customer GST** block in the product information section, usually just above or below **Add to cart**. If it isn’t there, click **Add block** and choose it under **Apps**.
4. Select the block and adjust its settings (next section).
5. Click **Save** in the theme editor.

To change or remove it later, click **Manage App Block** on the same card.

### One block per product template

App blocks are added per template. Kabir sells retail bags on his default product template and 1 kg café bags on a separate wholesale template. He added the block to the wholesale template, which is where cafés shop. If you use several product templates, add the block to each one where business buyers shop.

## The block’s settings, with copyable text

| Setting | What it does | Kabir’s value |
| --- | --- | --- |
| **Button text** | Text on the button. `{rate}` becomes the product’s GST rate, and is left out if the rate isn’t known | Buying for your café? Add GSTIN |
| **Button color**, **Button text color** | Button colours. The button colour is also used for **Submit** in the popup | His brand brown, white text |
| **Title** | Popup heading | GST invoice for your business |
| **Label for GSTIN** | Label above the GSTIN field | Your 15-character GSTIN |
| **Collect Company Name?** | Adds a company name field | On |
| **Label for company** | Label above the company field | Registered business name |

The default button reads **Save 18% with GST**, where 18 is that product’s GST rate in GST Pro. Kabir changed it so home brewers wouldn’t read it as a discount. If you keep wording about savings, ask your CA whether it suits your buyers.

## Where the GSTIN goes after Submit

The buyer clicks the button, fills in the popup and clicks **Submit**. The button then shows the saved GSTIN, and they can reopen the popup to **Remove** it. The docs say what they enter is carried into the cart and saved with the order, exactly as if it had been typed on the cart page. From there, GST Pro:

- saves the GSTIN and company name with the order and to the customer, who is then listed under **Customers** as a B2B customer;
- prints them in the billing details of the invoice;
- treats the order as B2B in your GSTR-1 reports, and lists it under **B2B & e-Invoicing** if you use e-invoicing.

Because it’s saved to the customer, a café owner’s later home order can also come out B2B. See [customer GSTIN on the wrong orders](/blog/customer-gstin-wrong-orders-b2b-b2c).

## Limits to know before you rely on it

- **No Verify button.** The product page block collects the GSTIN without checking it. Registry verification is on the [cart page](https://docs.gstproindia.com/docs/verify-customer-gstins-on-the-cart-page-91bc337c-ea5a-4a01-b945-e2d1c81882a8) and in the Plus checkout block. For big accounts, [check the GSTIN yourself](/blog/verify-gstin-online) before the first invoice.
- **“Preview only” in the theme editor** means shoppers won’t see the button on that product. GST Pro couldn’t load the product’s GST details, or the store is on the earlier version of GST Pro. The editor still shows it so you can style it.
- **No block option?** Without an Online Store 2.0 theme, use the cart page instead.
- **Buy it now buttons.** Shopify says [accelerated checkout buttons](https://help.shopify.com/en/manual/payments/accelerated-checkouts) take buyers from the product page straight to checkout. GST Pro’s docs don’t say whether the product page GSTIN reaches orders placed that way, so test one before you count on it.
- **Plan.** Storefront GSTIN collection needs Business or above. Adding a GSTIN by hand works on every plan.

You can run the product page block and the cart page box together. If the cart box itself has vanished, see [the missing GSTIN box guide](/blog/gstin-box-shopify-cart-missing-or-remove).

## Test it on one order

1. Open a product with the block and click the button.
2. Enter a GSTIN in the right format, such as the docs’ example 27ABCDE1234F1Z5, plus a company name. Click **Submit**.
3. Add to cart and check out through your drawer. Repeat once with **Buy it now** if your theme shows it.
4. In GST Pro, go to **Orders** and click **Print** on the test order.
5. Confirm the GSTIN and company name appear under **Bill to**.
6. On GST Pro’s **Home**, check **Collect B2B GST Number** lists the product page as on.

Kabir’s first café order after the change came through with the GSTIN under **Bill to**, and he no longer edits café invoices by hand.

## FAQ

### Does the product page block work with a cart drawer?

Yes. It collects the GSTIN before the product reaches the drawer, so the drawer needs no changes. The docs recommend it, or the custom cart snippet, for drawer themes.

### Can a customer change the GSTIN after submitting it?

Before ordering, yes: they reopen the popup and click **Remove**, then enter it again. After the order, you can edit or delete the customer’s GSTIN under **Customers** in GST Pro, as described in its [manual B2B customer guide](https://docs.gstproindia.com/docs/add-a-b2b-customer-manually-9c90a820-dbcf-418f-8ce8-6fd8ac61a97b). A GSTIN added there also applies to the customer’s earlier orders, so you can reprint an old invoice with it. If an order already has an e-invoice, changing the GSTIN doesn’t change the registered e-invoice: cancel it within 24 hours or issue a credit note.

**Related:** [B2B GST Invoice on Shopify: Collect Customer GSTIN](/blog/gst-pro-collect-gstin-b2b) · [Collect GSTIN in a Shopify Cart Drawer](/blog/collect-gstin-shopify-cart-drawer) · [GSTIN Box Missing From Your Shopify Cart, or Not Wanted?](/blog/gstin-box-shopify-cart-missing-or-remove) · [Customer GSTIN Showing on the Wrong Orders: B2B or B2C?](/blog/customer-gstin-wrong-orders-b2b-b2c)
