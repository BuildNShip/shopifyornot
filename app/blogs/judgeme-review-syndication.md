---
title: "Sync Judge.me Reviews to Shop App, TikTok Shop and Meta"
description: "How Judge.me Shop app reviews sync both ways, plus TikTok Shop, Meta, cross-store syndication, Wholescale, Etsy and Google Business Profile syncs and exports."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Shop App", "TikTok Shop", "Review Syndication", "Shopify Apps"]
keywords: ["judge.me shop app reviews", "sync reviews to tiktok shop", "meta review syndication", "cross-store syndication shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-review-syndication.webp"
    alt: "Poster-style cover for Sync Judge.me Reviews to Shop App, TikTok Shop and Meta"
---

Reviews you earn on your Shopify store can work on other channels too. Judge.me Shop app reviews sync in both directions, and the same help center covers pushing verified reviews to TikTok Shop and Meta, sharing them across your own stores, sending them to retailers through Wholescale, and pulling reviews in from Etsy and Google Business Profile. This guide maps every route, what each one sends, and which plan it needs.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her shoppers find her on the Shop app, she has a TikTok Shop for gift sets, and she still sells a few mugs on Etsy. She wants her reviews visible everywhere without copying them by hand. Google Shopping has its own guide, [Shopify Reviews on Google Shopping and Search](/blog/judgeme-google-shopping-reviews), so we skip it here.

## Every sync route at a glance

| Destination or source | Direction | Plan, as stated |
| --- | --- | --- |
| [Shop app](https://judge.me/help/en/articles/8362827-syncing-reviews-with-shop-app) | Both ways | Free |
| [TikTok Shop](https://judge.me/help/en/articles/10305619-syncing-verified-product-reviews-to-tiktok-shop) | To TikTok Shop | Awesome |
| [Meta (Facebook and Instagram shops)](https://judge.me/help/en/articles/8362521-syncing-product-reviews-to-facebook-and-instagram-shops-with-meta-syndication) | To Meta | Awesome, US stores only |
| [Cross-store syndication](https://judge.me/help/en/articles/8375646-sharing-reviews-across-your-shopify-stores-with-cross-store-syndication) | Between your stores | Awesome, on every store |
| [Two-store migration](https://judge.me/help/en/articles/13045740-migrating-reviews-between-two-shopify-stores) | One-off, old store to new | Free |
| [Wholescale](https://judge.me/help/en/articles/13845472-sync-verified-reviews-to-retail-partners-using-wholescale) | To retailers | Awesome |
| [Etsy](https://judge.me/help/en/articles/10713924-syncing-reviews-from-etsy) | From Etsy | Free |
| [Google Business Profile](https://judge.me/help/en/articles/10984647-syncing-reviews-from-google-business-profile) | From Google | Free |
| [CSV export](https://judge.me/help/en/articles/8236266-exporting-reviews) | Out to a file | Free |

## How Judge.me Shop app reviews sync both ways

**From Judge.me to Shop.** Judge.me pushes all product reviews to Shopify as metaobjects, including pending, hidden and archived ones, and Shop decides what to show. Shop needs a review linked to a **Customer ID**, **Order ID** and **Product ID**, in English, and not imported or migrated by CSV. Store reviews, hidden or archived reviews, imports, Google and Etsy syncs, Reviewbit WhatsApp reviews and unconfirmed web reviews are always left out. A review can be verified in Judge.me and still not appear in Shop. Product groups don’t carry over either.

To turn it on:

1. In your Shopify admin, go to **Shop > Settings**.
2. Scroll to **Reviews from Partner apps**.
3. Check **Display reviews from partner apps in the Shop app**.

**Shop > Reviews** shows how many Judge.me reviews Shop has accepted.

**From Shop to Judge.me.** This sync is on by default. Reviews with body text come in as **Shop App** reviews, published automatically with a **Verified by Shop** badge. Rating-only reviews don’t sync. Your moderation settings don’t apply, and you can’t edit, hide or delete them one by one: you keep them all or switch the sync off under **Settings > Integrations > Shop** with **Disable**, which removes every synced Shop review. The same page sets the badge color to **Dark** or **Light**. Shop app reviews get no coupons or admin notifications, but they do flow into Meta, TikTok Shop and the API Product Ratings feed for Google Shopping.

The article also describes **Judge.me Picks**, a Shop app Mini that recommends products based on verified Judge.me reviews.

## Sync reviews to TikTok Shop

TikTok Shop syndication is an Awesome feature, open to Shopify merchants in 17 countries including the US and UK. Only verified product reviews go, hidden and archived ones included. Store reviews and unverified reviews don’t.

1. Make sure your products are on TikTok Shop, either through the TikTok sales channel app or added by hand with the same barcode as Shopify.
2. Go to **Settings > Integrations > TikTok Shop (Beta)**, pick your country and click **Continue to sign in**, then authorize.
3. Back in **Settings > Integrations**, open TikTok Shop and click **Get started**.
4. Choose **Match using Shopify IDs** if you used the official connector, or **Match using GTIN barcodes** if not.
5. Check **I confirm…**, click **View breakdown**, then **Import reviews**.

The first sync can take up to 5 days, then new reviews go every 7 days. You can also click **Sync reviews manually** up to twice in a rolling 24 hours. TikTok doesn’t support edits or deletions, and reviews can’t be resynced, so choose the matching method carefully. Reviewer names go as initials only.

## Meta review syndication for Facebook and Instagram shops

Meta syndication is on the Awesome plan for US stores only. Go to **Settings > Integrations > Meta**, select **Enable review syndication** in **Meta Shop**, and click **Enable**. Judge.me sends Meta a feed, and the article says it can take up to 2 weeks before reviews show. Rating-only reviews, AliExpress imports and store reviews are left out. You can’t pull single reviews back from Meta: disabling deletes the whole feed, and Meta decides when old reviews disappear.

This is different from posting reviews to your Facebook or Instagram pages, which [Share Shopify Reviews on Instagram, Facebook and X](/blog/judgeme-social-sharing) covers.

## Cross-store syndication on Shopify

If you run several Shopify stores that sell the same products, cross-store syndication puts them in a **store group**. Every store must be on Awesome, and products match only when their full list of variant SKUs is the same.

1. On the first store, go to **Settings > Import reviews > Import from another store > Sync reviews with another active Shopify store** and click **Create a new group**.
2. Copy the **token**.
3. On the second store, in a separate session, paste it into **Or join an existing group** and click **Join group**.

Published product and store reviews are shared, with photos, names, replies and verified status. Hidden or pending reviews, Q&A and Instagram posts aren’t. Shared reviews show in the Review Widget, Star Rating Badge, Happy Customers and a few others, but not in carousels, pop-ups, AI summaries or Medals, and they’re left out of Google Shopping. If any store drops to Free, it leaves the group.

Moving to a new store for good is different. The two-store migration is a Free export and import, and those reviews arrive unverified. Our [migration guide](/blog/judgeme-migrate-reviews) covers it alongside other apps.

## Wholescale for retail partners

Wholescale is a separate app that sends verified Judge.me reviews to retailers such as Walmart, Wayfair, Lowe’s and TikTok Shop. You connect it with your Judge.me public and private API tokens under **Reviews > Connect via API** in Wholescale. It needs valid GTINs or UPCs, retailer approval and Wholescale’s own moderation. Only new reviews flow by default, and the article mentions a one-time fee for historical ones. For pricing, check that app’s listing.

## Pull reviews in from Etsy and Google Business Profile

**Etsy (Free).** Under **Settings > Integrations > Etsy**, click **Get started**, grant access, then **Sync reviews**. Choose **Automatically match products by SKUs codes** or **Match products manually**, and leave **Skip duplicated reviews when running the import (Recommended)** on. Written reviews from active listings arrive as verified, then sync every 7 days. Edits on Etsy don’t carry over, and Etsy reviews are left out of Google Shopping.

**Google Business Profile (Free).** Go to **Settings > Google, SEO and AI > Google Business Profile**, click **Connect to Google Business**, accept the policy note, sign in, then click **Initiate** and pick locations. Reviews arrive as unverified store reviews every 7 days, without photos, and can’t be moved to products.

![Judge.me Google Business Profile settings showing the connection status and a review sync every 7 days](/blog/judgeme/judgeme-review-syndication-1.webp)

*Image: Judge.me help center.*

## Exporting reviews

From **Reviews**, click **Export** and choose all, published, hidden or archived reviews. Files under 100 reviews download at once; bigger ones are emailed to your admin notification addresses, with a link that expires after 3 hours. Each file holds up to 100,000 reviews. Videos, SKUs, order details, verified status and tags aren’t included.

## Mistakes to avoid

- **Picking the wrong TikTok match method.** Reviews can’t be resynced once sent.
- **Expecting imports in Shop.** CSV imports and migrations are always excluded.
- **Missing SKUs.** Cross-store syndication and automatic Etsy matching both depend on them.
- **Disabling the Shop sync casually.** It removes every Shop review already in Judge.me.
- **Re-importing an export into the same store.** Judge.me warns this can create duplicates; use product groups instead.

## FAQ

### Are Judge.me Shop app reviews free?

Yes. The Shop app article is marked “Available on the Free plan”.

### Why do some verified reviews not show in Shop?

Shop needs a linked Shopify customer and an English review. A review can be verified in Judge.me and still fail Shop’s checks.

### Can I delete a review from TikTok Shop?

Not through Judge.me. TikTok doesn’t support edits or deletions, so the article points you to TikTok support.

### Do Etsy and Google reviews count as verified?

Etsy syncs do. Google Business Profile syncs don’t, because Google doesn’t verify them.

**Related:** [Shopify Reviews on Google Shopping and Search](/blog/judgeme-google-shopping-reviews) · [Switch to Judge.me From Yotpo, Loox, Stamped or Okendo](/blog/judgeme-migrate-reviews) · [Share Shopify Reviews on Instagram, Facebook and X](/blog/judgeme-social-sharing)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
