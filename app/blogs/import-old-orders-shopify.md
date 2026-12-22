---
title: "Importing Old Orders to Shopify: What It Changes"
description: "Want to import old orders into Shopify? See why a CSV won’t do it, what happens to dates, reports, stock, emails and invoice numbers, and when to skip it."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Migration", "Orders", "Store Setup", "Reports", "GST Pro"]
keywords: ["import old orders into shopify", "import orders to shopify csv", "migrate order history to shopify", "shopify import historical orders"]
readingTime: "7 min read"
cover:
    url: "/blog/import-old-orders-shopify.webp"
    alt: "Poster reading “Import old orders?” beside a checklist: reports – change; stock – check; emails – check; app plans – may go up"
---

You can import old orders into Shopify, but only with a migration app or the Shopify API. Shopify has no order CSV import. Before you start, know that imported orders are real orders to Shopify: they show up in reports, can set off emails, and may count in apps that go by your order volume.

For many stores the best answer is to import the recent ones and keep the rest in a file. Here’s what changes, and how to decide.

**Steps checked against Shopify’s Help Center, Shopify’s developer docs and the GST Pro docs on December 21, 2026.**

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana moved Ridgeline Roasters, her US coffee store, from WooCommerce to Shopify. She had six years of orders and wanted all of them in one place. Her products and customers went in without trouble.

She ran a test import of 40 orders. Within minutes her inbox held 40 “new order” emails, her warehouse helper asked which ones to pack, and the orders sat in the list looking like that day’s sales. She stopped there and planned the rest properly.

## Can Shopify import orders on its own?

