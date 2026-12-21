---
title: "Statement of Account for Shopify: List Unpaid Invoices"
description: "Make a Shopify statement of account for a B2B buyer: find their unpaid orders, export them, add due dates and ageing, and send one page they can pay from."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "B2B", "Payment Terms", "Invoices", "Spreadsheets"]
keywords: ["shopify statement of account", "shopify customer statement", "list unpaid invoices shopify", "shopify b2b outstanding balance", "accounts receivable ageing shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-customer-statement-of-account.webp"
    alt: "Poster reading “Statement of account” beside a checklist: not due – $400; 1–30 days – $250; 31–60 days – $150; total owed – $800"
---

To make a Shopify statement of account, search **Orders** for the customer, filter **Payment status** by **Unpaid**, export those orders and list them on one sheet with the due date and balance of each. We didn’t find a customer statement document in Shopify’s guides, so the last step is a spreadsheet or your accounting software.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app mentioned in this post. Pixi makes one document per order. It doesn’t combine several orders into one statement, so we’ll use it only for the invoices you attach.

**Steps checked against the Shopify Help Center and the [Pixi documentation](https://pixi.rldocs.com/) on December 21, 2026.**

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A homeware chain buys candles from Nisha every few weeks on net 30 terms. At the end of November its accounts team wrote: “Please send a statement of everything open.”

Nisha had four unpaid orders to explain, and one of them was part paid by bank transfer. She forwarded four invoices. The reply came back an hour later: which are overdue, and what’s the total?

## What a statement of account shows

An invoice asks for payment of one order. A statement lists all the invoices still open on a certain date, with one total.

| | Invoice | Statement of account |
| --- | --- | --- |
| Covers | One order | Every open order for one customer |
| Main date | Due date | “As of” date |

Send the statement along with the invoices, not instead of them.

## Find the customer’s unpaid orders in Shopify

1. In Shopify admin, go to **Orders**.
2. In the search bar, type the customer’s name or email. Shopify lets you [filter orders with a search term](https://help.shopify.com/en/manual/fulfillment/managing-orders/viewing-orders/filtering-orders) like this, alone or with other filters.
3. Add the **Payment status** filter and choose **Unpaid**.
4. Click **Save as**, name the view after the customer, then click **Save view**. It [updates itself](https://help.shopify.com/en/manual/fulfillment/managing-orders/viewing-orders/searching-orders) as orders are paid.

Three things can make this list wrong:

- **Unpaid is wide.** It covers [Authorized, Pending and Partially paid](https://help.shopify.com/en/manual/fulfillment/managing-orders/order-status) orders. **Due** narrows it to pending orders that have reached their due date, so check part-paid ones yourself.
- **Several people order for one company.** A name search finds one person’s orders. Search each contact, or export by date and sort by the billing company.
- **Archived orders can hide.** Shopify’s ready-made **Unpaid** view only includes open orders. Start from **All** with **Hide archived** turned off, and leave out canceled ones.

No due dates? The orders have no payment terms. See [net 30 invoices on Shopify](/blog/shopify-net-30-invoice).

## Export the list

1. With the filtered list open, click **Export**.
2. Choose the orders you want, pick a file format and click **Export orders**.

Up to 50 orders download straight away. Larger exports, and exports by date, are [emailed to you and the store owner](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders).

These are the columns worth keeping:

| Column in the file | Use it for |
| --- | --- |
| **Name** | Order number |
| **Created at** | Invoice date, if you invoice on the order date |
| **Payment terms** | Net 30, due on receipt and so on |
| **Next payment due at** | Due date |
| **Total** and **Refunded Amount** | What was billed, and what you gave back |
| **Financial Status** | Spotting part-paid orders |

An order with several products takes several rows, with most fields blank after the first. Delete the extra rows before you add anything up.

Two gaps to fill by hand. The **Outstanding Balance** column only appears [if you have Shopify POS installed](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders), so open any part-paid order and read what’s left. And the export’s column list has no PO number. If the buyer needs one, copy it from the order. See [adding a PO number to a B2B invoice](/blog/po-number-on-shopify-invoice).

## Build the Shopify statement of account

At the top, put your business name, the customer’s name, the “as of” date and your bank details. Then add one row per order. This is Nisha’s, as of 30 November 2026:

| Invoice | Date | Due | Billed | Paid | Balance | Days overdue |
| --- | --- | --- | --- | --- | --- | --- |
| #1048 | 14 Aug | 13 Sep | ₹18,000 | ₹10,000 | ₹8,000 | 78 |
| #1072 | 22 Sep | 22 Oct | ₹12,400 | ₹0 | ₹12,400 | 39 |
| #1095 | 20 Oct | 19 Nov | ₹9,600 | ₹0 | ₹9,600 | 11 |
| #1110 | 12 Nov | 12 Dec | ₹15,000 | ₹0 | ₹15,000 | 0 |
| **Total** | | | **₹55,000** | **₹10,000** | **₹45,000** | |

If the “as of” date is in cell B1 and your orders start in row 5, with the columns in the order above, these formulas do the work:

- Balance: `=D5-E5`
- Days overdue: `=MAX(0,$B$1-C5)`

Count refunds and credit notes in the **Paid** column, or give them a column of their own. Otherwise you’ll ask for money you’ve already returned.

### Add ageing buckets

Ageing groups the balances by how late they are. It’s the part an accounts team reads first.

| Not overdue | 1–30 days | 31–60 days | 61–90 days | Over 90 days | Total |
| --- | --- | --- | --- | --- | --- |
| ₹15,000 | ₹9,600 | ₹12,400 | ₹8,000 | ₹0 | ₹45,000 |

For the 1–30 column, use `=SUMIFS(F:F,G:G,">=1",G:G,"<=30")` and change the two numbers for the others. For “Not overdue”, use `=SUMIFS(F:F,G:G,0)`. Put the buckets on a second tab and point the formulas at the first one, so they don’t add themselves up. Leave the total row’s **Days overdue** cell blank, as above.

The buckets must add up to the statement total. If they don’t, a due date is missing or stored as text.

## Check it before you send it

- Match every balance with the order page in Shopify, not with the invoice PDF.
- Match part payments with your bank statement.

Shopify can hold part payments too, with **Collect payment → Record payment**, but [recording partial payments needs Shopify Plus](https://help.shopify.com/en/manual/payments/partial-payments). On other plans, keep them in this sheet, and mark the order as paid only when the last part arrives.

## Send it with the invoices

1. Save the sheet as a PDF. Name it with the customer and date, such as `Statement-Homeware-30-Nov-2026.pdf`.
2. Attach it to one email to the accounts team, with the total and the overdue amount in the message.
3. Send any invoice they say they never had. In Pixi you can email one from the order with [quick send](/blog/pixi-quick-send-invoice-shopify-admin), which needs **Pro** or above.

## Can the buyer see this themselves?

Partly. Shopify says B2B customers who sign in can [view orders across their company locations and pay outstanding balances](https://help.shopify.com/en/manual/customers/customer-accounts/manage). The steps are per order: they [open the order and click **Pay now**](https://help.shopify.com/en/manual/b2b/customer-login-and-accounts).

It isn’t a page they can file.

## When to move to accounting software

A spreadsheet is fine for a handful of wholesale customers. Once you send statements to many buyers each month, or often receive one transfer for several invoices, use accounting software. Ask three things first: does it bring in Shopify orders, does it make customer statements, and can one payment be split across invoices?

## How Nisha handles it now

Nisha sent the sheet above with one line: “₹45,000 is open, of which ₹30,000 is overdue.”

She kept the file. On the last working day of each month she opens the saved view for the chain, updates the rows and sends a new copy. She also writes the date of every bank transfer beside the order it paid.

If it’s only two orders, see [combining them into one invoice](/blog/combine-shopify-orders-one-invoice).

## FAQ

### Can Shopify create a customer statement?

We found no statement document in Shopify’s guides. You can filter and export the customer’s unpaid orders, then build the statement in a spreadsheet or in accounting software.

### Can Pixi combine several orders into one statement?

No. Pixi creates a document for each order. Use it for the individual invoices and a spreadsheet for the summary.

### What’s the difference between Unpaid and Due in Shopify?

**Unpaid** covers orders that are authorized, pending or partially paid. **Due** covers pending orders whose payment terms have reached the due date, including overdue ones.

### Should paid invoices be on the statement?

Not if the customer asked what’s open. If they’re checking their books, add the month’s paid invoices with a zero balance.

**Related:** [Net 30 Invoices on Shopify: Due Dates and Deposits](/blog/shopify-net-30-invoice) · [Add a PO Number to a Shopify B2B Invoice](/blog/po-number-on-shopify-invoice) · [Email B2B Invoices to Every Company Contact on Shopify](/blog/pixi-email-invoice-b2b-company-contacts) · [Back Up Shopify Invoices: What to Save and How Long](/blog/back-up-shopify-invoices)
