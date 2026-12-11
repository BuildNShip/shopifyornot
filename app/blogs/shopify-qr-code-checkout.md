---
title: "QR Codes That Open Checkout on Shopify"
description: "Print a QR code that opens Shopify checkout with products in the cart: SVG vs PNG from Direct, when the code changes, disabled links and why UTMs aren’t in it."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Checkout Link Guides"
tags: ["Direct", "QR Codes", "Checkout Links", "Tutorial"]
keywords: ["shopify qr code checkout", "shopify qr code for product", "qr code reorder shopify", "direct qr code"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-qr-code-checkout.webp"
    alt: "Poster-style cover: “Scan the bag, reorder” beside an SVG QR code for print, a one-bag reorder link with the slug house-blend-reorder, a new QR after a slug change, and no UTMs in QR codes"
---

A Shopify QR code that opens checkout lets someone holding your packaging, flyer or sign buy in a few taps, with the products already in the cart. This guide covers the QR codes Direct makes for every link: which file to download, what to print them on, what changes the code and what happens when a link is turned off.

We’re a Shopify agency, and we don’t build Direct. This guide is an independent walkthrough based on [Direct’s public documentation](https://direct.rldocs.com/).

**Steps checked against the Direct docs on December 11, 2026.** This is one of our [Direct guides](/blog/direct-checkout-links-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield ships most of Ridgeline Roasters’ coffee in 12-ounce bags. When a customer runs low, they have to find the store, search for the coffee and go through the cart again.

She wanted a small QR code on the back label of her house blend: scan it, and checkout opens with one bag of that blend ready to buy. The labels are printed in a big run, so the code had to keep working for months.

## When to use it

- **You want a QR code on packaging, a flyer, a sign or a card** that opens checkout.
- **You already have a direct link or landing page** and need its QR code.
- **You don’t have a link yet:** start with [create a Shopify checkout link](/blog/shopify-checkout-link).

## Every link already has a QR code

You don’t make QR codes separately. Every direct link and landing page has an address and a QR code, and both open the same thing. Use the address online and the QR code in print.

So the first step is a link with the right products, quantities and, if you want one, a discount code.

## Step 1: Download the QR code

**From Home:**

1. Click the three dots on the link’s row.
2. Pick an action:

| Action | What it does |
| --- | --- |
| **Open link** | Opens the link in a new tab so you can test it |
| **Copy link** | Copies the address |
| **Download SVG** | Saves the QR code as an SVG file |
| **Download PNG** | Saves the QR code as a PNG image |

**From the link’s page:**

1. Click the three dots on the link’s row, then **View Details**.
2. Click **Download** under the QR code, then **SVG** or **PNG**.

## Step 2: Pick SVG or PNG

The docs say SVG stays sharp at any size, so use it for printed signs and packaging.

| Use | File |
| --- | --- |
| Product labels and packaging | SVG |
| Posters, table signs, banners | SVG |
| Flyers and printed cards | SVG |
| Social posts, slides, a quick message to a printer who wants an image | PNG |

If your printer or label tool takes SVG, send that. A PNG is an image at a fixed size, so it can look soft if it’s scaled up for a large sign.

You can’t change the QR code’s colors or add a logo. Plan your label design around a plain code.

## Step 3: Test before you print

1. Click **Open link** on **Home** and check the cart and discount in checkout.
2. Scan the downloaded file with your phone, from the screen or a test print.
3. Check it opens the same checkout.

It’s much cheaper to find a wrong quantity now than after a print run.

## When the QR code changes

The QR code holds the link’s address. It changes if you change either part of that address:

- **The link’s URL slug.** Shoppers who scan an old code see **Campaign not found**.
- **Your App Proxy Url,** in Shopify or in Direct’s **Settings**. Codes you already printed stop working until the two match again.

Download the code again after either change, and replace any you’ve shared.

Those are the only two changes the docs list. Since the address stays the same, you can edit a link’s products, quantities or discount code and **Save**, and the printed code opens the updated cart. That’s what makes a long print run safe: pick the slug once, then edit the link behind it.

Deleting a link also breaks its code. Shoppers see **Campaign not found**. If that happens, create the link again with the same slug.

## Disabled links still open

Disabling a link doesn’t stop its QR code by itself. The docs say that until you choose a page for disabled links, a disabled link keeps working like an enabled one and still opens checkout.

To send disabled links somewhere else:

1. Click **Settings** in Direct.
2. Under **Disabled and archived links**, choose **Your home page**, or **The following URL:** and paste an address, like a collection page.
3. Click **Save**.

The setting applies to every disabled link and landing page, and their QR codes follow it. This is useful for printed codes you can’t recall: when a seasonal product ends, disable its link and scans land somewhere useful instead of an old offer.

## UTM parameters aren’t in the QR code

The QR codes Direct creates don’t include UTM parameters. If you add UTMs to a copied address for an ad or email, the QR code for that link still holds the plain address.

You can still see how a printed code performs. **Views** and **Orders** are counted on every plan. If a link is only ever shared as a QR code, its numbers are your scan results. One way to do that is a separate link for each printed piece. On the Free plan, each one uses one of your 3 links. See [track Shopify checkout links](/blog/shopify-checkout-link-tracking).

## How Dana uses it now

Dana created a **Direct Checkout** link called “House blend bag reorder” with the slug `house-blend-reorder` and one bag of the blend. She downloaded the SVG and sent it to her label printer, then scanned a test label before approving the run.

In **Settings**, she set disabled links to go to her coffee collection. If she ever retires the house blend, she’ll disable the link, and old bags will still lead somewhere sensible.

Because the label code is its own link, its **Views** and **Orders** show how many customers reorder from the bag.

## FAQ

### How do I make a QR code that goes straight to checkout on Shopify?

Create a direct link in Direct with the products you want, then click the three dots on its row and choose **Download SVG** or **Download PNG**.

### Should I use SVG or PNG for printing?

SVG. The docs say it stays sharp at any size, so it suits signs and packaging. Use PNG where an image file is required.

### Will my printed QR code stop working if I edit the link?

Not if you only change products, quantities or the discount code. Changing the URL slug or your App Proxy Url, or deleting the link, breaks it.

### I disabled a link. Why does its QR code still open checkout?

No page is set for disabled links yet. Choose one under **Disabled and archived links** in Direct’s **Settings**.

### Can I add my logo or brand colors to the QR code?

No. The docs say you can’t change the QR code’s colors or add a logo.

**Next:** [Build a Shopify Checkout Landing Page for an Offer](/blog/shopify-checkout-landing-page).
