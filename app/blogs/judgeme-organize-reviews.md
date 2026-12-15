---
title: "Organize Judge.me Reviews: Product Groups, Moves, Dates"
description: "How Judge.me product groups share reviews across products, when Judge.me can move a review, how to change or hide review dates, and how to show variants."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Product Reviews", "Review Management", "Shopify Apps", "Tutorial"]
keywords: ["judge.me product groups", "share reviews across products shopify", "move reviews to another product", "judge.me review dates"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-organize-reviews.webp"
    alt: "Poster-style cover for Organize Judge.me Reviews: Product Groups, Moves, Dates"
---

Reviews are tied to the product they were written for, which gets awkward when you relaunch a product, split one listing into several or merge duplicates. Judge.me product groups solve most of that by sharing reviews across related products without moving them. This guide covers static and dynamic groups, what Judge.me will and won’t move, how to change or hide review dates, and how to show which variant a reviewer bought.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She sells her Ridgeline Blend as three separate listings: whole bean, ground and a 5 lb bag. Most reviews sit on the whole-bean page, so the other two look empty. She’s also replacing last winter’s seasonal blend with a new recipe and doesn’t want to start that page from zero.

## How Judge.me product groups work

The [product groups article](https://judge.me/help/en/articles/8375162-sharing-reviews-across-product-groups) (Awesome plan) says every product in a group shares its reviews with all the others. A new review on any grouped product publishes on its own page and on the other pages in the group, and review counts and ratings update to match.

Judge.me suggests groups for variants sold as separate listings, similar products that do the same job, new versions of a seasonal or rebranded product (even after deleting the old page), and listings you merge into one.

The limits:

- Each product can belong to only one group.
- A group can hold up to 10,000 products.
- Reviews may take at least 2 minutes to appear after you add a product.
- Out-of-stock products can be added.
- Pinning a review from a group pins it on every product in that group.

![Judge.me Product groups list with a static and a dynamic group and the Refresh All Groups button](/blog/judgeme/judgeme-organize-reviews-1.webp)

*Image: Judge.me help center.*

### Create a static group

Static groups are ones you build by hand. If you add products manually, the first 25 update right away; the rest update when a new review is received, published or hidden.

1. In Judge.me, go to **Settings > Product groups**.
2. Click **Create a static product group**, or, if you already have groups, **Create group ▾** and then “Static group”.
3. Enter a **Group name**, up to 50 characters.
4. Click **Add products manually**, search or filter by **Type** or **Vendor**, select products and click **Add**.
5. Click **Save**.

To rename it or add more products later, click the three-dot icon **(...)** next to the group, select **Edit**, make your change and click **Save**.

To remove products, open the group with **Edit**, select them and click **Remove from group**. Each product goes back to its own review count. If you don’t know which group a product is in, go to **Settings > Product management**, click the group name next to the product and choose **Remove group**, or pick another group and click **Add group** to move it. The article notes the group dropdown doesn’t work in Safari, so use another browser for this.

![Judge.me Product group pop-up with group options and Remove group and Add group buttons](/blog/judgeme/judgeme-organize-reviews-2.webp)

*Image: Judge.me help center.*

### Create a dynamic group

Dynamic groups fill themselves.

1. Go to **Settings > Product groups**.
2. Click **Create a dynamic product group**, or **Create group ▾** and then “Dynamic group”.
3. Choose an attribute: **Product name** (contains a keyword), **Product tag** or **Product collection**.
4. For tags or collections, select one; picking several creates separate groups.
5. Click **Add**, then **Create**.

Things to know:

- Tag-based groups are named after the tag, such as “Tag: apple”, and the name can’t be changed.
- Remove the tag and the product leaves the group. A product you add by hand without the tag may be removed later.
- Groups sync once a day. **Refresh all groups** forces an update, up to 3 times in a 24-hour window that starts at your first refresh.
- Collection groups fetch up to 250 products per collection.
- Shopify bundle products are never added to dynamic groups; use a static group for them.

### Delete a group

Click the three-dot icon next to a group and select **Delete**, or select several and click **Delete groups**. Reviews go back to showing on each product separately.

### Where grouped reviews show

In the Review Widget, grouped reviews appear in search, respect rating and media filters, and can be pinned. In the [Review Snippets Widget](/blog/judgeme-snippets-ugc-widgets), a review from another product in the group carries a **Review for: [Product Name]** label.

Dana made a static group for the three Ridgeline Blend listings and another with the old and new seasonal blends.

## Can you move reviews to another product?

Mostly no. The [moving reviews article](https://judge.me/help/en/articles/12050430-moving-reviews-from-one-product-to-another) says Shopify requires reviews to stay linked to the product they were submitted on, so reviews can’t be freely reassigned.

**Moving all reviews** from one product to another is no longer possible. Judge.me also generally advises against exporting and re-importing them, because that can cause duplicates. Use product groups instead. The exception: if you deleted a product in Shopify by mistake and recreated it, contact Judge.me with the old product’s ID (or one review’s ID) and a link to the new product, and the team will check whether the reviews can move.

**A single review left on the wrong product** can usually be moved by Judge.me’s team after checking. Send all three of these:

1. The **Review ID**: in **Reviews**, click the ⋯ icon on the review and select **View review details**.
2. A link to the correct product, or its product ID.
3. Proof it was submitted on the wrong product, such as order details, a screenshot or an explanation.

Judge.me can only move customer-submitted reviews. It can’t move reviews synced from Google Business Profile or imported from Etsy with a JSON file. A moved review also stays where it was in TikTok Shop, because TikTok doesn’t allow review editing.

## Judge.me review dates

The [review dates article](https://judge.me/help/en/articles/8370210-review-dates) covers three things.

**Editing dates.** Dates on customer-submitted reviews, from email or the web, can’t be changed. Imported reviews can, when you edit the review.

**Changing the format** (Free):

1. Go to **Settings > Language**.
2. Under **Date and location format**, choose a **Date format**: a relative timestamp like “2 weeks ago”, American mm/dd/yyyy or mm/dd/yy, or European dd/mm/yyyy or dd/mm/yy.
3. Click **Save**.

**Hiding dates.** Each widget has its own **Show review date** checkbox:

- **Review Widget, new version** (Free): **Settings > Widgets > Review Widget**, open **Reviews section**, then uncheck it under **Transparency and privacy**.
- **Review Widget, legacy version** (Free): the same page, under **Theme**.
- **Happy Customers Widget, new version** (Awesome): **Settings > Widgets > Happy Customers Widget**, **Reviews section**, under **Transparency settings**.

## Show product variants with reviews

The [variants article](https://judge.me/help/en/articles/10696600-showing-product-variants-in-the-review-request-emails-review-widget-and-happy-customers-widget) says variant details, such as “Variant: S / Beige”, appear automatically in review request emails and on the Judge.me-hosted review page, with no setup.

Showing them on your storefront is an Awesome feature:

1. Go to **Settings > Widgets > Review Widget** and open **Reviews section**.
2. Under **Content display**, check **Show product variant if available**. On the legacy widget, it’s at the bottom of **Review card details**.
3. Click **Save**.

The Happy Customers Widget has the same checkbox, in its new version only. Backfilling older reviews can take up to 5 days. The “Variant:” label can’t be renamed to “Size” or “Grind”. In multi-language stores the label is translated, but variant values are only translated for stores in the Early user program.

## Featuring and pinning, briefly

Featuring a review sends it to carousels, the Reviews Grid and pop-ups set to featured or manual selection; pinning keeps up to 5 reviews per product at the top of the Review Widget. Both are tags in the Reviews dashboard, covered in [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews).

## Mistakes to avoid

- **Re-importing reviews onto a new product.** Judge.me advises against it because of duplicates. Group the products instead.
- **Adding one product to two groups.** Each product can only belong to one.
- **Hand-adding untagged products to a dynamic group.** They can drop out at the next sync.
- **Expecting bundles in tag groups.** Bundles only join static groups.
- **Requesting a move without all three details.** Judge.me says it can only move a review when the review ID, correct product and proof are all provided.

## FAQ

### Are Judge.me product groups free?

No. The help article marks product groups as an Awesome plan feature, and the pricing page lists product grouping under Awesome only.

### Can I change the date on a customer’s review?

No. Only imported reviews can have their dates edited.

### How long do grouped reviews take to show?

At least 2 minutes after you add a product. For manual groups beyond the first 25 products, the update waits for the next review event.

### Will grouped reviews count toward each product’s rating?

The article says review counts and ratings on product pages update to reflect the group. Removing a product returns it to its own count.

**Related:** [Judge.me Profanity Filter, PII Censoring and Blocklists](/blog/judgeme-profanity-filter-blocklist) · [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews) · [Import Reviews to Shopify With Judge.me: CSV to AliExpress](/blog/judgeme-import-reviews)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
