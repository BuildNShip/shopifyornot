---
title: "Credit Notes for Shopify Refunds in GST Pro"
description: "Part 13 of our GST Pro series: how GST Pro creates credit notes for refunded and voided Shopify orders, why cancelling isn’t enough, and how they’re reported."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Credit Notes", "Refunds", "GSTR-1", "Tutorial"]
keywords: ["GST Pro credit note", "Shopify refund credit note GST", "Shopify cancelled order GST invoice", "credit note e-invoice cancel"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-credit-notes-refunds.webp"
    alt: "Poster-style cover: “Refunds and credit notes” beside steps: order refunded, credit note made, original invoice kept"
---

GST Pro, the app we build, prepares a credit note for every Shopify order that is refunded, partially refunded or voided. You don’t create them by hand. The original invoice stays as it is, and the credit note reverses it. The docs don’t tie credit notes to a plan. Emailing them needs the Startup plan or above, and pushing credit notes to the e-invoice portal needs e-invoicing, which is on the Business plan and above.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 10, 2026.** This is part 13 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A Bengaluru D2C apparel brand cancels a batch of orders after a stock mix-up. The team clicks **Cancel** in Shopify but doesn’t refund the prepaid orders right away. At month-end the CA asks why there are no credit notes for orders everyone calls “cancelled”, and why the invoices still show full amounts. A boutique buyer also wants a B2B order reversed two days after its e-invoice was generated.

What we do in a case like this: explain that in GST Pro the credit note follows the refund, not the cancellation, so we refund or void those orders in Shopify and the credit notes appear. The invoices stay as they are, because the credit note is the document that reverses them. For the boutique order, the 24-hour e-invoice cancellation window has passed, so we refund it in Shopify and generate a credit note under **B2B & e-Invoicing**.

## Why it matters

Under [section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html), a supplier may issue a credit note when goods are returned, or when the taxable value or tax on an invoice turns out to be more than it should be. Three points in section 34 matter for a Shopify store:

- **Month of issue.** You declare the credit note in the return for the month it is issued.
- **Deadline.** No later than November 30 after the end of the financial year of the supply, or the date you file the annual return, whichever is earlier.
- **B2B buyers must reverse their credit.** Since October 1, 2025, your output tax doesn’t go down if a registered buyer who claimed input tax credit on the invoice hasn’t reversed it. For other buyers, it doesn’t go down if the tax was passed on to someone else.

This is why the invoice isn’t edited or deleted when an order is refunded. The sale happened, and the credit note records the reversal. For the legal grounds in more depth, see [revised invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).

## When an order gets a credit note

An order gets a credit note as soon as its payment status in Shopify is one of these:

| Shopify payment status | Credit note in GST Pro |
| --- | --- |
| Refunded | Yes, for the refunded amount |
| Partially refunded | Yes, for the refunded amount only |
| Voided | Yes |
| Paid, then cancelled without a refund | No, not until the money is refunded |
| Unpaid, then cancelled | Yes. Shopify marks it Voided |
| Cancelled, but payment still Payment pending | No, not until you void the payment in Shopify |

One credit note covers all the refunds on an order.

**Refunded by bank transfer or UPI?** If you paid the customer back outside Shopify, the order’s payment status hasn’t changed, so there’s no credit note yet. Record the refund on the order in Shopify first (see [how to refund a Shopify order](/blog/how-to-refund-shopify-order)); the credit note follows from that status.

**Cancel and refund are different things.** Cancelling an order in Shopify doesn’t create a credit note by itself. The credit note depends on the refund. If you cancel without refunding, there is no credit note until the payment is refunded or voided. An unpaid order you cancel usually turns Voided on its own. If it still says **Payment pending** after cancelling, void the payment on the order in Shopify, and the credit note follows. See [cancelled COD orders in your GST report](/blog/gst-pro-cancelled-cod-orders-report).

**Returns with no money going back.** On a COD order, items may come back without a refund. They appear on the credit note when **Show returned line items on invoice** is turned on in **Settings → Taxes**.

## Find, print and send credit notes

1. Go to **Orders** in GST Pro.
2. Open the **Credit Notes** tab. It lists every refunded, partially refunded and voided order.
3. Use **PDF** or **Print** on an order to get its credit note. To print several, select the orders and use the bulk print button.

To download many at once:

1. Use **Bulk download as ZIP** and choose **Credit notes**.
2. Pick the date range. The ZIP contains the refunds made in that range.

To email a credit note:

1. Choose **Preview & send** and select the credit note as the document.
2. To send them automatically when a refund is created, turn on the refund document in your email automation. See [sending invoices to customers](/blog/gst-pro-send-invoices-customers).

Emailing needs the Startup plan or above. The credit note has its own template: go to **Templates → Refund** to change how it looks. See [customizing the invoice template](/blog/gst-pro-customize-invoice-template).

## What happens to the original invoice

The sales invoice is kept. GST Pro doesn’t delete it, void it, or stamp it as cancelled when the order is refunded or cancelled. The invoice records the sale and the credit note reverses it.

To get the invoice for an order that has a credit note, find the order on the **Orders** tab, click **PDF** and choose **Invoice**.

**Why a cancelled order still shows.** Cancelled orders stay in the Orders list with their Shopify payment status, such as Voided or Refunded. They are part of your records and are still needed for reports. When you use **Bulk download as ZIP**, the option **Leave out cancelled orders** keeps them out of the invoice download.

**Why the invoice still shows an amount.** The invoice shows what was originally sold. On the earlier version of GST Pro, **Include voided order amounts** in **Settings → Taxes** sets what voided orders show:

- **On:** the invoice and reports show the original amounts.
- **Off:** voided orders show zero.

## How credit notes are reported in GSTR-1

GST Pro’s reports and [Automatic Filing](/blog/gst-pro-push-gstr1-gst-portal) place credit notes like this:

| Credit note for | Where it goes |
| --- | --- |
| B2B customer (with a GSTIN) | Table 9B, registered (CDNR) |
| Larger B2C sale | Table 9B, unregistered (CDNUR) |
| Small B2C sale | Subtracted from the month’s B2C Small (Table 7) totals |

This matches the portal. The [GSTN GSTR-1 user guide](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) offers only B2CL and exports as note types in the unregistered (CDNUR) table, so there is no separate credit-note table for small B2C sales. Because refunds net into Table 7, its figures can go negative in a month with heavy refunds.

**Refunds go in the month they were made, not the month of the sale.** Example: a ₹3,000 order sold on March 28 and refunded on April 4 shows as a sale in March and a credit note in April. That’s why an April report can show a credit note with no matching sale in April.

For how B2C Large and Small are split, see [B2CL vs B2CS in GSTR-1](/blog/b2cl-b2cs-gstr1-shopify).

## If you use e-invoicing

For B2B orders that have an e-invoice (IRN), what you do depends on timing:

| When | What to do in GST Pro |
| --- | --- |
| Within 24 hours of generating the e-invoice | Cancel it: go to **B2B & e-Invoicing**, open the ⋮ menu on the order and choose **Cancel** |
| After 24 hours | Refund the order in Shopify, open the **Credit Notes** tab under **B2B & e-Invoicing** and click **Generate Credit Note** |

The 24-hour limit comes from the e-invoice system itself. GSTN’s [e-invoicing FAQ](https://tutorial.gst.gov.in/downloads/finalpublishingeinvoicewithfaqsforportal.pdf) says a cancellation has to be reported within 24 hours and can’t be done on the IRN after that. The [e-invoice overview](https://tutorial.gst.gov.in/downloads/news/pamphlet_e_invoice_overview_updated_on_17_08_2023_approved_final.pdf) lists credit notes for B2B supplies among the documents e-invoicing covers.

**Generate Credit Note** follows the same three steps as an e-invoice: verify details, preview and push to the IRP, then download. Generate the e-invoice for the original order before you issue the credit note, so the credit note has an invoice to point to. See [e-invoicing with GST Pro](/blog/gst-pro-e-invoice-setup).

## Limits and what it doesn’t do

- **No credit note for a cancellation alone.** It follows the refund or void, not the Cancel button.
- **No change to the original invoice.** It isn’t voided, deleted or marked cancelled.
- **No manual credit notes.** The docs describe credit notes only for refunded, partially refunded and voided orders.
- **No debit notes.** The docs don’t cover them. See [debit notes on Shopify](/blog/debit-note-gst-shopify) for when you need one.
- **E-invoice credit notes aren’t automatic.** For e-invoiced B2B orders you click **Generate Credit Note** yourself.
- **No check on your buyer.** For B2B credit notes, whether the buyer has reversed their input tax credit is outside GST Pro. Talk to your CA and the buyer.

Accountant asking why the credit note carries the invoice’s number? See [what GST rules say about credit note numbers](/blog/credit-note-number-series-gst).

For a sale and refund in different months, see [when the credit note counts](/blog/credit-note-month-cancelled-orders-gst).

Customer asking why the item is still on the invoice? See [refunded item still listed](/blog/refunded-item-still-on-gst-invoice).

## FAQ

### Does GST Pro create a credit note when I cancel a Shopify order?

Not by itself. The credit note is created when the order is refunded, partially refunded or voided. A cancelled order that hasn’t been refunded has no credit note yet.

### Why does a refunded order still show its invoice with the full amount?

GST Pro keeps the original invoice because the sale happened. The credit note reverses it. On the earlier version of GST Pro, **Include voided order amounts** in **Settings → Taxes** controls whether a voided order’s amounts show.

### Why is there a credit note in my report with no sale in the same month?

Refunds are reported in the month the refund was made. If the sale was in an earlier month, only the credit note appears in this one.

### Can I cancel an e-invoice after 24 hours?

No. After 24 hours, refund the order in Shopify and generate a credit note from the **Credit Notes** tab under **B2B & e-Invoicing**.

### Where do I change how credit notes look?

Go to **Templates → Refund**. Credit notes use their own template.

**Next:** [Connect GST Pro to Tally](/blog/gst-pro-tally-integration).
