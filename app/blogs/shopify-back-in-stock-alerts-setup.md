---
title: "Set Up Back-in-Stock Alerts on Shopify"
description: "Part 3 of our back in stock and pre-order series: add notify when back in stock to Shopify with email alerts, a form, button rules and thresholds."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "Restock Alerts", "Tutorial"]
keywords: ["how to add notify when back in stock on shopify", "shopify back in stock notification", "shopify restock notification", "Notify Me back in stock settings"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-back-in-stock-alerts-setup.webp"
    alt: "Poster-style cover: a product page form collecting a shopper's email for a restock alert"
---

If you’re wondering how to add “notify when back in stock” on Shopify, the short version is: an app adds a button to sold-out products, shoppers leave their contact details, and the app emails them when inventory returns. This part sets that up in Notify Me!, from the email channel and subscriber form to which products show the button and how much stock triggers an alert.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 3 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 2](/blog/notify-me-app-setup), Kira installed Notify Me! and switched on the app embed in her live theme.

Her next kiln batch includes the Moss Speckle glaze, and the last one sold out within days. Shoppers who missed the $34 speckled mug had no way to hear when it returned. She also didn’t want an alert going to everyone if a single returned mug went back into stock.

She decided to turn on email alerts first, keep the form simple, and set a minimum inventory threshold before the batch came out of the kiln.

## Why it matters

A shopper who gets an alert, clicks through and finds the product sold out again is worse off than one who never signed up. Thresholds, the right products and a clear form make the alert worth opening.

## When to use it

- **You want email restock alerts:** set them up here.
- **You want SMS, WhatsApp or push too:** see [part 4](/blog/shopify-back-in-stock-sms-whatsapp-push).
- **You want reminders, batches or manual sends:** see [part 5](/blog/shopify-restock-alert-delivery-reminders).
- **You want to restyle the email or add double opt-in:** see [part 6](/blog/shopify-back-in-stock-email-gdpr).

## How to set up back-in-stock alerts on Shopify

![Notify Me! back-in-stock settings with demand metrics and a “Notify me when available” button on a product page](/blog/notifyme/back-in-stock.webp)

*Image: Notify Me! App Store listing.*

1. In Notify Me!, go to **Dashboard** or **Back in stock** and confirm the status badge reads **Active**. If not, click **Activate**.
2. Go to **Back in stock › Settings**.
3. In the **Back-in-stock notifications** section, click **Edit** next to **First alert notification**.
4. Under **Activated notifications**, check **Email**.
5. Click **Save**.

The **Reminder** and **Thank You Message** have the same **Edit** screen. Shoppers get no confirmation email by default; the Thank-you message sends one, and the FAQ says it doesn’t count toward your notification limit.

### Test it end to end

1. Open an eligible sold-out product in an incognito tab, click **Notify me** and submit a test email.
2. In Notify Me!, check that the request appears under **Back in stock › Requests**.
3. In Shopify admin, set the product’s inventory to 1 or more.
4. Wait a few seconds, check the inbox, then confirm the alert under **Back in stock › Sent notifications**.

## Customize the subscriber form and confirmation message

Go to **Back in stock › Customize appearance**. Under **Widget**, you’ll find **Buttons**, **Subscriber Form** and **Confirmation Message**.

**Subscriber Form** lets you change the **Form Title** (default “Notify me via”) and **Button Text**, show or hide the **Name**, **Email**, **SMS**, **WhatsApp** and **Push notification** fields, tick **Make this field required**, and edit labels and error messages. For styling, choose **Smart Match with Theme** (recommended) or **Custom Style**. Hiding a field only affects new subscriptions.

If you’ve connected Klaviyo, Mailchimp, Shopify Contacts or Omnisend, the form can also show a marketing opt-in checkbox. Merchants should check their own consent obligations for any marketing list. This isn’t legal advice.

