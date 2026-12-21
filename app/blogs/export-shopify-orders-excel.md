---
title: "Export Shopify Orders to Excel Without Broken Rows"
description: "Export Shopify orders to Excel and fix what goes wrong: one order on several rows, phone numbers shown as 1.2E+11, lost zeros, odd accents and wrong dates."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Orders", "Excel", "Reports", "CSV"]
keywords: ["export shopify orders to excel", "shopify order export csv", "shopify export orders multiple rows", "shopify csv phone number excel"]
readingTime: "8 min read"
cover:
    url: "/blog/export-shopify-orders-excel.webp"
    alt: "Poster reading “Orders to Excel” beside a checklist: one order – many rows; total – first row; phone – as text; pivot – by order"
---

To export Shopify orders to Excel, go to **Orders**, click **Export**, choose the orders and download the CSV. Then don’t double-click the file. Bring it into Excel with **Data → From Text/CSV**, so Excel doesn’t change your phone numbers, ZIP codes and long IDs.

If one order shows up on several rows, that isn’t a fault. Shopify gives each product its own row. Here’s how to handle both.

**Steps checked against Shopify’s Help Center and Microsoft’s Power Query documentation on December 21, 2026.**

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana exported November’s orders for her coffee store. She counted the rows and got 640 orders. Shopify said 410.

The phone numbers looked like `1.2E+11`, and a customer in Boston had a four-digit ZIP code. She “fixed” the blank totals by filling them down, and her sales for the month nearly doubled.

## Export your orders

1. In your Shopify admin, go to **Orders**. Filter the list first if you need only some orders.
2. Click **Export**.
3. Choose which orders to include, for example **Orders by date** with a start and end date.
4. Under **Export as**, pick the file format.
5. Click **Export orders**. For payments only, click **Export transaction histories** instead.

Where the file goes depends on its size, according to [Shopify’s export guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders):

- **Up to 50 orders, or the current page:** it downloads.
- **More than 50, or by date:** it’s emailed to you and the store owner. Check the spam folder.
- **Very large exports:** Shopify’s example is about four hours for 400,000 items.

The file is a snapshot. It keeps product details as they were when the order was placed, so changing a price today won’t change it.

## Open the CSV in Excel the right way

When you double-click a CSV, Excel guesses what each column is. It sees a phone number and decides it’s a quantity.

