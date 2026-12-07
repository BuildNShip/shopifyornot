---
title: "Use Waitlist Demand Data to Plan Shopify Restocks"
description: "Part 7 of our back in stock and pre-order series: read Notify Me’s out of stock reports, request states and product views to decide what to restock first."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "Reports", "Tutorial"]
keywords: ["shopify out of stock report", "shopify waitlist report", "restock planning shopify", "Notify Me quick reports"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-back-in-stock-demand-reports.webp"
    alt: "Poster-style cover: a waitlist demand table ranking sold-out products by requests"
---

A Shopify out of stock report tells you what’s missing; a waitlist report tells you what people actually want back. This part walks through Notify Me!’s back-in-stock reports, from the dashboard sections to the requests and products tables, so you can plan restocks around real requests.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 7 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 6](/blog/shopify-back-in-stock-email-gdpr), Kira restyled her restock emails and added a privacy policy checkbox to the sign-up form.

Each kiln batch holds a fixed number of pieces, so every slot she gives one glaze is a slot another glaze doesn’t get. Until now she had picked glazes from memory and from what customers mentioned at the Saturday market.

She decided to check her waitlist data before loading the next batch, and to clear out requests for a glaze she had retired.

## Why it matters

Back-in-stock requests are demand you can count: which items people want, how long they’ve waited, and whether past alerts led to orders. That’s useful when stock or production capacity is limited.

## When to use it

- **You’re deciding what to restock or make next:** use the products table, covered here.
- **You want to know if alerts lead to sales:** check request states and total revenue, covered here.
- **You want to act on demand straight away:** send alerts by hand, as in [part 5](/blog/shopify-restock-alert-delivery-reminders).
- **You’d rather take orders before restocking:** see [part 8](/blog/shopify-preorder-setup).
- **You want this data in Klaviyo or Shopify Flow:** see [part 14](/blog/shopify-back-in-stock-klaviyo-flow).

**Plan note:** The reports below are described in the help center without plan restrictions. Kira is on Kickstart, which includes 500 alerts a month according to the App Store listing (December 2026).

## Where to find the waitlist reports

Open **Back in Stock** in Notify Me. The **Quick reports** section has four tiles, and each one opens a detailed report:

| Quick report | What it shows |
| --- | --- |
| **Products in Demand** (Demanding Products) | Products with requests, and the change from the previous period |
| **Requests** | Requests waiting for a restock, with historical trends |
| **Sent notifications** | Alerts sent, with delivery and engagement status |
| **Total revenue** | Revenue from orders placed after alerts were sent |

## How to read the products table

Click **Demanding Products** to open the products table. Each row shows the product, **Current Requests**, **Avg. request age**, **Historical Avg Order Rate**, **Historical Total Orders** and the inventory status (for example **Positive Inventory**, **Out-of-Stock** or **Discontinued**).

Views across the top sort the same data different ways:

- **High Demanded:** most current requests first. It also shows average request age, so you can see how long people have been waiting.
- **Trending:** products with the biggest recent rise in requests.
- **High Potential Revenue:** products combining high demand with higher prices.
- **Discontinued:** products no longer available, so you can set expectations.

The FAQ in the same article also mentions a **Restocked** tab. You can search the table by product name or status.

**Demanding Products Metrics**, top left on this page, shows three numbers for a time frame you choose:

1. **Average Order Rate:** the share of sent alerts that led to a purchase.
2. **Average Time to Restock:** how long requested products took to come back.
3. **Average Request Age:** how long active requests have been waiting.

The **age of requests** chart, top right, shows how requests created in the selected date range are spread across status categories.

![Notify Me assist panel with charts for age of requests, request freshness and request status](/blog/notifyme/notify-me-assist.webp)

*Image: Notify Me! App Store listing.*

The App Store listing shows a Notify Me assist panel with these charts and lists sales forecasting among the app’s features. The help center doesn’t have a separate article on Notify Me assist, so we won’t describe it further.

## How to read the requests table and request states

Click **Requests** in **Quick reports**. The **Total Requests** chart, top left, counts active requests for products still out of stock, created in the selected date range.

The table lists each request’s product, contact point, request time, last notification and status. Tabs filter by status:

| Tab | Meaning |
| --- | --- |
| **Waiting** | Waiting for a restock |
| **Waiting-GDPR** | Waiting for the customer’s consent |
| **Pending Upgrade** | Held because the plan’s notification limit was reached |
| **Notified** | Alert sent |
| **Ordered** | Customer ordered after an alert |

The **Request State** chart on the right shows the percentage in each status, including **Error** for alerts that failed. Notify Me grades the **Ordered** share as **Good** above 15%, **Moderate** from 5% to 15%, and **Poor** below 5%. If errors are high, the docs suggest checking for system issues or incorrect customer details.

## Sent notifications and total revenue

**Sent notifications** shows a chart of successful and failed sends by channel, plus a table with each alert’s product, contact point, type (**First Back-in-Stock**, **Reminder Notification**, **Thank-You Message**, **GDPR Compliance** or **Resend and Reminder**), date and status (**Sent**, **Delivered**, **Failed**, **Opened** or **Clicked**).

**Total revenue** opens an **Order Count Chart**, an **Order Price Chart** and a **Revenue Table** listing each order’s product, contact point, date, product price and total cart price.

## Exporting, deleting and importing requests

**Export subscribers to CSV.** Click **View report** under **Requests** in **Quick reports**. Notify Me emails you a download link. The file includes the product URL, email, phone, subscribe date, status, product and variant title, product status, product type, vendor and SKU.

**Export sent notifications.** Open the **Sent notifications** report and click **Export**. The CSV goes to your Notify Me contact email, with email and SMS status columns plus subscribe and send times.

**Delete requests.** In **Requests**, select rows in the table, open **More Actions** and choose **Delete**.

**Import from Shopify segments.** Pick or build a customer segment in Shopify, choose the import action, and enter the product variant URL to link them to. If that variant is out of stock, Notify Me picks the next available one. Imported customers go into the GDPR consent flow. The docs say stores on Shopify’s “Lite Plan” lack the permissions to import and see an upgrade message.

## Good to know

- **Reports update in real time,** according to the requests and products table articles.
- **Redacted requests still count** in reports and usage, as covered in [part 6](/blog/shopify-back-in-stock-email-gdpr).
- **Pending Upgrade** means requests are held at your plan limit, so it’s worth checking before a big restock.
- **Request state categories can’t be customized.**

## How Kira uses it now

Before each firing, Kira opens **Demanding Products** and sorts by **High Demanded**, then checks **High Potential Revenue** for her dinner sets. She deleted requests for the retired glaze after emailing those customers herself, and exports the subscriber CSV for Sam so he can plan packing. Next, she wanted to take orders for the glazes she knows are coming in the next batch.

## FAQ

### Does Notify Me show which out-of-stock products are most wanted?

Yes. The products table’s **High Demanded** view sorts by current requests and shows average request age.

### Can I see revenue from back-in-stock alerts?

Yes. **Total revenue** in **Quick reports** shows orders placed after alerts were sent, with a revenue table.

### How do I export my waitlist?

Click **View report** under **Requests** in **Quick reports**, and Notify Me emails you a CSV link.

### What does “Pending Upgrade” mean?

The request is held because your plan’s notification limit was reached.

### Can I delete old requests?

Yes. Select them in the **Requests** table, open **More Actions** and choose **Delete**.

**Next:** [How to Set Up Pre-Orders on Shopify, Step by Step](/blog/shopify-preorder-setup).
