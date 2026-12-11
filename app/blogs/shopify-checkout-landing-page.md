---
title: "Build a Shopify Checkout Landing Page for an Offer"
description: "Build a landing page for one offer with Direct on Shopify: the five templates, every design option, Auto vs Custom market, what shoppers see and why Demo Mode shows."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Checkout Link Guides"
tags: ["Direct", "Landing Pages", "Checkout Links", "Tutorial"]
keywords: ["shopify checkout landing page", "shopify offer landing page", "direct landing page templates", "shopify landing page market"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-checkout-landing-page.webp"
    alt: "Poster-style cover: “One offer, one page” beside a Direct landing page using the Luxe template, the variant selector on, the market on Auto and the Pro plan"
---

A Shopify checkout landing page shows one offer on its own page: the products you picked, a short pitch and a button that goes straight to checkout. This guide walks through landing pages in Direct, from the templates to the market setting.

We’re a Shopify agency, and we don’t build Direct. This guide is an independent walkthrough based on [Direct’s public documentation](https://direct.rldocs.com/).

**Steps checked against the Direct docs on December 11, 2026.** This is one of our [Direct guides](/blog/direct-checkout-links-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield put together a holiday gift box for Ridgeline Roasters: two bags of beans and a ceramic dripper. She already had a direct link that dropped the box into checkout, and it worked.

But newsletter readers landed on a checkout page with no photo and no story. She wanted one page that showed the box, said why it made a good gift and still got people to checkout in one click.

## When to use it

- **Your offer needs a bit of explaining,** like a bundle, a gift box or a launch.
- **You want shoppers to change the variant or quantity** before they pay.
- **You run an ad for one country** and want that market’s prices.
- **You just want the cart filled and checkout open:** a plain direct link is simpler. See [create a Shopify checkout link](/blog/shopify-checkout-link).

## Direct link or landing page?

| | Direct link | Landing page |
| --- | --- | --- |
| **Where it opens** | Shopify’s checkout | A page on your store’s domain, then checkout |
| **Plan** | Every plan, including Free | Pro or Advanced |
| **Design** | None | Template, logo, title, media, description |
| **Shopper can change variant or quantity** | No | If you turn it on |
| **Market setting** | No | Auto or Custom |

Both can carry one discount code, and both get an address and a QR code.

## Step 1: Check your plan

Landing pages need the Pro or Advanced plan. On Free, **Landing page** shows **Requires Pro** and you can’t select it. Both paid plans start with a 14-day free trial, and our [Direct review](/blog/direct-checkout-links-review) covers the pricing.

## Step 2: Create the landing page

1. Click **+ Create new Link** on **Home**.
2. Enter a **Link name**. Only you see it.
3. Under **Link type**, select **Landing page**.
4. Choose a **Market** (Step 4 below).
5. Click **Add products**, pick the products and set each **Quantity**.
6. Add a discount code if you want one.
7. Under **Landing page design**, pick a template and what the page shows (Step 3 below).
8. Click **Proceed**.

For the discount, create the code in Shopify first. Only code discounts are listed, and a page can have one. Not sure whether you need a code at all? See [automatic discount vs discount code](/blog/shopify-automatic-discount-vs-code).

## Step 3: Pick a template and what the page shows

Under **Landing page design**, click **Change template**, then **Select** on the one you want. There are five templates:

- Minimalistic (new pages start with this one)
- Neobrutal
- Mono
- Baseline
- Luxe

Then tick each part you want on the page:

| Option | What it adds |
| --- | --- |
| **Your Logo** | Your logo. Click **Select Image...** to pick or upload one. |
| **Landing page title** | A title. Type it in the box that appears. |
| **Show Media** | An image (**Content Image**) or a YouTube video (**Content Video**). |
| **Description** | Text you can format. On for new pages. |
| **Show Variant Selector** | Lets shoppers pick another variant of a product. |
| **Show Quantity Selector** | Lets shoppers change how many they buy. |

Click **Proceed** for a new page, or **Save** for an existing one.

A few things the docs point out:

- **Images** can be GIF, JPG or PNG. You pick them from your Shopify Files or upload new ones there.
- **Videos** must be YouTube. Other video sites aren’t supported.
- **The title, description and content image** also show in the preview when the link is shared on social media, so write them with that in mind.
- **No custom CSS or code.** The templates and options above are what you get. The Advanced plan adds a custom design template.

## Step 4: Set the market

The **Market** setting tells Shopify which country the page is for, so the cart uses that market’s prices and currency. [Shopify Markets](https://help.shopify.com/en/manual/markets) is where you set those prices and currencies in the first place. Only landing pages have this setting.

| **Market** | What it does |
| --- | --- |
| **Auto** | Uses the country your store detects for each shopper. |
| **Custom** | Always uses the **Country** you pick. |

New landing pages start on **Auto**, which suits a page you share everywhere. Pick **Custom** when the page is for one country only.

The docs give this example: you run an ad for shoppers in Canada, so you set **Market** to **Custom** and **Country** to Canada. The page’s address then ends in `?country=CA`, and the cart uses your Canada market.

## What shoppers see

When someone opens the page, they see:

- Your products with their subtotal and total.
- A **Proceed to Checkout** button that opens Shopify’s checkout with the cart and your discount.
- A remove option on each product. Removed products can be added again with **Add Back**.
- **SOLD OUT** next to a product that’s out of stock.

## Step 5: Test and share it

1. On **Home**, click the three dots on the page’s row, then **Open link**.
2. Check the products, totals and discount, then click **Proceed to Checkout** and confirm the discount shows.
3. Click **Copy link** to share it, or **Download SVG** or **Download PNG** for the QR code.

The page lives on your own domain at your App Proxy Url, for example `https://your-store.com/a/direct/holiday-box`. Our [QR code guide](/blog/shopify-qr-code-checkout) covers printing it, and our [tracking guide](/blog/shopify-checkout-link-tracking) explains why a landing page counts views once per browser.

## What Demo Mode means

If your store moves back to the Free plan, existing landing pages show a **Demo Mode** banner and their **Proceed to Checkout** button stops working. To fix it, open **Plans and pricing** in Direct and start a Pro or Advanced plan. If a page shows Demo Mode and you didn’t expect it, see [checkout link not working](/blog/shopify-checkout-link-not-working).

## How Dana uses it now

Dana created a landing page for the gift box on the Pro trial. She chose the Luxe template, added her logo, a title and a photo of the box, and wrote two lines on who it suits. She turned on **Show Variant Selector** so shoppers could pick whole bean or ground, and left the market on **Auto**.

She swapped the newsletter button over to the new page and kept the direct link for repeat buyers who already knew the box.

## FAQ

### Can I make a landing page on Direct’s free plan?

No. Landing pages need Pro or Advanced. On Free, **Landing page** shows **Requires Pro**, and pages made on a paid plan show **Demo Mode** if you go back to Free.

### Can I change the design with my own CSS?

No. You pick one of five templates and choose which parts show. The Advanced plan includes a custom design template.

### Can shoppers pick a different size or flavor on the page?

Yes, if you tick **Show Variant Selector**. Tick **Show Quantity Selector** to let them change how many they buy.

### How do I show prices in Canadian dollars for a Canadian ad?

Set **Market** to **Custom** and **Country** to Canada. The cart then uses your Canada market’s prices and currency, as set up in Shopify Markets.

### Can I add a video to the landing page?

Yes, a YouTube video. Tick **Show Media**, choose **Content Video** and paste the YouTube address. Other video sites aren’t supported.

**Next:** [Track Shopify Checkout Links: Views, Orders, UTMs](/blog/shopify-checkout-link-tracking).