1. Open a blank workbook.
2. Go to **Data → From Text/CSV**. On a Mac, or if you don’t see it, use **Data → Get Data** and choose the text or CSV option.
3. Select the file.
4. If accents look wrong in the preview, change **File Origin** to the UTF-8 option.
5. In the data type detection menu, choose not to detect types. [Every column then stays as text](https://learn.microsoft.com/en-us/power-query/connectors/text-csv).
6. Click **Transform Data**.
7. If your headings appear as the first row of data, [promote them to headers](https://learn.microsoft.com/en-us/power-query/table-promote-demote-headers).
8. Change only the columns you’ll add up to numbers: **Subtotal**, **Shipping**, **Taxes**, **Total**, **Refunded Amount**, **Lineitem quantity** and **Lineitem price**.
9. Click **Close & Load**.

Save the result as an Excel workbook. A CSV can’t remember column types, so reopening it brings the problem back.

## Fix each problem

| What you see | Why | Fix |
| --- | --- | --- |
| Phone or ID as `1.2E+11` | Excel read it as a number | Import again with that column as text |
| ID ends in zeros | Excel keeps [15 digits of precision](https://learn.microsoft.com/en-us/troubleshoot/microsoft-365-apps/excel/floating-point-arithmetic-inaccurate-result) | Import again. The lost digits don’t come back |
| ZIP `02134` became `2134` | Leading zero dropped | Import again as text |
| `JosÃ©` instead of `José` | Wrong character set | Choose UTF-8 in **File Origin** |
| A note split over two rows | A line break inside the note | Edit the import’s source step and set **Line breaks** to **Ignore quoted line breaks** |
| Day and month swapped | Regional date settings | Change the type with **Using locale** |

**Don’t fix numbers in the damaged copy.** Changing the cell format afterwards can’t bring back digits or zeros that are already gone. Go back to the original file.

## Why one order takes several rows

Shopify puts the first product on the order’s main row and each extra product on a row below it. Many of the order’s own fields, such as the total, are blank on those extra rows.

| Name | Total | Lineitem name | Lineitem quantity | Lineitem price |
| --- | --- | --- | --- | --- |
| #2041 | 56.00 | Espresso 12 oz | 2 | 18.00 |
| #2041 | | Decaf 12 oz | 1 | 14.00 |
| #2042 | 24.00 | Espresso 12 oz | 1 | 18.00 |

These are two orders, each with $6 shipping. What you do next decides whether your numbers are right:

- **Add up Total as it is:** 56 + 24 = $80. Correct.
- **Fill down the blanks, then add up:** 56 + 56 + 24 = $136. Wrong.
- **Count rows:** 3. Wrong, because there are 2 orders.
- **Filter to Decaf, then add up Total:** $0. Wrong, because that row has no total.
- **Quantity × price, added up:** 36 + 14 + 18 = $68. Correct for products, before shipping, tax and order discounts.

So use **Total** for questions about orders, and the **Lineitem** columns for questions about products. Never mix them in one sum.

## Get one row per order

1. Click inside your table and choose **Insert → PivotTable**.
2. Put **Name** in **Rows**.
3. Put **Total** in **Values** and check it says **Sum**.
4. Add **Taxes**, **Shipping** and **Refunded Amount** the same way.

The blank cells count as nothing, so each order adds up once. The number of rows is your number of orders.

For sales by product, put **Lineitem name** in **Rows** and **Lineitem quantity** in **Values**. That’s also a quick way to [total up what to pick](/blog/shopify-pick-list).

If you need every row to carry its order details, for a filter or a mail merge, fill down only text columns such as the customer’s name or city. Leave the money columns alone.

## Which column is which

| Column | What it tells you |
| --- | --- |
| **Name** | The order number you see in Shopify |
| **Id** | Shopify’s long internal ID. Keep it as text |
| **Created at** | When the customer completed the order |
| **Paid at** | When the payment was captured |
| **Financial Status** | Paid, authorized, refunded and so on |
| **Subtotal** | Before shipping and tax |
| **Discount Amount** | Discount applied to the order. The **Discount Code** column leaves out automatic discounts |
| **Lineitem discount** | Discount on that one item |
| **Refunded Amount** | Total refunded on the order |
| **Payment References** | Helps match the order to your payment provider |

**Check refunds on one order.** Shopify’s guide doesn’t say whether **Total** drops after a refund. Find a refunded order in your file and compare **Total** and **Refunded Amount** with the order page before you subtract anything.

### Dates and time zones

An order placed near midnight can land in a different month from the one you expect. In the transaction file, Shopify writes **Created At** with the date, the time and the difference from UTC. Look at one value in your file, then keep that column as text if you only need the day, so Excel can’t shift it.

## When a report is better

If you want totals and not order details, skip the export. Go to **Analytics → Reports**, open one, and click **⋯ → [Export](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/custom-reports/export-reports)**.

**Total sales by order** is the closest to this file. It still has a row for each product, and one for shipping. It also dates things differently: [refunds appear on the day you refund](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/finances-report), as negative amounts. In the order file, they sit on the original order. That’s why the two rarely match for a single month.

Comfortable with queries? This should give one row per order in Shopify’s ShopifyQL editor:

```text
FROM sales
  SHOW gross_sales, discounts, net_sales, total_sales
  GROUP BY order_name
  DURING last_month
  LIMIT 1000
```

The fields come from [Shopify’s reference](https://shopify.dev/docs/api/shopifyql/latest/schemas/sales_revenue/sales). We haven’t run it on a live store, so compare a few orders before you use it. Raise the limit if you have more than 1,000 orders.

Selling in India? For GST, start from your invoices, not this file. See [reconciling Shopify sales with GSTR-1](/blog/reconcile-shopify-gstr1-excel).

## How Dana handles it now

Dana keeps the original CSV untouched and imports it into a saved workbook, with everything as text except the money and quantity columns. A pivot table gives her one row per order.

Before she sends numbers to anyone, she makes two checks: does the number of orders match Shopify, and does one three-product order add up? In November, both would have caught the mistake in under a minute.

## FAQ

### Why does my Shopify export have duplicate orders?

They’re not duplicates. An order with three products takes three rows with the same order number. Use a pivot table to get one row each.

### Can I export Shopify orders straight to .xlsx?

Shopify describes its order export as a CSV file in UTF-8. Import it into Excel, then save it as a workbook.

### Why hasn’t my export downloaded?

More than 50 orders, or any export by date, is emailed. Look in your inbox and the store owner’s. If it fails, Shopify emails you the reason.

### How do I stop Excel changing phone numbers?

Import the file with **From Text/CSV** and keep the phone column as text. Don’t open the CSV by double-clicking.

### Can I edit the file and import it back?

No. Shopify has no CSV import for orders. See [importing old orders to Shopify](/blog/import-old-orders-shopify).

**Related:** [Importing Old Orders to Shopify: What It Changes](/blog/import-old-orders-shopify) · [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel) · [Back Up Shopify Invoices: What to Save and How Long](/blog/back-up-shopify-invoices) · [Print a Pick List for Several Shopify Orders at Once](/blog/shopify-pick-list)