**Confirmation Message** sets the toast shoppers see after subscribing (default “We will notify you when the item is available.”), the **Already Subscribed Message**, and the toast colors.

**Plan note:** the App Store listing puts complete widget and email customization on Kickstart and above, so check which options your plan includes.

## Control where the Notify me button appears

**By page type:** in **Back in stock › Settings**, click **Edit** on the **Visibility** section to turn the button on or off for **Product pages**, **Collection pages** and the **Home page**. Two more options sit here:

- **Display the widget for all variants, if at least one variant is unavailable.**
- **Display the “Notify Me” widget on preorder product pages:** shows the Notify me button alongside the pre-order button. By default a product shows one or the other.

**Plan note:** the listing includes widgets on collection pages from Standard.

**By product:** in the Back-in-Stock section, find **Applies to**:

| Option | Use it for |
| --- | --- |
| **All back-in-stock products** (default) | Every sold-out product |
| **Include specific products** | Only high-demand items or a test group |
| **Exclude specific products** | Discontinued, limited-edition or never-restocked items |

Click **Edit** to pick products or individual variants, then **Select** and save. You’ll see a count like “4 variants are included.”

## Add a quantity selector to restock requests

Under **Customization › Subscriber form**, the **Quantity** section adds a **−/+** selector so shoppers can say how many units they want. Click the eye icon to show it, set a **Quantity field label** and a **Maximum limit**, then save.

The app then only alerts a shopper if their requested quantity is in stock. Ask for 5 when you restock 2, and you’re skipped but stay in the queue. The help center recommends a maximum limit so one large request doesn’t sit at the top indefinitely.

## Set a minimum inventory threshold

By default, alerts go out when even one unit returns. To raise the bar store-wide:

1. Go to **Back in stock › Settings**.
2. Click **Edit** on **First alert notification**.
3. Click **Set a minimum inventory threshold for notification alerts** and enter a number above 0.

For one product, add a case-sensitive Shopify tag such as `Restock-min-inventory-20`. It applies to every variant, and each variant must meet it on its own.

## Good to know: Notify me button not showing

The troubleshooting guide checks these in order:

- **Product pages:** Back in Stock enabled, the app embed on, the product and all its variants at 0 or less, and “Continue selling when out of stock” off.
- **Collection and home pages:** that page type enabled under **Visibility**, and every variant of each product sold out.
- **Applies to:** the right option saved, inventory tracking on, and the product not excluded.
- **Duplicate buttons:** use the **PRODUCT CARD SELECTOR** field, or hide your theme’s own Sold Out button.
- **Restocked but still sold out:** new variant IDs, for example after recreating variants, can break the link.

## What it can’t do

- **No repeat alerts.** After a product’s first restock alert, its requests are marked **Notified**, and the FAQ says no further alerts go out for later restocks.
- **Only Online Store inventory counts.**

## How Kira uses it now

Kira turned on email for the first alert, kept the form to email only with **Smart Match with Theme**, and set a store-wide threshold of 3 so one returned mug won’t trigger a wave of emails. She excluded a retired glaze under **Applies to**. Then the Moss Speckle waitlist grew, and some shoppers asked for a text instead, which is part 4.

## FAQ

### How do I add a back in stock button to Shopify?

Install an app like Notify Me!, turn on its app embed and activate Back in Stock. The button shows on products with tracking on, quantity at 0 or less and “Continue selling” off.

### Do customers get a confirmation after subscribing?

They see an on-page toast. An email, SMS or push confirmation only goes out if you turn on the Thank-you message.

### Can I show the button on only some products?

Yes. Use **Applies to** to include or exclude products or variants.

### Can I stop alerts for a single returned item?

Yes. Set a minimum inventory threshold, or tag a product `Restock-min-inventory-X`.

**Next:** [Back-in-Stock Alerts by SMS, WhatsApp and Push](/blog/shopify-back-in-stock-sms-whatsapp-push).
