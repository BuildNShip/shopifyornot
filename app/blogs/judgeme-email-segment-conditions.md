---
title: "Judge.me Email Segment Conditions and Performance Reports"
description: "Every condition for Judge.me email segments and flows, how condition groups mix ALL and ANY, plus attribution settings and bounced-recipient reports, explained."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Email Marketing", "Segmentation", "Analytics", "Shopify Apps"]
keywords: ["judge.me email segments", "judge.me email conditions", "judge.me email attribution", "judge.me email analytics"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-email-segment-conditions.webp"
    alt: "Poster-style cover for Judge.me Email Segment Conditions and Performance Reports"
---

A segment is only as good as the conditions behind it. Judge.me email segments, campaign audiences and flow filters all share one set of conditions, from “Placed order” to “Times entered this flow”, and each has its own quirks. This guide lists every condition by group, shows how to mix ALL and ANY, then covers the reports that tell you whether those segments earned anything.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

For presets, creating your first segment and sending a campaign, see [Judge.me Email Templates, Segments and Signup Popup](/blog/judgeme-email-campaigns). This post picks up from there.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She wants a segment of repeat buyers of her espresso blend who either haven’t opened anything lately or carry the “lapsed” tag she adds in Shopify, and she wants to know whether the email that went to them actually sold coffee. She also had a campaign with a lot of bounces and wants the list of addresses behind it.

## Where Judge.me email segments and conditions are used

The [conditions article](https://judge.me/help/en/articles/17758176-judge-me-email-conditions-for-segments-and-flows) (Free) says the same conditions appear in five places:

- **Segments:** saved groups that update on their own.
- **Campaigns:** the **Conditions** section of the **Audience** step narrows your chosen segments.
- **Flow entry filters:** checked once, when someone would enter.
- **Flow exit conditions** and **email exit conditions:** checked right before each email sends.
- **Trigger conditions** and **conditional splits:** for the **Customer matches conditions** trigger (checked about every hour) and for branching paths, with an **Everyone else** path for people who match none.

Limits: up to 25 conditions in total, up to 10 condition groups, and up to 10 filters per condition. One condition or filter can pick up to 100 campaigns, flow emails, products or segments, 50 collections or 25 flows.

The article also lists what doesn’t exist yet: conditions for viewed or added-to-cart products in segments, birthdays, product type or product tags, and a segment inside a segment.

## Judge.me email conditions, grouped

| Group | Conditions | Where they work | Worth knowing |
| --- | --- | --- | --- |
| Email activity | **Received email**, **Opened email**, **Clicked email** | Segments, campaigns, flows | **Zero times** also matches people never sent the email; add **Received email** for the same email to fix that |
| Email activity | **Received marketing email**, **Email bounced**, **Marked email as spam**, **Unsubscribed from email** | Segments, flows | **Unsubscribed from email** ignores opt-outs made in Shopify or another app |
| Orders | **Placed order**, **Canceled order**, **Refunded order** | Segments, campaigns, flows | Counts synced orders up to 24 months back, or 60 days if the app can’t read them all |
| Orders | **Order count**, **Lifetime spend** | Segments, campaigns, flows (**Lifetime spend** not in the cart, checkout or browse abandoned flows) | **Order count** leaves out canceled and fully refunded orders |
| Profile | **Language**, **Location**, **Customer tags**, **Signup date**, **SMS consent** | Segments, campaigns, flows | **Location** uses the account address, not the delivery address |
| Profile | **Signup source** | Segments, campaigns | Values: **Popup**, **Checkout**, **Imported**, **API**, **Manual**, **Back in stock** |
| Profile | **Email consent** | Flows only | Segments already include only subscribed customers |
| Membership | **In segment** | Campaigns, flows | Shopify segments can take up to 30 minutes to update |
| Flow-specific | **This order**, **Last order**, **This checkout**, **This cart**, **This visit**, **Shipment**, **Tag that changed** | The flows whose event started them | For example, **Last order** is Winback only, **This visit** is Browse abandoned only |
| Flow history | **Times entered this flow**, **Has entered flow** | Entry filters in most flows | Not in Abandoned cart, Browse abandoned or Back in stock |

The email activity conditions take **How often** (from **at least** to **zero times**, 1 to 10,000) and **When** (**over all time**, **in the last** N minutes, hours or days, or **between** N and M **ago**, up to 3,650 days). Segments also get **before**, **after** and **between dates**, and flow exits and splits get **since starting this flow**.

Several profile conditions are marked “(registered shoppers only)” in the Back in stock flow, where a guest never matches, whatever you set.

## How filters narrow a condition

Email and order conditions take filters, added with **Add filter**, and you choose whether filters match **ALL** or **ANY**. The article stresses that each filter checks each email or order on its own.

- Email filters: **Campaign** or **Flow email** (the Campaign list shows your 200 newest), **Subject**, **Email type**, plus **Automatic opens** on **Opened email** and **Link** on **Clicked email**.
- Order filters: **Product** or **Collection** (**includes all of** means one order contains every item), **Order value**, **Discount code**, **Sales channel**, and **Came from email** on **Placed order**.

## Build a segment with a condition group

Condition groups let you mix ALL and ANY. Dana’s segment works like this:

1. Go to **Subscribers > Segments** and click **Create segment**.
2. Leave **Customers must match** set to **ALL**.
3. Add **Placed order**, **at least** 2 times, and click **Add filter** to set **Product** to **includes any of** her espresso blend.
4. Click **Add condition group**, set **Match** to **ANY**, and click **Add condition** inside it twice: **Opened email** **zero times** **in the last** 60 days, and **Customer tags** **is in** lapsed.
5. Click **Save**.

A group can’t hold another group.

![Judge.me Email conditions editor with a Placed order condition and an ANY condition group for language and location](/blog/judgeme/judgeme-email-segment-conditions-1.webp)

*Image: Judge.me help center.*

## Judge.me email attribution and the performance dashboard

The **Email performance** dashboard is the app’s home page, per the [dashboard article](https://judge.me/help/en/articles/16005636-judge-me-email-email-performance-dashboard-and-attribution) (Free). It shows **Total revenue**, **Attributed revenue**, **Attributed orders** and **Avg order value**, then **Emails sent**, **Open rate**, **Click rate** and **Conversion rate**, an **Audience** section, and the **Attribution breakdown**: **Revenue per recipient**, **From flows** and **From campaigns**.

![Judge.me Email Attribution breakdown card showing Revenue per recipient, From flows and From campaigns](/blog/judgeme/judgeme-email-segment-conditions-2.webp)

*Image: Judge.me help center.*

How credit works, per the article:

- An order is credited when the customer clicks or opens an email and orders within the window: 5 days after a click or open by default.
- The last email clicked or opened gets the credit. A click beats an open at the same moment.
- Only paid orders count, and refunds are subtracted.
- An open within 1 minute of delivery is treated as an Apple Mail automatic open and ignored.
- Credit is recalculated regularly and can change; erasure requests remove it.
- **Total revenue** counts every store order and ignores your attribution settings.

To change the rules:

1. Go to **Settings > Attribution**.
2. Set **After a click** (1 to 30 days). Optionally turn off **Count opens**, or set **After an open** and turn on **Exclude Apple privacy opens**.
3. Optionally turn off **Count physical store sales** or **Count draft orders**.
4. Click **Save**, then **Save and recount**.

Saving recounts the last 90 days and can’t be undone. You can change settings up to 10 times a day, and they apply store-wide. The **Purchased from email (last 90 days)** preset follows them too.

The dashboard warns when your hard bounce rate over the last 14 days passes 2.0%, and hard-bounced addresses are unsubscribed automatically.

## Viewing bounced and delayed recipients on a campaign

The [bounced recipients article](https://judge.me/help/en/articles/17279124-judge-me-email-viewing-bounced-and-delayed-recipients-on-a-campaign) (Free) covers campaign reports only, not flow emails:

1. Go to **Campaigns** and open a sent campaign.
2. Under **Analytics**, find the **Hard bounce rate** and **Delivery delays** tiles.
3. Click a number to see the addresses, 50 at a time, with a reason for each.
4. To export bounces, click **Export CSV** in the **Hard bounce rate** list.

The CSV goes to your store’s contact email with **What happened**, **Orders**, **Amount spent**, **Tags** and **Shopify customer ID**. Delays show **Will retry** or, eventually, **Sending stopped**; the delays list has no export.

## Mistakes to avoid

- **Using “zero times” alone.** It also catches people who never got the email.
- **Expecting a segment inside a segment.** **In segment** works in campaigns and flows only.
- **Reading Location as a shipping country.** It’s the account address.
- **Changing attribution casually.** Each save recounts 90 days and can’t be undone.
- **Deleting a segment that flows use.** Conditions then point at a deleted segment nobody is in.

## FAQ

### Are Judge.me email segments and conditions free?

Yes. The conditions, dashboard and bounced-recipient articles are all marked “Available on the Free plan”.

### Can I segment by birthday or product type?

Not yet. The conditions article lists both as missing; pick products or collections instead.

### Why doesn’t a repeat customer match “Order count”?

Check that their orders fall after the date your synced orders start, and weren’t canceled or fully refunded.

### Can each campaign use its own attribution window?

No. The settings apply to the whole store.

**Related:** [Import Contacts to Judge.me Email From Mailchimp and More](/blog/judgeme-email-import-contacts) · [Judge.me Email Flows: Welcome, Cart and Winback Setup](/blog/judgeme-email-flows) · [Judge.me Email Templates, Segments and Signup Popup](/blog/judgeme-email-campaigns)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
