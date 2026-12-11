---
title: "Create a Shopify Checkout Link With Products Added"
description: "Make a Shopify link that opens checkout with products and quantities in the cart and a discount applied, using Direct, plus Shopify’s own cart permalinks."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Checkout Link Guides"
tags: ["Direct", "Checkout Links", "Discount Codes", "Tutorial"]
keywords: ["shopify checkout link", "shopify link to checkout with products", "shopify cart permalink", "shopify checkout link with discount"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-checkout-link.webp"
    alt: "Poster-style cover: “Straight to checkout” beside a Direct Checkout link holding two coffee bags and a filter pack, a discount code added and the URL slug brew-kit"
---

A Shopify checkout link opens checkout with products already in the cart, so a shopper goes from your email, post or bio straight to paying. This guide walks through making one in Direct: picking products and quantities, setting the address, handling stock and adding a discount code. It ends with Shopify’s own no-app option.

We’re a Shopify agency, and we don’t build Direct. This guide is an independent walkthrough based on [Direct’s public documentation](https://direct.rldocs.com/).

**Steps checked against the Direct docs on December 11, 2026.** This is one of our [Direct guides](/blog/direct-checkout-links-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield puts together a “Brew at Home” kit at Ridgeline Roasters: two bags of coffee and a paper filter pack. In her newsletter, she linked to the coffee collection and asked readers to add the three items themselves.

Plenty of readers clicked. Fewer found all three items, and some typed the wrong code. She wanted one link that opens checkout with the kit and the code already in place.

## When to use it

- **You’re selling a fixed set of products,** like a bundle, a kit or a refill.
- **You want the discount applied without typing it.**
- **You haven’t installed Direct yet:** start with our [Direct review](/blog/direct-checkout-links-review).
- **You want a QR code for print:** see [QR codes that open checkout](/blog/shopify-qr-code-checkout).

## Step 1: Create the link

Every plan can create direct links, including Free.

1. Click **+ Create new Link** on **Home**.
2. Enter a **Link name**. Only you see it, so name it for yourself, like “Newsletter brew kit”.
3. Under **Link type**, keep **Direct Checkout** selected.
4. Keep the URL slug Direct filled in, or type your own (Step 2).
5. Click **Add products** and pick the products for the cart.
6. Set the **Quantity** for each product.
7. Add a discount code if you want one (Step 4).
8. Click **Proceed**.

The link is saved and starts as **Enabled**. The table under the products shows each **Unit price** and the **Total**, so check them before you save.

On the Free plan you can create up to 3 direct links in total, and deleting one doesn’t give it back. Plan your links before you start testing.

## Step 2: Choose the URL slug

The link’s address is your App Proxy Url followed by its slug, for example `https://your-store.com/a/direct/summer-sale`. Direct fills in a random slug. You can type your own in the box after your App Proxy Url, then wait for the green check. If it’s in use, the box shows **This URL is taken**.

| Allowed | Not allowed |
| --- | --- |
| Letters and numbers | Spaces and other symbols |
| Hyphens (`-`) and underscores (`_`) | A hyphen or underscore at the start or end |

A few things to know:

- **Each slug can be used once in your store.**
- **Clear the box on a new link** and Direct creates a slug for you.
- **Keep `?type=link`.** Direct links show it at the end of their address, so keep it when you copy the link.
- **Pick the slug before you share.** Changing it later breaks the old address and its QR code, and shoppers see **Campaign not found**.

## Step 3: Watch stock

A product that’s out of stock shows an **Out of stock** badge when you set up the link. Restock it or pick another product before you share.

The link keeps the product if it sells out after you share it. Direct then shows an **Out of stock** or **Insufficient stock** badge on the link.

If you delete a product that’s on a link, editing the link shows a **Product(s) missing** banner. Remove the product, add a replacement and click **Save**.

## Step 4: Add a discount code

Create the code in Shopify first. Then:

1. On a new link, or after clicking **Edit Link** on an existing one, find **Discount Code** and click **Search for discount code**.
2. Type part of the code, or scroll the list.
3. Click the discount. The badge changes to **Discount added**.
4. Click **Proceed** for a new link, or **Save** for an existing one.

To remove it, click the **X** next to the code and save.

What to expect:

- **Only code discounts are listed.** Automatic discounts don’t need a link, so they aren’t shown. Not sure which type fits? See [automatic discount vs discount code](/blog/shopify-automatic-discount-vs-code).
- **One code per link.**
- **Shopify still checks the discount’s rules,** like its dates, minimum purchase and eligible products. If the cart doesn’t meet them, the code isn’t applied.

Because the code travels with the link, anyone who gets the link gets the discount. If that worries you, see [how discount codes leak](/blog/shopify-discount-code-leaks).

## Step 5: Test it

1. On **Home**, click the three dots on the link’s row.
2. Click **Open link** to open it in a new tab, or **Copy link** to paste it somewhere.
3. Check the products, the quantities and that the discount shows in checkout.

If the link shows a page not found, your App Proxy Url in Direct doesn’t match Shopify’s. See [Shopify checkout link not working](/blog/shopify-checkout-link-not-working).

## The no-app option: Shopify cart permalinks

Shopify can build a link like this without an app. A [cart permalink](https://help.shopify.com/en/manual/products/details/cart-permalink) is your store’s domain plus `/cart/` and `variant_id:quantity` pairs, separated by commas. For example, `/cart/36485954240671:3,31384149360662:1` adds 3 of one variant and 1 of another. It opens checkout by default.

Shopify’s pages also say you can:

- **Add a discount** with a `discount` parameter, like `?discount=15off`.
- **Send shoppers to the cart instead** by adding `storefront=true`.

[Shopify’s developer docs](https://shopify.dev/docs/apps/build/checkout/create-cart-permalinks) call these a legacy feature and point to its newer Cart and Checkout Permalinks.

How the two compare, going by both sets of docs:

| | Cart permalink | Direct link |
| --- | --- | --- |
| Cost | Free | Free plan for 3 links, then paid |
| Building it | By hand, with variant IDs | Pick products in the app |
| Address | `/cart/` plus variant IDs | Your App Proxy Url plus a slug you choose |
| Discount | `discount` parameter | Picked from your code discounts |
| QR code | Make your own | Built in, SVG or PNG |
| Views and orders per link | Not described on that page | Built in |
| Changing products later | Make a new link | Edit the link, same address |

If you need one or two links and don’t mind finding variant IDs, a cart permalink may be enough. Direct is easier to edit, gives you a readable address and QR code, and counts views and orders.

## How Dana uses it now

Dana’s link is called “Newsletter brew kit”, with the slug `brew-kit`. It holds two bags of coffee and one filter pack, and her newsletter code is attached. She opened it once herself, saw the code applied in checkout, then put the copied address behind a button in her newsletter.

When a coffee in the kit sold out, she swapped it for another on the same link, so the newsletter button didn’t need changing.

## FAQ

### How do I make a link that adds products to the cart on Shopify?

Create a **Direct Checkout** link in Direct, add the products and quantities and click **Proceed**. Without an app, use a Shopify cart permalink with variant IDs.

### Can I add a discount code to a checkout link?

Yes. Pick one code discount under **Discount Code**. Shopify applies it at checkout if the cart meets the discount’s rules.

### Why isn’t my automatic discount in the list?

Direct lists only code discounts. Automatic discounts don’t need a link.

### Can I change the products after I share the link?

Yes. Click **Edit Link**, change the products and click **Save**. Don’t change the URL slug, or the old address stops working.

### What happens if a product on my link sells out?

The link keeps the product and Direct shows an **Out of stock** or **Insufficient stock** badge. Restock it, or edit the link and pick another product.

**Next:** [QR Codes That Open Checkout on Shopify](/blog/shopify-qr-code-checkout).
