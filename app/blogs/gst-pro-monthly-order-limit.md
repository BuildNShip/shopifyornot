---
title: "GST Pro Invoices Stopped? Check Your Monthly Order Limit"
description: "Invoice emails or printing stopped mid-month? See how the GST Pro order limit counts orders, what pauses past it, what keeps working and how to catch up."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Plans", "Troubleshooting", "Invoices"]
keywords: ["gst pro order limit", "gst pro plan limit", "invoice emails stopped shopify", "you've reached your order limit"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-monthly-order-limit.webp"
    alt: "Poster reading “Invoices stopped?” beside a checklist: Free – 50 a month; Startup – 300 a month; Business – 2,500 a month; resets – on the 1st"
---

If GST Pro stopped printing or emailing invoices partway through a busy month, your store has most likely passed its plan’s monthly order limit. The GST Pro order limit covers the first 50, 300 or 2,500 orders of each calendar month, depending on your plan, and invoices for orders beyond it pause until you upgrade or the next month starts.

Nothing is deleted, and you’re never charged extra for going over. Here’s how the count works, what still works when you hit it, and how to catch up on the orders that missed their invoice.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build. We’re a Shopify agency running stores for Indian brands, and we use it across them.

**Steps checked against GST Pro’s [Plans, order limits, billing and cancellation](https://docs.gstproindia.com/docs/plans-order-limits-billing-and-cancellation-649578cb-a420-4e4c-a540-8e90934e9c98) guide on December 22, 2026.**

## A festive week that ran past 300 orders

*Harish is a fictional composite, not a real client: we made him up to show what a seasonal spike does to a plan limit.*

Harish sells hand block-printed fabric from Jaipur. A normal month brings him about 220 orders, so the Startup plan’s 300 is plenty. In November, festive gifting pushed him to 410. Around the third week, customers started asking where their invoice emails were. The first orders of the month had theirs. The later ones didn’t.

Nothing was broken. He’d used up November’s 300 orders.

## The limit on each plan

| Plan | Orders covered each month |
| --- | --- |
| Free | First 50 |
| Startup | First 300 |
| Business | First 2,500 |
| Advanced | Unlimited |

Current prices are shown in the app under **Plans and Pricing** and on the App Store listing. Automatic invoice emails, bulk printing and GST reports need Startup or above in any case, so a Free store that never got emails isn’t hitting a limit. It’s on a plan without them.

## How GST Pro counts orders

- **Orders placed, not invoices printed.** An order inside the limit can be printed, downloaded and emailed as often as you like. Reprinting an old invoice doesn’t use anything up.
- **Calendar month, in Indian Standard Time.** The first orders placed from the 1st are covered, up to your limit.
- **Resets on the 1st** of every month.
- **Imported orders count too.** If you bring in orders from another platform and no standard plan fits, the docs say to contact support for a custom plan.

There’s no running count for the current month in the app. Instead, the print page shows **You’re close to your order limit** with the number of orders left, and then **You’ve reached your order limit** appears on **Home**, the print page, **Automation** and **Plans and Pricing**. **Plans and Pricing** also shows last month’s total. To track it yourself, filter Shopify’s **Orders** list by **Date** with a custom range from the 1st ([Shopify’s filtering guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/viewing-orders/filtering-orders)).

## What pauses and what keeps working

Once the month’s orders pass your limit, GST Pro pauses four things for the orders beyond it:

- printing
- PDF downloads
- invoice links
- automatic invoice emails

Everything else carries on. Orders inside the limit, and all orders from earlier months, still print, download and email. Your settings, templates and HSN codes stay as they are, and GST Pro’s [plans FAQ](https://docs.gstproindia.com/docs/plans-and-billing-faq-c9f7f282-7513-455d-8190-cdc9038000a3) confirms nothing is deleted.

For Harish, that meant November orders 1 to 300 worked normally and orders 301 to 410, all 110 of them, were paused.

## Symptom → cause

| What you see | Likely cause | What to do |
| --- | --- | --- |
| Invoice emails stopped mid-month; early-month orders got theirs | Past this month’s limit | Upgrade, or wait for the 1st |
| **You’ve reached your order limit** or **Print limit reached** | Past this month’s limit | Upgrade under **Plans and Pricing** |
| **You’re close to your order limit** | Near the limit | Decide now whether a spike is coming |
| Selecting several orders prints only the first | Free plan or expired paid plan; bulk printing needs Startup | Check **Plans and Pricing** |
| **Your subscription is expired** | Paid plan lapsed | Click **Renew** and pick a plan |
| No emails at all, even on the 1st | Not the limit | Work through [our email checklist](/blog/gst-pro-invoice-email-not-sent) |
| One order never emailed, others fine | No customer email, or Shopify marks it unverified | Send it manually to another address |

The printing rows come from GST Pro’s [printing problems guide](https://docs.gstproindia.com/docs/invoices-will-not-print-preview-or-download-9376a6ac-4d72-4724-bacd-7575ca2418d6); the email rows from its [email delivery guide](https://docs.gstproindia.com/docs/email-activity-and-delivery-problems-322c5120-50c2-4cf5-97b9-157e1ae9cfab).

## Fix it: upgrade, or wait for the 1st

You have two choices, and there’s no overage fee either way.

**Wait.** The count resets on the 1st, and the paused orders resume then. Fine if the month is almost over and customers aren’t asking.

**Upgrade.** The docs say the paused orders become available straight away.

1. In GST Pro, open **Plans and Pricing**.
2. On a paid plan, open the **Change Plan** tab.
3. Pick **Monthly** or **Yearly** with the switch at the top.
4. Click **Switch to** on the plan you want and approve the charge in Shopify.

On the Free plan, click **Start 7-day free trial** on a paid plan instead. The trial is given once per store. If yours is used, the button reads **Subscribe now** and the charge starts immediately. For trials, yearly billing and cancelling, see [Shopify app billing: trials, cancelling and refunds](/blog/shopify-app-billing-trials-refunds).

### The orders from the paused days

The docs don’t say whether automatic emails go out afterwards for orders placed while emails were paused. Automatic invoice emails are sent when a new order is created, so plan to send the missed ones yourself, and ask GST Pro support from the **Live Chat** card on **Home** if you’re unsure.

A catch-up checklist:

1. Note the first and last order numbers that were past the limit.
2. If you use **Send via GST Pro**, open **Automation → Email activity** and see which of those orders have no row. Emails sent through your own SMTP aren’t tracked there, so check your mail account’s sent folder instead.
3. For each missing one, go to **Orders**, click **⋮** on the row and choose **Quick send** under **Send Invoice** ([manual sending guide](https://docs.gstproindia.com/docs/send-an-invoice-to-a-customer-manually-9ddca3aa-e6ff-47cd-8a45-698105219ab6)).
4. Customers who use the **Download GST Invoice** button can get these invoices again too, since invoice links resume with the upgrade.

Harish upgraded to Business the evening he noticed, then worked through the 110 missed orders over two evenings. Next October, he’ll check the limit before the festive rush, not after.

## Moving back down after the spike

Plan eligibility looks at **last month’s** orders. A plan whose limit is below that number shows as **Not eligible**. After a 410-order November, Startup (300) would show **Not eligible** in December. Once a month closes at 300 orders or fewer, Startup can be chosen again.

The same rule keeps busy stores off Free: more than 50 orders last month and Free is marked **Not eligible**.

If you downgrade, the unused part of your billing period isn’t credited back, so the docs suggest changing close to your renewal date.

## FAQ

### Will GST Pro charge me for going over the limit?

No. GST Pro never charges extra for orders past your limit. Those orders simply pause until you upgrade or the month resets.

### Does the limit apply to bulk ZIP exports?

Yes. The [ZIP export guide](https://docs.gstproindia.com/docs/bulk-download-documents-as-a-zip-6567f8e2-560d-4625-afcf-4370a1e47926) says your plan’s monthly order limit still applies to the orders in an export.

### Does sending an invoice by hand use up the limit?

The docs say manual sending counts towards the limit in the same way as printing, which is by order. An order inside the limit can be sent as often as you need.

### Can I raise the limit on the Free plan?

No. Free covers the first 50 orders each month. For more, move to a paid plan.

**Related:** [GST Invoice Email Not Sent? Fix Automatic Invoices](/blog/gst-pro-invoice-email-not-sent) · [GST Pro Review: Our GST Invoice App for Shopify India](/blog/gst-pro-shopify-app-review) · [GST Pro Report Not Generating? Download Past Reports](/blog/gst-pro-report-not-generating) · [Shopify App Billing: Trials, Cancelling and Refunds](/blog/shopify-app-billing-trials-refunds)
