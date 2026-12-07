---
title: "Restock Alert Timing, Reminders and Resends"
description: "Part 5 of our back in stock and pre-order series: control when Shopify restock alerts go out, batch them, add reminders, resend, and fix location issues."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "Restock Alerts", "Tutorial"]
keywords: ["shopify restock notification", "back in stock reminder email", "shopify back in stock notification delay", "batch restock alerts", "Notify Me delivery policy"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-restock-alert-delivery-reminders.webp"
    alt: "Poster-style cover: a restock alert timeline with a first send, reminder and resend"
---

A Shopify restock notification works best when it reaches the right people at a pace your stock can handle. This part covers the timing side of Notify Me!: delivery policies for first alerts and reminders, manual sends and resends, and the location rules that decide whether an alert goes out at all.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 5 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 4](/blog/shopify-back-in-stock-sms-whatsapp-push), Kira moved to Kickstart and added SMS alerts alongside email.

Her next kiln batch held 24 mugs in her most-requested glaze, and far more people than that were waiting. Sending every alert at once would mean most subscribers clicked through to a sold-out page. Then, after one Saturday market, she added returned stock to the wrong location in Shopify, and no alerts went out at all.

She decided to batch her first alerts, add a short reminder, and tidy up which locations Notify Me watches.

## Why it matters

An alert that arrives after the last unit sells is a let-down. Batching matches alerts to the units you have, reminders catch people who missed the first message, and location settings stop alerts firing for stock shoppers can’t buy online.

## When to use it

- **You restock small batches of popular items:** use the advanced delivery policy, covered here.
- **People open alerts but don’t buy:** add a reminder, covered here.
- **You haven’t set up alerts yet:** start with [part 3](/blog/shopify-back-in-stock-alerts-setup).
- **You want to change how the emails look:** see [part 6](/blog/shopify-back-in-stock-email-gdpr).
- **You want to see who is waiting for what:** see [part 7](/blog/shopify-back-in-stock-demand-reports).

**Plan note:** Kira is on Kickstart, which includes 500 alerts a month across email, SMS, push and WhatsApp, according to the App Store listing (December 2026). Notify Me’s pricing article says reminders and thank-you messages count toward that limit too.

## How to change when restock alerts are sent

Go to **Back in Stock › Settings**. Under **Back-in-stock notifications**, click **Edit** for **First alert notification**.

1. In **Activated notifications**, tick the channels to use: **Email**, **SMS** or **Push**.
2. Under the delivery policy, choose **Automatic** or **Advanced**. Automatic is the default and notifies every subscriber as soon as the product is restocked.
3. With **Advanced**, set three things:
   - **Notification order:** newest subscribers first or oldest first.
   - **Notification batch size:** based on a multiplier of your inventory.
   - **Batch interval:** the time between batches.
4. Save.

The docs’ example: with a multiplier of 5 and 10 units in stock, the first batch notifies 50 customers; if stock drops to 4, the next notifies 40. If the item sells out mid-way, the remaining alerts pause and those customers get priority next time.

## Advanced notification settings

By default, Notify Me sends an alert when **Track quantity** is on, **Continue selling when out of stock** is off, and inventory goes from 0 to a positive number. The **Advanced configuration** section on the same edit page adds two toggles:

| Setting | What it does |
| --- | --- |
| **Send notifications when “Continue selling when out of stock” is on** | Alerts subscribers even though the product could already be bought |
| **Send notifications when “Track quantity” is off** | Alerts subscribers for products Shopify treats as always available |

With either toggle on, Notify Me skips the requested-quantity check for those variants, so subscribers are notified even at zero or negative stock. Minimum stock thresholds are covered in [part 3](/blog/shopify-back-in-stock-alerts-setup).

## How to set up a back-in-stock reminder email

A reminder is a follow-up sent after the first alert. Turn reminders on in **Back-in-stock › Customize appearance › Notifications**, then set the rules in **Back in Stock › Settings**. Under **Back-in-stock notifications**, click **Edit** for the **Reminder notification**.

1. Toggle on the channels for reminders (email, push, SMS and so on).
2. Choose how many days after the first alert to send it, from **1 day** to **5 days**.
3. Choose who gets it:
   - users who received the first alert but didn’t buy, or
   - users who clicked the first alert but didn’t buy.
4. Click **Customize appearance** to edit the reminder wording, then **Save**.

## How to send or resend alerts by hand

**Manual send.** Open **Requests** or **Demanding Products** in **Quick reports**, tick the rows you want, and click **Send Manually**. In the **Select the channels** window, pick at least one enabled channel and click **Send manual notification**. The same picker appears in a single request’s **Last Notification** card.

**Resend.** Under **Quick reports**, click **View report** on **Sent notifications**, tick the alerts to send again, and click **Resend**. Only first back-in-stock alerts can be resent, not GDPR or thank-you messages. The docs advise leaving time before resending and using it sparingly.

## Locations: why a restock might not trigger alerts

Notify Me only treats a product as back in stock when inventory is at a location that can fulfill online orders. Stock added only to an offline or non-fulfillable location, such as a retail store not set up for online fulfillment, won’t trigger alerts.

To fix it, open the product’s **Inventory** in Shopify, click **Edit locations**, swap the offline location for an online one and save, or move stock with **Products › Transfers**. Notify Me then sends the alerts.

**Choosing tracked locations.** In Notify Me, go to **Settings › Locations**. Pick **Track all online fulfillment locations** or **Choose specific locations to track**. Untracked locations never trigger alerts.

**Market mapping.** If different warehouses serve different Shopify Markets, turn on location-based inventory rules on the same page and assign tracked locations to each market. Customers are then only alerted when stock reaches a location serving their market. Unmapped markets fall back to any tracked location.

## Good to know

- **Replaced a variant?** Alerts are tied to variant IDs. **Transfer requests** in **Demanding products** moves a waiting list to a new variant, but the docs say it’s only on the Rocket plan, one of the larger plans inside the app.
- **Market and location changes sync automatically,** but review your mappings afterwards.
- **A customer didn’t get an alert?** The docs list these causes: the restock went to a location not mapped to their market, their market isn’t mapped, the location isn’t tracked, or inventory tracking is off for the variant.

## How Kira uses it now

Kira set **Advanced** delivery with the oldest subscribers first, a multiplier of 2 and an hour between batches. Reminders go two days later to people who clicked but didn’t buy. Under **Settings › Locations**, she tracks only her studio, which fulfills online orders, so market stock never fires alerts by accident. Next, she wanted those emails to look like her own brand.

## FAQ

### Can I delay back-in-stock alerts on Shopify?

The help center describes pacing rather than a fixed delay: the **Advanced** delivery policy sends alerts in batches with an interval you choose, sized to the stock you have.

### When does Notify Me send a reminder?

You choose 1 to 5 days after the first alert, for customers who received or clicked it but didn’t buy.

### Do reminders count toward my plan limit?

Yes. Notify Me’s pricing article lists first alerts, reminders and thank-you messages as counting toward the monthly notification limit.

### Why didn’t my restock send any alerts?

A common cause is adding stock to an offline or untracked location. Move the stock to an online fulfillment location that Notify Me tracks.

### Can I resend a reminder or thank-you message?

No. Resend only works for first back-in-stock alerts.

**Next:** [Customize Back-in-Stock Emails and GDPR Consent](/blog/shopify-back-in-stock-email-gdpr).
