---
title: "Bulk Redeem Codes in a Hype Discounts Campaign"
description: "Put hundreds of unique codes on one Hype Discounts campaign: how bulk codes get there, what changes on Home and Common settings, and what blocks show shoppers."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Discount Codes", "Unique Codes", "Tutorial"]
keywords: ["shopify bulk discount codes campaign", "Hype Discounts bulk codes", "unique codes one discount shopify", "View codes in Shopify"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-bulk-redeem-codes-campaign.webp"
    alt: "Poster-style cover: 500 unique redeem codes inside one discount campaign"
---

Bulk redeem codes let one Hype Discounts campaign hold hundreds of unique codes instead of a single shared one. Each customer gets their own code, and the campaign’s banners and blocks still work for every one of them. This guide covers how the codes get onto a campaign, what changes in Hype when they do, and the settings to get right first.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 11, 2026.** This is one of our [Hype Discounts guides](/blog/hype-discounts-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield already had a Hype code campaign at Ridgeline Roasters for her newsletter: 15% off whole-bean bags, with a banner on product pages. It worked, but the single code ended up on a coupon site within a week.

She wanted each subscriber to get their own code for the same offer, without losing the banner or building a second campaign. Her question was whether Hype could handle a campaign with 500 codes instead of one.

## When to use it

- **You want one offer with a code per customer,** such as a newsletter, thank-you card or loyalty reward.
- **A shared code leaked** and you want to keep the campaign but stop the spread. See [stop discount codes leaking](/blog/shopify-discount-code-leaks) for the wider plan.
- **You still want Hype’s blocks** on your store for everyone holding a code.
- **You haven’t picked a campaign type yet:** read [automatic discount vs code vs link](/blog/shopify-automatic-discount-vs-code) first. Bulk codes only make sense on a code or link campaign.

## How bulk codes get onto a campaign

Hype doesn’t generate bulk codes itself. The docs put it this way: another app can add bulk codes to a campaign’s discount in Shopify.

That works because every Hype code or link campaign is backed by a discount in your Shopify admin, with the code you typed on **Common settings**. An app that adds codes to an existing Shopify code discount can add more codes to that same discount.

Cody is one app built that way: it adds codes to a discount you already have and doesn’t change the discount’s value, rules or dates. Our guide to [generating thousands of unique discount codes](/blog/shopify-bulk-unique-discount-codes) walks through it. Cody is a separate app, and we don’t build it either.

## Steps

1. **Create the Hype campaign first.** On **Campaign name & type**, choose **Public campaign**, then **Discount code, to be applied by the customer**, or choose **Link campaign**.
2. **Finish Common settings.** Type a **Discount code** (or click **Generate random code**) and click **Save**. Set usage limits, eligibility and dates here too (see below).
3. **Save the Discount step** so the campaign actually gives a discount, and add any blocks.
4. **Add the bulk codes with your other app.** Pick the Shopify discount that has your campaign’s code.
5. **Check Hype’s Home page.** The campaign should now show the new code count.

## What changes in Hype once a campaign has many codes

When a campaign has more than one code, the docs list three changes:

| Where | What you see |
| --- | --- |
| **Method** column on **Home** | The code count, such as **500 Codes** |
| **Discount code** field on **Common settings** | Locked, with a banner linking to **View codes in Shopify** |
| Your store’s blocks | They show for all the codes, with the customer’s own code in them |

The locked field is the one to remember. You can’t rename or replace the code from Hype once bulk codes are attached. To see or manage the codes, click **View codes in Shopify** and work from the discount in your Shopify admin.

### What blocks show

Blocks on a code campaign show once the code is on the cart, and that holds for every bulk code. Block text can use the `{{discount_code}}` variable, which shows the campaign’s discount code. With bulk codes, the docs say the blocks carry the customer’s own code, so a shopper who applied `NEWS-7KQ2` sees their code rather than the one you typed on **Common settings**. Our guide to [banner text and variables](/blog/shopify-discount-banner-text-variables) covers the rest of the variables.

## Settings to get right before you add codes

Every code on the discount follows the campaign’s settings. Decide these on **Common settings** first.

| Setting | Why it matters with bulk codes |
| --- | --- |
| **Maximum discount rules** | Code and link campaigns only. **Limit to one use per customer** and **Limit number of times this discount can be used in total** live here. |
| **Customer eligibility** | **All customers**, **Segments** or **Customers**. Segments pick from what already exists in Shopify. |
| **Logged-in customers only** | The docs’ suggestion for the strictest limit, so Shopify always knows who the customer is. |
| **Active dates** | Every code stops working when the campaign ends. |
| **Combinations** | Applies to every code the same way. |

How the total limit counts across many codes is a Shopify question, not a Hype one. Our guide to [making unique codes single-use](/blog/shopify-unique-code-usage-limits) explains it with Shopify’s own reference.

## Good to know

- **Don’t switch types after adding codes.** The docs say switching between **Automatic** and a code replaces the Shopify discount, and usage limits reset. Settle on the type before you add bulk codes, since the codes belong to the old discount.
- **Automatic campaigns can’t hold codes.** Customers do nothing on an automatic campaign, so there’s nothing to attach codes to.
- **Codes don’t use automatic slots.** Only automatic campaigns use one of the 25 automatic discount slots.
- **A link campaign keeps its code on the cart** while the customer browses. Anyone with a code can still enter it at checkout without the link.
- **Shopify caps codes per store.** Shopify allows 20,000,000 unique discount codes in total per store, per [its discount codes page](https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes).
- **Changes can take a few minutes** to show on your store.

## How Dana uses it now

Dana kept her newsletter campaign as a code campaign, turned on **Limit to one use per customer**, and had 500 unique codes added to its Shopify discount. The **Method** column on **Home** now reads **500 Codes**, and subscribers see their own code in the product-page banner once it’s on the cart. When she wants to check a code, she clicks **View codes in Shopify**.

## FAQ

### Can one Shopify discount campaign have hundreds of unique codes?

Yes. Another app can add bulk codes to a Hype code or link campaign’s discount in Shopify, and the campaign then shows the code count, such as **500 Codes**, on **Home**.

### Why can’t I edit the discount code in Hype Discounts?

The campaign has more than one code. Hype locks the **Discount code** field on **Common settings** and shows a banner linking to **View codes in Shopify**.

### Do discount banners show the customer’s own code?

Yes. With bulk codes, Hype’s blocks show for all the codes, with the customer’s own code in them.

### Can I add bulk codes to an automatic discount?

No. Automatic campaigns don’t use codes. Use a code or link campaign instead.

### Where do I see all the codes on a Hype campaign?

Click **View codes in Shopify** on the campaign’s **Common settings**. The codes live on the discount in your Shopify admin.

**More Hype Discounts guides:** [Hype Discounts review](/blog/hype-discounts-review).
