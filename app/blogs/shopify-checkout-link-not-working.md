---
title: "Shopify Checkout Link Not Working? Fixes"
description: "Shopify checkout link not working? Fix Direct’s page not found, Campaign not found and Demo Mode, a discount that won’t apply, sold-out products and disabled links."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Checkout Link Guides"
tags: ["Direct", "Checkout Links", "Troubleshooting", "App Proxy"]
keywords: ["shopify checkout link not working", "direct link page not found", "campaign not found shopify", "discount not applied checkout link"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-checkout-link-not-working.webp"
    alt: "Poster-style cover: “Link says not found?” beside fixes for page not found, campaign not found, demo mode, a discount not applied and a disabled link that still opens"
---

A Shopify checkout link that stops working usually shows one of a few messages: a page not found, **Campaign not found** or a **Demo Mode** banner. Others open fine but leave the discount off or a product out. Here are the fixes from Direct’s troubleshooting docs, one problem at a time.

We’re a Shopify agency, and we don’t build Direct. This guide is an independent walkthrough based on [Direct’s public documentation](https://direct.rldocs.com/).

**Steps checked against the Direct docs on December 11, 2026.** This is one of our [Direct guides](/blog/direct-checkout-links-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield printed a QR code on the thank-you cards that go in every Ridgeline Roasters order. It opened checkout with a bag of the customer’s favorite blend and a 10% reorder code.

A few weeks later she tidied up her Direct links and gave this one a cleaner slug. The next week a customer emailed a photo of their phone: the card’s QR code opened a page that said **Campaign not found**.

## When to use it

- **A link or QR code shows an error page** instead of checkout.
- **A landing page opens, but its checkout button does nothing.**
- **Checkout opens, but the discount or a product is missing.**
- **A link you turned off still opens checkout.**
- **First-time setup:** start with our [Direct review](/blog/direct-checkout-links-review) or [create a Shopify checkout link](/blog/shopify-checkout-link).

## Quick lookup

| What you see | Likely cause | Jump to |
| --- | --- | --- |
| Shopify’s page not found | App Proxy Url doesn’t match | Page not found |
| **Campaign not found** | Link deleted, or its slug changed | Campaign not found |
| **Demo Mode** banner | Store is on the Free plan | Demo Mode |
| Checkout without the discount | The cart doesn’t meet the discount’s rules | Discount not applied |
| **SOLD OUT** or **Product(s) missing** | A product sold out or was deleted | Sold-out or deleted product |
| A disabled link opens checkout | No page set for disabled links | Disabled link still opens |

## Shopify shows a page not found

The App Proxy Url in Direct’s **Settings** doesn’t match the one in Shopify, so the link points to a page that doesn’t exist.

For most stores the App Proxy Url is `https://your-store.com/a/direct`. Shopify lets you change an app’s proxy address in your admin, and [shopify.dev](https://shopify.dev/docs/apps/build/online-store/display-dynamic-data) says the new address takes effect right away. Direct has to be told the same address.

**Find it in Shopify:**

1. Go to **Settings** > **Apps and sales channels**.
2. Open **Direct - Checkout Links & QR**.
3. Find **App Proxy Url** and note the address.

**Match it in Direct:**

1. Click **Settings** in Direct.
2. Under **App Proxy Url**, pick the start of the address: `/a/`, `/apps/`, `/community/` or `/tools/`.
3. Type the ending in the box next to it, for example `direct`.
4. Check that **URL will appear as** matches Shopify exactly, then click **Save**.
5. Copy the link again from **Home** and open it.

If the App Proxy Url changed in Shopify, links and QR codes you already shared stop working. Share the new addresses, and download QR codes again. Also note that no other app on your store can use the same App Proxy Url.

## The page says Campaign not found

The link was deleted, or its URL slug was changed after you shared it. Both break the old address and its QR code.

1. Find the link on **Home**. Search by its name.
2. Click the three dots on its row, then **Copy link**.
3. Replace the old address wherever you shared it.

If you can’t replace the old address, as with printed cards or packaging, change the slug back to the one you printed. If you deleted the link, create it again with the same URL slug. Each slug can be used once in your store, so the old one is free again only if no other link has it.

When you copy a direct link, keep the `?type=link` at the end.

## The landing page shows Demo Mode

Your store is on the Free plan, and landing pages need Pro or Advanced. The page opens, but its **Proceed to Checkout** button doesn’t work.

1. Open **Plans and pricing** in Direct.
2. Click **Start 14-day free trial** on **Pro** or **Advanced** and approve the charge.

Direct links keep working on Free. See our [landing page guide](/blog/shopify-checkout-landing-page).

## The discount wasn’t applied at checkout

Shopify still checks the discount’s own rules when the link opens checkout. If the cart doesn’t meet them, the code isn’t applied.

1. In Shopify, open **Discounts** and find the code.
2. Check its dates, minimum purchase and eligible products against what’s on the link.
3. Check the code on the link matches the discount’s code exactly. If it doesn’t, edit the link, pick the discount again under **Discount Code** and click **Save**.

One more thing to check: if an automatic discount also applies to the cart and the two aren’t set to combine, Shopify [applies the best discount for the customer](https://help.shopify.com/en/manual/discounts/discount-combinations), which may not be your code. Look at the **Combinations** settings on both discounts. For when each discount type fits, see [automatic discount vs discount code](/blog/shopify-automatic-discount-vs-code).

A link can carry only one discount code, and only code discounts can be added.

## A product sold out or was deleted

**Sold out:** the link keeps the product. In Direct it shows an **Out of stock** or **Insufficient stock** badge, and a landing page shows **SOLD OUT** next to it. Restock it, or edit the link and pick another product.

**Deleted:** editing the link shows a **Product(s) missing** banner. Remove the product from the link, add a replacement and click **Save**.

## A disabled link still opens checkout

No page is set for disabled links yet. Until you choose one, a disabled link keeps working like an enabled one, and so does its QR code.

1. Click **Settings** in Direct.
2. Under **Disabled and archived links**, choose **Your home page** or **The following URL:** and paste an address.
3. Click **Save**.

The setting covers every disabled link and landing page. Our [tracking guide](/blog/shopify-checkout-link-tracking) covers when to disable and when to delete.

## If none of these fix it

Message the Direct team from the chat inside the app, or click **Chat with Support** on **Plans and pricing**. The docs ask you to include:

- Your store’s URL.
- The **Link name** and the link’s address.
- What you expected and what you saw.
- A screenshot or short recording.

## How Dana uses it now

Dana’s problem was the renamed slug. The cards were already printed, so she opened the link, typed the old slug back in, waited for the green check and clicked **Save**. The QR code on the cards opened checkout again.

Now she leaves the slug alone on any link that’s in print. For new wording, she creates a new link instead.

## FAQ

### Why does my Direct link show a page not found?

The App Proxy Url in Direct’s **Settings** doesn’t match the one in Shopify. Copy the address from **Settings** > **Apps and sales channels** > **Direct - Checkout Links & QR**, match it in Direct and click **Save**.

### What does “Campaign not found” mean?

The link was deleted or its URL slug was changed after you shared it. Copy the current link from **Home**, or set the slug back to the one you shared.

### Why doesn’t the checkout button work on my landing page?

The page is in **Demo Mode** because your store is on the Free plan. Landing pages need Pro or Advanced.

### Why wasn’t my discount code applied from the link?

The cart doesn’t meet the discount’s rules, the discount has ended or the code on the link no longer matches. Check the discount in Shopify, then pick it again on the link.

### Why does a link I disabled still work?

Direct needs a page to send disabled links to. Set one under **Disabled and archived links** in **Settings**.

**More Direct guides:** [Direct review: Shopify checkout links and QR codes](/blog/direct-checkout-links-review).