No. Shopify’s [migration guide](https://help.shopify.com/en/manual/migrating-to-shopify) gives past orders fewer routes than products and customers:

| Data | CSV file | Migration app | Shopify API |
| --- | --- | --- | --- |
| Products | Yes | Yes | Yes |
| Customers | Yes | Yes | Yes |
| **Past orders** | **No** | **Yes** | **Yes** |

Its [WooCommerce page](https://help.shopify.com/en/manual/migrating-to-shopify/migrating-from-woocommerce) says it directly: orders can’t be imported with a CSV file. Shopify’s own free Store Migration app brings in products and customers, not orders. The page names LitExtension Store Migration, Matrixify and Ablestar WooCommerce Importer as apps to look at. Some apps read a CSV themselves, but that’s the app’s feature, not Shopify’s.

## What changes when you import old orders into Shopify

A migration app or developer creates each order through Shopify’s [orderCreate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/orderCreate) API or a similar one. Several results depend on what the app sends, so ask about each of these.

### Order dates and reports

An order has a **processed at** date. Shopify’s [developer docs](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/OrderCreateOrderInput) say it’s the date shown on the order and used in analytics reports, and that an import can set it to a date in the past.

If your app sets it, a 2023 order belongs to 2023 in your reports. If it doesn’t, years of sales can land on import day. That makes this the first thing to test.

### Inventory

An import can leave stock alone or subtract it. In Shopify’s [order options](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/OrderCreateOptionsInput), the default is to not claim inventory. An app can choose otherwise. You want no change, since those goods left long ago.

### Emails

- **Staff:** Shopify warns that everyone set to get new order notifications receives one email **for each imported order**. Turn those notifications off in **Settings > Notifications** first, and back on afterward.
- **Customers:** order and shipping confirmations are off by default in the API, but an app can turn them on. Get a clear answer from the app before you run it.
- **Other apps:** review requests, invoices and WhatsApp messages can start when an order is created. Pause those automations too.

### Order numbers

The API lets an import set the order name to any text, so an app may be able to keep `WC-10482`. That helps when a customer quotes an old number. Use a prefix that can’t be confused with your new orders.

### Apps that charge by order volume

Some apps set your plan by the number of orders a month. An import can look like a very busy month. Before importing, list every app with an order limit and ask whether imported orders count, and by which date.

## For Indian stores: GST invoices

Imported orders need extra care if an app creates tax invoices from your Shopify orders. We build [GST Pro](https://apps.shopify.com/gst-invoice-pro), so we’ll use it as the example.

- **They were already invoiced.** Your old system gave those orders invoice numbers. Don’t print or send a second invoice for the same sale.
- **Numbering can shift.** With a custom series, GST Pro [counts from the first order of the financial year](https://docs.gstproindia.com/docs/start-invoice-numbers-from-a-specific-order-03b6252c-704a-4aa7-9a81-e39be30ed2ac). Orders added to the current year may affect that count. Import first, then set the series and check a few orders in the **Preview**.
- **Plans go by monthly orders.** GST Pro’s [limit covers orders placed in a calendar month](https://docs.gstproindia.com/docs/plans-order-limits-billing-and-cancellation-649578cb-a420-4e4c-a540-8e90934e9c98). Past the limit, invoice printing and emails pause for the extra orders, with no extra charge. If you’ll keep importing orders from another platform, message support for a plan that fits.
- **Reports can double.** If your CA has already filed those months from the old system, keep using its reports for them.

Our guide to [switching GST invoice apps mid-year](/blog/switch-gst-invoice-app-shopify) covers continuing the series.

## Should you import them at all?

| Your reason | Better choice |
| --- | --- |
| Customers may still return recent orders | Import the orders inside your return window |
| Support needs to see what a regular bought | Import the last two years or so |
| You want sales trends in Shopify | Import, if the app sets the original dates |
| You only need records for tax or disputes | Keep an export and the old invoices |
| “Just in case” | Don’t import |

Shopify’s [Plus launch checklist](https://help.shopify.com/en/manual/intro-to-shopify/plus-launch-checklist) suggests the past two to five years, and at least the orders still inside your return policy. For a small store, the lower end is plenty.

**Keep an archive either way.** Before you close the old store, download the full order export, the customer list and your invoice PDFs. Store them in two places, and make sure someone other than you can open them.

## The checklist

1. Export everything from the old store and keep an untouched copy.
2. Import **products**, then **customers**, then **orders**. Shopify says this sequence lets each order connect to the right product and customer.
3. Turn off staff new order notifications.
4. Pause automations: emails, reviews, invoices, WhatsApp and Flow workflows.
5. Ask the import app how it handles dates, stock, customer emails, order names, tax and refunds.
6. Import five orders: a normal one, a discounted one, a refund, a multi-item order and an international one.
7. Check each one’s date, total, tax, payment status, fulfillment status and customer.
8. Check a sales report for the original month, and one product’s stock.
9. Import the rest in batches.
10. Turn notifications and automations back on, then place one live test order.

If the test looks wrong, you can remove it. Shopify lets you [delete orders imported through the API](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders) once they’re archived or canceled. Deleted orders leave your reports.

One limit to know: on a free trial or development store, the API creates [at most five orders a minute](https://shopify.dev/docs/api/admin-graphql/latest/mutations/orderCreate). A large import is easier after you pick a plan.

## How Dana handles it now

Dana archived and deleted her 40 test orders. She then imported only the past two years, with staff notifications off, automations paused and the original dates set. Old orders carry a `WC-` prefix, so nobody mistakes them for something to pack.

The four older years sit in a spreadsheet and a folder of invoices. When a customer asks about a 2021 order, she searches the file.

Going the other way? See [exporting Shopify orders to Excel](/blog/export-shopify-orders-excel).

For the people rather than the orders, see [importing customers to Shopify](/blog/shopify-import-customers-csv).

Moving to a whole new store? See [keeping GST invoice numbers unique after the move](/blog/new-shopify-store-gst-invoice-numbers).

## FAQ

### Can I import orders to Shopify with a CSV?

Not with Shopify’s own tools. Products and customers have CSV imports, but orders need a migration app or the API. Some of those apps accept a CSV.

### Will customers get an email when I import old orders?

Not by default through Shopify’s API, but the app you use can switch confirmations on. Ask first, and test with an order that has your own email address.

### Will imported orders keep their original date?

They can. The import has to send the original date as the order’s processed date. Check it on five test orders before you import the rest.

### Do imported orders reduce my stock?

Not by default through the API. An app can choose to subtract stock, so note one product’s quantity before and after your test.

### Can I delete imported orders later?

Yes. Shopify allows it for orders imported through the API, after you archive or cancel them. They also drop out of your reports.

**Related:** [Switching GST Invoice Apps on Shopify Mid-Year](/blog/switch-gst-invoice-app-shopify) · [Shopify App Billing: Trials, Cancelling and Refunds](/blog/shopify-app-billing-trials-refunds) · [How to Customize GST Invoice Numbers in GST Pro](/blog/gst-pro-invoice-numbers)
