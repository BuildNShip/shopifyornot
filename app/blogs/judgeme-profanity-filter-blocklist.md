---
title: "Judge.me Profanity Filter, PII Censoring and Blocklists"
description: "How the Judge.me profanity filter works, how to censor personal information in reviews, and how to use email, product and customer blocklists for requests."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Review Moderation", "Product Reviews", "Privacy", "Shopify Apps"]
keywords: ["judge.me profanity filter", "judge.me email blocklist", "censor personal information in reviews", "judge.me moderation tools"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-profanity-filter-blocklist.webp"
    alt: "Poster-style cover for Judge.me Profanity Filter, PII Censoring and Blocklists"
---

Most reviews need no moderation at all, but the few that do tend to cause trouble: a swear word on a product page, a phone number in a review body, or a review request sent to a wholesale buyer who should never get one. The Judge.me profanity filter, the personal information filter and the email blocklists handle those three jobs. This guide explains what each checks, which plan it needs, and where the settings live.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

This post describes what Judge.me says these tools do. It isn’t legal advice about what you must filter or who you may email.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. A customer recently pasted their email address into a review asking for a refund, and another used language she wouldn’t want next to her espresso machine. She also sells to a few cafés, and she doesn’t want her wholesale buyers or her own staff getting review requests.

## Judge.me moderation tools at a glance

| Tool | What it does | Plan |
|---|---|---|
| Profanity filter | Censors or hides new reviews with blocked words | Awesome |
| Personal information filter | Masks emails, phone numbers and card numbers | Free |
| Email blocklist for review requests | Stops requests, reminders and coupon emails to listed addresses | Free |
| Blocklists for other emails, products and tags | Stops reply, media reminder and confirmation emails; excludes products and tagged customers | Awesome |
| Opted-out customers | Skips customers who opted out of Shopify marketing emails | Free |

Auto-publish rules, including review sentiment, and the spam filter are covered in [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews).

## How the Judge.me profanity filter works

The [profanity filter article](https://judge.me/help/en/articles/8370171-censoring-offensive-review-content-with-profanity-filter) (Awesome) says Judge.me checks each new review when it’s submitted. It looks at the review title, the body and answers to custom form questions, and compares them with:

- the standard profanity blocklist,
- custom words or phrases you type in,
- custom words or phrases you upload.

### Turn on the profanity filter

1. In Judge.me, go to **Settings > Publishing and moderation**.
2. Scroll to **Review restriction**.
3. For **Profanity filter**, choose one option:
   - **Disabled**
   - **Replace banned words with asterisks (\*\*\*) and publish review**
   - **Replace banned words with asterisks (\*\*\*) and hide review**
   - **Hide reviews containing banned words**, which hides the review without changing it
4. Click **Save**.

### Build your blocklist

In the same **Review restriction** section:

1. Check **Use standard blocklist (Default)**.
2. Add your own terms in **Blocklist words or phrases**, one per line, or click **Upload custom blocklist** to upload a file.
3. Click **Save**. **Export list** downloads your current custom list.

Dana added a few competitor brand names alongside the standard list and chose the asterisks-and-publish option, so reviews still go live.

### What happens when you change the list

This part trips people up. The filter only checks reviews when they’re submitted:

- Adding a word doesn’t rescan existing reviews. To remove an older review that contains it, hide or unpublish it yourself in the **Reviews** dashboard.
- If a review was already flagged by the filter, a newly added word in it is also censored the next time the widget updates.
- Removing a word uncensors it in both future and previously censored reviews, again on the next widget update.

To find flagged reviews (Free), go to **Reviews**, click the **Search and filter** icon, click **Add filter +**, select **Type** and choose **With profanity**.

## Censor personal information in reviews

The [PII article](https://judge.me/help/en/articles/8370106-censoring-reviews-with-personal-identifiable-information-pii) (Free) says Judge.me uses Google Cloud DLP to scan review titles, bodies and custom form answers for common personal information, including email addresses, phone numbers (including US toll-free numbers) and credit card numbers. Detected text is replaced with **[\*\*\*\*]**.

1. Go to **Settings > Publishing and moderation**.
2. In **Personal information filter**, open **Reviews containing personal information** and choose:
   - **Publish review and replace personal information with asterisks (\*\*\*)**, or
   - **Hide review and move it to the spam tab in reviews dashboard**.
3. Click **Save**.

To review what was caught, go to **Reviews**, click the **Type** filter and select **With personal information**.

Dana picked the hide option. A review that carries an email address is usually a support request, and she’d rather answer it privately. For how Judge.me handles reviewer data more broadly, see [Judge.me GDPR, CCPA and Accessibility: What It Covers](/blog/judgeme-gdpr-compliance).

## The Judge.me email blocklist

The [email blocklists article](https://judge.me/help/en/articles/8380054-email-blocklists) covers three kinds of exclusion: email addresses, products and customers. Most live at **Settings > Request scheduling > Manage blocklists**.

### Block email addresses

1. Go to **Settings > Request scheduling > Manage blocklists**.
2. Under **Review requests blocklist**, fill in **Emails blocklist > Don’t send to these emails** (Free). This stops review requests, reminders and coupon emails.
3. Separate addresses with commas. Wildcards work: `*@domain.com` blocks a whole domain, and `no-reply@*` blocks addresses starting with `no-reply@`.
4. Click **Save**.

On Awesome, the **Post-review notifications blocklist** section adds the same fields for the **Reply notification email**, **Media reminder email** and **Review confirmation email**.

Dana blocked `*@ridgelineroasters.com` so test orders from staff never get a request.

### Exclude products (Awesome)

Once a product is excluded, requests already scheduled for it are skipped too. Three ways:

- **In-app (recommended):** **Settings > Product management**, click **...** next to the product and select **Turn off review requests**. The article says this also removes the product from review request events sent to Klaviyo and Omnisend, and no event is sent if every product in the order is excluded.
- **The `judgeme_excluded` product tag in Shopify.** This is a hard exclusion across automatic, manual, past order and segment requests, with no store review fallback. To still collect store reviews for those orders, the article suggests assigning a store-review-only template instead.
- **Your own tag**, added to **Tag blocklist** and then to the product in Shopify.

To undo a tag exclusion, remove the tag in Shopify and then select **Turn on review requests** in **Product management**.

### Exclude customers

- **Opted-out customers** (Free): in **Settings > Request scheduling**, under **Advanced**, uncheck **Send review requests to customers who have opted out of Shopify marketing emails**. The article notes this is especially relevant where marketing email rules are strict, and names the US, EU, Germany, Canada, Australia and New Zealand among them.
- **The `judgeme_excluded` customer tag** (Awesome) blocks requests, reminders, coupon, media reminder and confirmation emails. It’s checked when the email is about to send, so tagging a customer any time before then works. On an order, it blocks only that order.
- **A custom tag in Tag blocklist** (Awesome) blocks the same emails plus reply notifications, and also matches order tags.

If you remove `judgeme_excluded` from a customer, Judge.me looks again at orders fulfilled in the last 60 days that still have an unsent request, and may send them.

Dana tagged her café accounts `wholesale` and added that tag to **Tag blocklist**.

## Mistakes to avoid

- **Expecting a new blocked word to clean old reviews.** It doesn’t rescan; hide those reviews by hand.
- **Using the `judgeme_excluded` product tag when you still want store reviews.** It skips them too; use a store-review-only template instead.
- **Removing a customer’s exclusion tag casually.** Pending requests from the last 60 days may then send.
- **Removing a tag in Shopify and stopping there.** The article’s undo steps also have you select **Turn on review requests** in **Product management**.
- **Expecting a customer tag change to override everything.** Requests can still be blocked by an excluded product or a blocklisted email.

## FAQ

### Is the Judge.me profanity filter free?

No. The article marks it as Awesome ($15/month). Filtering the dashboard by **With profanity** is Free.

### Does the PII filter catch addresses or names?

The article lists email addresses, phone numbers and credit card numbers as examples of what it scans for, and doesn’t promise more.

### Can I block a whole email domain?

Yes. Use a wildcard such as `*@domain.com` in the emails blocklist.

### Does excluding a product stop Klaviyo review requests?

Per the article, in-app product exclusions remove that product from the review request events sent to Klaviyo and Omnisend. For Klaviyo setup, see [Judge.me Klaviyo Integration and Shopify Flow Guide](/blog/judgeme-klaviyo-shopify-flow).

**Related:** [Organize Judge.me Reviews: Product Groups, Moves, Dates](/blog/judgeme-organize-reviews) · [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews) · [Judge.me Review Request Email: Timing and Reminders](/blog/judgeme-review-request-emails)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
