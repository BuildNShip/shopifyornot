---
title: "Match Payment Gateway Payouts to Shopify Orders"
description: "Payment gateway reconciliation for Shopify stores in India: match payouts to orders by payment ID, then explain fees, GST, refunds, timing gaps and COD money."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["Payment Gateways", "Reconciliation", "Shopify India", "COD", "GST Pro"]
keywords: ["payment gateway reconciliation shopify", "razorpay settlement report shopify", "match shopify payouts to orders", "cod remittance reconciliation"]
readingTime: "8 min read"
cover:
    url: "/blog/match-payment-gateway-settlements-shopify.webp"
    alt: "Poster reading “Payout is not sales” beside a checklist: sales – start here; gateway fee – subtract; refunds – subtract; match by – payment ID"
---

Your gateway payout is smaller than your Shopify sales because the gateway takes out its fee, GST on that fee and any refunds before paying you, and pays a few days later. To match the two, line up each payment by its payment ID, then add up what each payout contains. This is payment gateway reconciliation Shopify sellers can do in one spreadsheet, and it takes three files.

COD money never appears in a gateway payout. It comes from your courier, so it needs its own check.

We don’t build any payment gateway. **Steps checked against [Razorpay’s settlement docs](https://razorpay.com/docs/payments/settlements/), [Cashfree’s report docs](https://www.cashfree.com/docs/payments/manage/reports), [Shopify’s order export help](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru sold ₹4,00,000 of prepaid kurtas and bed linen in November. Her bank shows ₹3,70,748.80 from the gateway for the same month. Her bookkeeper has booked the ₹29,251.20 difference as “gateway charges”. Her gateway’s fee is nowhere near that high, so what is the rest?

## Why the payout doesn’t equal your sales

Razorpay prints its formula: payment, plus or minus adjustments, less refunds, fee, tax and transfers. Its own example settles ₹876.40 from a ₹1,000 payment, after a ₹100 refund, a ₹20 fee and ₹3.60 of GST on the fee.

| Reason | What it does to the payout |
| --- | --- |
| **Fee** | Taken out of each payment |
| **GST on the fee** | Also taken out. You may be able to claim it: see [GST on payment gateway fees](/blog/gst-on-payment-gateway-charges-shopify) |
| **Refunds** | Taken out of a later payout, whichever month the sale was in |
| **Timing** | Month-end sales arrive next month |
| **Disputes and adjustments** | Can add or remove money |
| **COD** | Never there. The courier sends it |

On timing, Razorpay’s standard cycle for domestic payments is **T+2 working days**, where T is the day the payment is captured. Bank holidays, Sundays, and second and fourth Saturdays don’t count. Yours may differ, and Razorpay shows your schedule at the top of its **Settlements** page.

## Payment gateway reconciliation for Shopify, step by step

### 1. Export your orders from Shopify

1. In Shopify, go to **Orders** and filter to the month.
2. Click **Export** and choose the orders you want.
3. Click **Export orders**. For more than 50 orders, the CSV comes by email.

The column you need is **Payment References**. Shopify says it holds every payment ID linked to the order, including failed payments, refunds and captures. If there’s more than one, they’re separated by a plus sign.

**Export transaction histories**, in the same window, gives you one row per transaction with its kind (such as sale or refund), gateway and amount. Use it when an order has both a payment and a refund.

### 2. Download the gateway’s two reports

For Razorpay’s Shopify plugin, [Razorpay Secure](https://razorpay.com/docs/payments/payment-gateway/ecommerce-plugins/shopify/reconcile-payments), you need:

- **Shopify Payments Report**, which links Razorpay’s payments to Shopify’s IDs.
- **Settlement Recon**, which lists every payment, refund and adjustment against the settlement it was paid in.

Watch the column names. Shopify’s payment ID appears in Razorpay’s report under **Order ID**, not under Payment ID. So you match Shopify’s **Payment References** with Razorpay’s **Order ID**. Razorpay’s own payment IDs start with `pay_`.

On Cashfree, the matching file is the **Settlement recon report**. In the dashboard, open **Reports**, click **Generate New Report**, choose the dates and format, then **Generate Report**. Check one known order first to see which column carries Shopify’s ID. Do the same for any other gateway or checkout app.

### 3. Match on the ID

Put the files in separate tabs, named `Orders`, `Gateway` and `Recon`.

1. In `Orders`, look up each payment reference in `Gateway`:

   `=XLOOKUP(D2,Gateway!B:B,Gateway!A:A,"Not found")`

   Here D is Payment References, B is Razorpay’s Order ID and A is its `pay_` ID. Change the letters to suit your files.
2. Use that `pay_` ID to look up the fee, tax and settlement ID in `Recon`. For a refund, look for the row that names the original payment.
3. Split cells that hold several references first, or the lookup will miss them.
4. Filter for “Not found”. Those rows are your work list.

Don’t match on amount alone. Ten people can buy the same ₹1,050 kurta on one day.

### 4. Match the payouts to the bank

Group the recon rows by settlement ID and take money out from money in, with fees and tax counted once. Each net total should equal one bank credit. The **UTR** on the settlement is the reference to look for in your bank statement. Razorpay’s docs say a UTR can be blank until the settlement is processed, so a blank isn’t a failure.

## A worked month

These figures are illustrative, with a 2% fee. Yours will differ.

| Line | Amount |
| --- | --- |
| Prepaid sales in Shopify, November | ₹4,00,000.00 |
| Less: paid November 27–30, settled in December | −₹46,000.00 |
| Add: paid October 30–31, settled in November | +₹38,000.00 |
| **Payments settled in November** | **₹3,92,000.00** |
| Less: fee at 2% | −₹7,840.00 |
| Less: 18% GST on the fee | −₹1,411.20 |
| Less: refunds taken out in November | −₹12,000.00 |
| **Received in the bank** | **₹3,70,748.80** |

So only ₹9,251.20 of Ananya’s gap was the gateway’s charge and its GST. ₹12,000 was refunds, and a net ₹8,000 was timing. Booking all of it as charges would overstate her costs and hide the refunds.

**Your GST on sales doesn’t come from this table.** It comes from your invoices and credit notes, not from what reached the bank. [Reconciling Shopify sales with GSTR-1](/blog/reconcile-shopify-gstr1-excel) covers that side, and [GST journal entries](/blog/gst-journal-entries-shopify) shows how a payout is booked.

## COD: match the courier’s remittance separately

COD orders have no gateway payment, so match them on the order number or tracking number in your courier’s remittance file. Give each order one status:

| Status | What to do |
| --- | --- |
| Delivered and remitted | Mark it paid in Shopify |
| Delivered, not remitted | Chase the courier with the tracking number |
| Returned undelivered | Cancel the order and check for a credit note. See [cancelled COD orders in your GST report](/blog/gst-pro-cancelled-cod-orders-report) |

If your courier takes its charges out of the remittance, record the full collection and the charge separately. For a partial COD order, expect two matches: the advance in the gateway file and the balance in the courier’s.

## Where GST Pro helps

Shopify’s export has no GST invoice number. If your CA wants that beside the payment, [GST Pro](https://apps.shopify.com/gst-invoice-pro), the GST invoice app we build, can make the order list for you. Its [custom report guide](https://docs.gstproindia.com/docs/create-custom-report-types-63a54f09-be83-4eb9-8a98-3cc4c6c3030b) suggests these columns for gateway matching: order name, payment gateway, payment IDs, total price and financial status. Add **Invoice number** too.

1. Go to **Reports & Filing** and click **New Report Type**.
2. Choose **Order report**, add the columns and click **Save**.
3. Click **Generate Report** beside it and choose the month.

Compare a few payment IDs with your gateway’s file before you rely on the column. GST Pro doesn’t read gateway or courier files, so the matching still happens in your spreadsheet. Reports need the **Startup** plan or above. More layouts are in [custom GST reports](/blog/gst-pro-custom-reports).

## How Ananya handles it now

In the first week of each month, her bookkeeper downloads the three files and runs the lookup. A “carried forward” tab holds the payments still to be settled. Those are the first rows ticked off next month.

November left two rows unexplained. One was an order paid with two references, which the lookup had missed. The other was a refund for an October order. Both were settled in ten minutes. The gateway’s fee now goes to charges, its GST to input credit once her CA confirms the invoice, and COD sits in its own tab.

If the export looks broken in Excel, see [exporting Shopify orders without broken rows](/blog/export-shopify-orders-excel).

## FAQ

### Why is my Razorpay settlement less than my Shopify sales?

Razorpay takes its fee, GST on the fee and refunds out before it pays you. Payments from the last few days of the month also arrive in the next one.

### Which ID matches a Shopify order to a Razorpay payment?

Shopify’s **Payment References** column. In Razorpay’s Shopify Payments Report, the same value is in the **Order ID** column.

### Do I pay GST on the sale amount or the amount I receive?

On the value of the sale. The gateway’s fee is your expense and doesn’t reduce it. Ask your CA how to treat anything unusual, such as a chargeback.

### How often should I reconcile payouts?

Monthly is the minimum, before your returns. If you ship many COD orders, check the courier’s file each week, because older parcels are harder to chase.

**Related:** [GST on Payment Gateway Fees for Shopify Stores](/blog/gst-on-payment-gateway-charges-shopify) · [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel) · [Custom GST Reports From Shopify Orders](/blog/gst-pro-custom-reports) · [GST Journal Entries for Shopify Sales and Refunds](/blog/gst-journal-entries-shopify)
