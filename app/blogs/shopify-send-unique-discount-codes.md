---
title: "Send Unique Discount Codes to Customers on Shopify"
description: "Cody makes unique Shopify discount codes but doesn’t send them. How to download the CSV, load it into an email or SMS tool, use printed cards and track use."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Cody", "Discount Codes", "Email Marketing", "Discounts"]
keywords: ["send unique discount codes shopify", "shopify unique discount codes email", "shopify email unique discount code", "cody download codes csv"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-send-unique-discount-codes.webp"
    alt: "Poster-style cover: “A code for every inbox” beside a CSV download of created codes, an email tool’s code pool, 200 printed cards, and a note that Cody doesn’t send codes"
---

Sending unique discount codes to customers on Shopify is a separate job from making them. Cody creates the codes and gives you a file; getting one code to each person is up to you and the tools you already use. This guide covers the download, what to look for in an email or SMS tool, what Shopify’s own email tool does and other ways to hand codes out.

We’re a Shopify agency, and we don’t build Cody. This guide is an independent walkthrough based on [Cody’s public documentation](https://cody.rldocs.com/).

**Steps checked against the Cody docs on December 11, 2026.** This is one of our [Cody guides](/blog/cody-bulk-discount-codes-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield ran a Ridgeline Roasters stall at a weekend market and collected 300 email addresses on a sign-up sheet. She wanted each person to get their own $5 off code for a first online order.

She had made 300 codes in Cody and expected a “send” button. There wasn’t one, and she wasn’t sure where the codes were supposed to go next.

## When to use it

- **Your codes are made** and you need to get them to people.
- **You’re choosing an email or SMS tool** for a unique-code campaign.
- **You haven’t made codes yet:** see [generate thousands of unique discount codes](/blog/shopify-bulk-unique-discount-codes).
- **You haven’t set usage limits yet:** read [make unique codes single-use](/blog/shopify-unique-code-usage-limits) first.

## What Cody does and doesn’t do

Cody adds codes to a Shopify discount. It doesn’t send codes to customers, show them on your store or link a code to a customer.

Cody’s [install guide](https://cody.rldocs.com/docs/60816bb4-c128-4bc3-9d4f-6c7b35a5439a) says it shows only in your Shopify admin and in Sidekick, and nothing changes on your store. Its [download guide](https://cody.rldocs.com/docs/5898aaf6-fe7a-4f81-abb1-9d4823821d08) describes the next step: download the codes as a CSV file to send to customers, partners or your email tool.

## Step 1: Download your codes

1. Open **Code batches** in Cody.
2. Wait until the batch shows **Complete** or **Partial**.
3. Click **Download** in the batch’s row. You can also open the batch and click **Download codes**.

The file is named after the discount, for example `Summer sale-codes.csv`.

| What’s in the file | Detail |
| --- | --- |
| First line | `code` |
| Every other line | One code |
| Which codes | Only the ones Shopify confirmed, the **Created** count |
| Rejected codes | Not included |

A few things the docs point out:

- **Download** is grayed out while a batch is running, and when a batch created no codes.
- You can download a batch as many times as you like.
- The samples under **Preview** aren’t real codes. Always use the download.

Download before you delete a batch in Cody. A deleted batch can’t be brought back, though its codes keep working in Shopify.

## Step 2: Load the codes into an email or SMS tool

To give each person a different code, you need an email or SMS tool that can hold a list, or pool, of unique codes and hand out one per recipient. Tools describe this in different ways, such as “unique coupon codes” or “code pools”. Check your tool’s own help pages for:

- **An upload for a list of codes.** Cody’s file has one code per line under a `code` header. Check that it matches the format your tool wants.
- **One code per recipient.** The tool should take a code from the pool for each person and not reuse it.
- **What happens when the pool runs out.** Make more codes than you have recipients, and know what the tool does when it’s empty.
- **A merge tag or block** that puts the recipient’s code in the message.

Some email tools may create their own codes in Shopify instead of taking a file. If yours does, you may not need Cody for that campaign. Cody is useful when your tool needs a file, or when you want the codes in a set format. Still choosing a tool? Compare free tiers in our [email marketing apps for Shopify](/blog/best-email-marketing-apps-shopify) guide.

## Does Shopify Email send a unique code to each person?

We checked Shopify’s Help Center. Shopify Email is now called Shopify Messaging. Its [email template guide](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/templates) has a **Discount** section you can add to an email, and says discounts must be created in the admin before you create the campaign. They can’t be created or edited from the Messaging editor.

We didn’t find anything on the Help Center saying Shopify Messaging can insert a different code for each recipient. As documented, its discount section shows a discount you already made, which in practice means one shared code for the whole send.

If you want to use Shopify Messaging anyway, a shared code with tight limits is the safer route. Our [discount code leaks guide](/blog/shopify-discount-code-leaks) covers segments, limits and end dates for that.

## Other ways to hand out codes

A unique code doesn’t have to go out by email.

- **Printed cards.** Put a code on each thank-you card, insert or flyer. Cody’s look-alike option, on by default, leaves out characters like 0 and O that are easy to misread on paper. See [generate unique codes](/blog/shopify-bulk-unique-discount-codes).
- **Partner and B2B lists.** Give a partner a file of codes to hand to their own customers. Make a separate discount per partner so you can see which partner’s codes get used. If partners earn a commission, an [affiliate app for Shopify](/blog/best-affiliate-apps-shopify) can track it.
- **Member perks.** Give each member a code tied to a discount limited to a customer segment, so a shared code fails for non-members.
- **Events and markets.** Hand out cards at a stall, as Dana did with her follow-up.

Keep a note of who got which code if you might need to look one up later. Cody doesn’t record that for you.

## Track which codes were used

Usage lives in Shopify, not Cody. Cody’s batch page has **View discount in Shopify**, which opens the discount and its codes.

- Shopify’s [managing discounts page](https://help.shopify.com/en/manual/discounts/managing-discounts) lists a **Times used** filter for the Discounts list.
- Shopify’s [discount codes page](https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes) points to the **Sales by discount** report for results.
- Shopify’s [DiscountRedeemCode reference](https://shopify.dev/docs/api/admin-graphql/latest/objects/DiscountRedeemCode) tracks a usage count for each code, updated asynchronously, so a fresh order can take a moment to show.

Cody can’t mark a code as used or change its use count.

## How Dana uses it now

Dana set the discount’s total limit to 1 so each code works once, then downloaded the CSV from Cody. She checked that her email tool could hold a pool of unique codes, uploaded the file and used its merge tag so each subscriber got their own code.

For the next market, she printed 200 cards from a second batch to hand out at the stall. After two weeks, she opened the discount in Shopify to see how many codes had been used.

For a welcome offer, see [first-order discounts](/blog/shopify-first-order-discount).

## FAQ

### Can Cody email codes to my customers?

No. Cody only adds codes to a Shopify discount. Download the CSV and load it into an email or SMS tool that can send one code per recipient.

### Can Shopify Email send each subscriber a different code?

We found nothing on Shopify’s Help Center saying it can. Its discount section uses a discount made in the admin, so plan on one shared code.

### What format is Cody’s download?

A CSV file. The first line is `code`, then one code per line. It has only the codes Shopify created, not rejected ones.

### Can I show unique codes on my store?

Not with Cody. It doesn’t change your store or display codes. You’d need another app or a custom solution.

### How do I see which codes have been used?

Open the discount in Shopify, using **View discount in Shopify** on the batch page. Usage is tracked there, not in Cody.

**Next:** [Shopify Discount Codes Not Created? Fix Cody Batches](/blog/shopify-discount-codes-not-created).
