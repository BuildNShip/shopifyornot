---
title: "Judge.me Dashboards: Reviews, Requests and Products"
description: "A tour of each Judge.me dashboard: Reviews filters, the Review requests statuses, Product Management, team access, branding, app permissions and dev store plans."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Review Requests", "Product Reviews", "Shopify Apps", "Tutorial"]
keywords: ["judge.me dashboard", "judge.me review requests dashboard", "judge.me product management", "judge.me user permissions"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-admin-dashboards.webp"
    alt: "Poster-style cover for Judge.me Dashboards: Reviews, Requests and Products"
---

Most of your time in Judge.me is spent on three screens: the Reviews list, the Review requests log and the Product Management table. Knowing each Judge.me dashboard well turns “why didn’t this customer get an email?” into a two-click answer. This guide walks through all three, then covers the admin leftovers: team access, branding, app permissions, the store password request, development stores and the early user program.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. A regular emailed to say she never got a review request for her last bag of beans. Dana also wants her part-time helper to moderate reviews without handing over the store owner login, and she’d like the review stars to match her brand’s copper color.

## The Judge.me dashboard for reviews

The [Reviews dashboard](https://judge.me/help/en/articles/11313652-reviews-dashboard) (Free) is the main list under **Reviews**. The filter bar above it does most of the work:

- **Status:** **To Curate**, **Published**, **Hidden**, or a Google Shopping status such as **Eligible for submission** or **Needs attention**. You can’t combine a publish status with a Google Shopping one.
- **Source:** email requests, the Judge.me review site, in-store widgets, customer accounts, marketplaces, QR codes and links, imports, and integrations such as Klaviyo, SMS and Shop App.
- **Rating**, **Type**, **Language**, **Sentiment**, **Topics**, date and **Tags**.

**Type** is the most useful. It includes **With personal information**, **With profanity**, **From out-of-store products**, **With store-experience keywords** and **Pinned on Review Widget**. There’s no filter for “has written text”.

Archived reviews live separately under **Reviews > Archive**. The article’s tip: an unpublished review can be To Curate, Hidden or Archived, so check all three when one goes missing.

From any review’s 3-dot menu you can choose **View review details** for its ID, or **View order in Shopify** when it’s tied to an order. You can also hide a photo or video with the eye-with-a-strike icon, or download it. For publishing rules, tags and pinning, see [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews).

## Using the Judge.me review requests dashboard

The [Review requests dashboard](https://judge.me/help/en/articles/8384973-review-requests-dashboard) sits at **Reviews > Review requests**. A request appears only once its order, or the first package of it, is fulfilled.

### Read the analytics card

![Judge.me review request analytics card with Orders, Pending, Sent, Not sent and Reviews collected tiles](/blog/judgeme/judgeme-admin-dashboards-1.webp)

*Image: Judge.me help center.*

The card at the top counts requests by fulfillment date, for **Last 90 days** by default. **Pending**, **Sent** and **Not sent** always add up to the total. **Reviews collected** is counted on top of that, because a request can be both sent and reviewed. A dash instead of a number means Judge.me couldn’t calculate a reliable count. Changing the card’s date range doesn’t filter the table below.

### Find one customer’s request

1. Go to **Reviews > Review requests**.
2. Choose **Product view** (one row per product) or **Order view** (one row per order). Sorting by column works only in Product view.
3. Type the order number, customer name, product or email in the search box.
4. Or click a status tab: **All**, **Waiting**, **Scheduled**, **Skipped**, **Failed**, **Bounced** or **Sent**.
5. On a sent request, open the 3-dot menu and select **See email history** to see **Sent**, **Delivered**, **Email Opened**, **Link Clicked** and **Review Written** events.

### Statuses worth knowing

The article lists 20 statuses. These are the ones that usually explain a “missing” email:

| Status | What it means | What you can do |
| --- | --- | --- |
| Already reviewed | Customer reviewed this product on an earlier order | Use **Ask customer to update review** |
| Email does not accept marketing | Opt-out sending is off and they didn’t subscribe | **Send anyway** |
| Email failed to deliver | Often Gmail plus unverified DKIM and Return-Path | Verify both, then **Send anyway** |
| Request sent for another order recently | A request went to them in the last 7 days | **Send anyway** |
| Undeliverable email | Misspelled domain, such as gmai.com | Get the right address and schedule manually |
| Unsubscribed email | They clicked **Unsubscribe** before | Can’t be resent |
| Waiting for delivery | Delivered trigger, no delivery confirmation yet | **Send request** to force it |
| No email found | No email or phone on the order | Add a manual request |

### Send, skip or cancel

- **Send request** sends an unsent request; **Send again** and **Send anyway** live in the 3-dot menu. A forced send skips that request’s reminders.
- **Always skip this customer** adds them to the Emails blocklist (Free). **Always skip this product** is marked Awesome.
- **More actions > Cancel unsent requests** skips unsent requests for orders fulfilled within the number of days you enter.

If an old search sticks in the URL, open the dashboard from the plain **Reviews > Review requests** link to clear it.

## Judge.me product management

[Product Management](https://judge.me/help/en/articles/13333686-product-management-dashboard) is at **Settings > Product management**: a searchable table of every Shopify product. Changes save automatically; there’s no Save button.

From each row you can:

- **Import** reviews for that product from AliExpress, Amazon or a spreadsheet (the download-arrow button).
- **Share** to get a review link or a PNG QR code, pointing to a Judge.me-hosted form or your in-store form.
- Use the 3-dot menu for **View in store**, **View in Shopify**, **Turn off review requests**, **Turn off coupon eligibility** and **Add/Remove product group**.

![Judge.me Product Management table with the Product review collection link modal and QR code](/blog/judgeme/judgeme-admin-dashboards-2.webp)

*Image: Judge.me help center.*

Turning off requests for a product also stops Klaviyo review requests for it. Bulk **Coupon settings** is marked Awesome, and the article lists per-product request control and product grouping among Awesome features. Click a row for the product’s detail page: Shopify attributes, its assigned email template, a statistics chart (total reviews, reviews with media, average rating) and a moderation list just for that product.

## Judge.me user permissions and access

Judge.me has no separate user accounts, per the [access article](https://judge.me/help/en/articles/11631635-judge-me-access-and-user-permissions). Anyone with Shopify access and the right app permission can open it from **Apps > Judge.me Reviews**. To give a team member access:

1. In Shopify, go to **Settings > Users > Roles**.
2. Edit a role or click **Add role**.
3. Under **App permissions**, select **Judge.me Reviews**.
4. Click **Save**.

Dana created a role for her helper with Judge.me selected.

## Branding, app permissions and other admin settings

**Branding.** [Settings > Branding](https://judge.me/help/en/articles/11079445-managing-your-branding) sets one **Primary color** (Free) for stars, buttons and filters across widgets and emails. The Star Rating Badge has its own color. Awesome adds 17 rating icons (hearts, cups, paws and more) and lets you uncheck **Show Powered by Judge.me in emails** and **Show ‘Verified Checkmark’ in widgets**. The checkmark appears only once you have at least 10 published verified reviews and a transparency score of 80% or more.

**App permissions.** The [App permissions article](https://judge.me/help/en/articles/8415479-app-permissions) lists every Shopify scope and why it’s needed. For example, `read_all_orders` imports order history and `write_themes` installs widget snippets. `read_returns` suppresses requests for returned orders.

**Store password.** If your theme is password-protected when you ask for widget installation help, Judge.me [asks you to share the password](https://judge.me/help/en/articles/8395025-store-security-why-judge-me-requires-a-password) from **Online Store > Preferences**, or turn protection off.

**Development stores.** Stores on Shopify’s `affiliate` or `partner_test` plans [get Awesome free](https://judge.me/help/en/articles/8394981-awesome-plan-on-eligible-shopify-development-plans). A development store on a paid tier doesn’t qualify. Check **Settings > Plan** for the eligibility notice. If the store moves to a paid Shopify plan, you have 48 hours to activate the $15/month charge or drop to Free.

**Early user program.** Check **Join Judge.me Early User Program** under **Settings > Advanced** (Free) to try [features in early access](https://judge.me/help/en/articles/8389897-judge-me-early-user-program). Right now that includes a Shopify Flow trigger and per-review Google Shopping verdicts.

**Terms.** The [glossary](https://judge.me/help/en/articles/11594899-judge-me-glossary) maps old names to new ones: the Happy Customers Widget was the All Reviews page, and the Star Rating Badge was the Preview Badge.

## Mistakes to avoid

- **Checking only To Curate for a missing review.** Hidden and Archived are separate places.
- **Expecting reminders after a manual send.** **Send request**, **Send again** and **Send anyway** all break the reminder cycle.
- **Using Send anyway on “no email found”.** It fails the same way; add a manual request instead.
- **Filtering the requests table and reading the card.** The analytics card ignores table filters.
- **Assuming every “Development store” gets Awesome free.** Only `affiliate` and `partner_test` plans do.

## FAQ

### Is the Judge.me dashboard free?

Yes. The Reviews and Review requests dashboards are marked Free. Some actions, such as **Always skip this product** and bulk coupon settings, are marked Awesome.

### Why is a review request missing from the dashboard?

The docs give two reasons: the order isn’t fulfilled yet, or you’re reading by order number while the list sorts by fulfilled date.

### Can I give a staff member Judge.me access only?

You grant it through a Shopify role with **Judge.me Reviews** selected under **App permissions**. Judge.me has no separate user accounts.

### Can I remove the Judge.me logo from emails?

On Awesome, uncheck **Show Powered by Judge.me in emails** in **Settings > Branding**. It also removes the “Collected by Judge.me” logo from review form pages.

**Related:** [Judge.me Analytics: Benchmarks and Review Collection Rate](/blog/judgeme-analytics) · [Organize Judge.me Reviews: Product Groups, Moves, Dates](/blog/judgeme-organize-reviews) · [Judge.me Review Request Email: Timing and Reminders](/blog/judgeme-review-request-emails)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
