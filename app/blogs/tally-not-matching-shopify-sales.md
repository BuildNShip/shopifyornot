---
title: "Tally Not Matching Shopify Sales? Check These First"
description: "Fix a Shopify Tally mismatch: refunds dated in another month, credit notes imported twice, missing HSN codes, and shipping or tax counted differently."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Tally", "Accounting", "Troubleshooting", "Shopify India"]
keywords: ["shopify tally mismatch", "tally not matching shopify sales", "credit notes missing in tally", "shopify total sales vs tally"]
readingTime: "7 min read"
cover:
    url: "/blog/tally-not-matching-shopify-sales.webp"
    alt: "Poster reading “Tally vs Shopify” beside a checklist: dates – same range; refunds – order date; HSN – none missing; one order – single loader"
---

When Tally doesn’t match Shopify, the usual reasons are refunds that landed in another month, credit notes that were imported twice or not at all, or a comparison between two totals that count different things. Compare sales with sales and refunds with refunds first, then go day by day until one day doesn’t match. That day has the order you’re looking for.

This guide covers a Shopify Tally mismatch when you import vouchers with [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. Not connected yet? Start with [connecting GST Pro to Tally](/blog/gst-pro-tally-integration).

**Steps checked against [GST Pro’s Tally integration doc](https://docs.gstproindia.com/docs/tally-integration-9519b782-dc30-473c-8bb7-9cc026bd18a8) and [Shopify’s finance report definitions](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/finances-report) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru closes its books in Tally each month. For November, Shopify said total sales were ₹4,12,000. Tally, after the import, showed ₹4,36,500 in sales vouchers and ₹9,800 in credit notes. That’s ₹4,26,700 net, or ₹14,700 more than Shopify.

Her bookkeeper re-imported the whole month to fix it, and the credit notes figure changed too. Now nobody trusted either number.

## Shopify Tally mismatch, step 1: Compare the same thing

Shopify’s **Total sales** is a net figure. Its [formula](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/finances-report) is gross sales, minus discounts, minus sales reversals, plus taxes, shipping charges and fees. Tally keeps sales and credit notes as separate vouchers.

| In Shopify | In Tally |
| --- | --- |
| Total sales, before returns | Sales vouchers |
| Returns and refunds | Credit note vouchers |
| Total sales, after returns | Sales vouchers minus credit notes |

Three more things change Shopify’s side:

- **Cancelled, pending and unpaid orders** [count in gross sales](https://help.shopify.com/en/manual/reports-and-analytics/discrepancies/sales-discrepancies). A cancelled COD order may still be there.
- **Test orders** aren’t in Shopify’s sales reports, but they are in the orders export. If your Shopify figure comes from an export, remove them.
- **Refunded shipping** isn’t in the sales reversals column. It shows as a negative amount under shipping and taxes.

Don’t compare Tally with your payouts, either. Those have gateway fees taken out.

## Step 2: Check the refund dates

This is the most common gap. In GST Pro’s Tally import, the **Credit Note** date range is matched against the **order date**, not the refund date. The voucher it creates is dated on the day of the refund.

| Order placed | Refunded | Imported when the range covers | Voucher date |
| --- | --- | --- | --- |
| November 12 | November 20 | November | November 20 |
| October 28 | November 6 | October | November 6 |
| November 25 | December 3 | November, if you import after December 3 | December 3 |

Look at the second row. If you import credit notes for November only, that October order’s refund never reaches Tally. Shopify does count it in November.

**To fix it:**

1. In Shopify, list the refunds made in the month.
2. Mark the ones whose order is from an earlier month.
3. In Tally, open **GST Pro → Single Loader** and enter each order name, exactly as Shopify shows it, with its prefix (for example `#1042`).

Single Loader brings in the sales voucher and any credit notes for that order. If its sale is already in Tally, check afterwards that you still have only one sales voucher for it.

## Step 3: Look for credits recorded twice

GST Pro has a **Create credit notes** setting under **Settings → Integrations → Tally**:

- **One per order** puts all of an order’s refunds in one credit note.
- **One per refund** makes one for each refund.

If you change this after importing, the same credits can be recorded twice. The doc’s advice is to back up your Tally data, remove the credit notes you imported earlier, then import them again. Pick one mode with your accountant and stay with it.

To check, sort Tally’s credit notes by order. An order with a combined credit note *and* separate ones has been counted twice.

## Step 4: Fix missing HSN codes

If tax is what doesn’t match, look at your products. The doc’s check for wrong tax figures is that the products have HSN codes in GST Pro.

1. Go to **Settings → Integrations → Tally**.
2. If you see a warning such as **11 products have no HSN code**, click **Resolve**.
3. Add the missing codes on the **With Missing HSN’s** tab.
4. Import one affected order with **Single Loader** and check its tax.

Shopify’s tax can also differ because GST Pro uses the rate saved on the HSN code, not Shopify’s tax rate. See [why a GST invoice doesn’t match the Shopify order](/blog/gst-invoice-not-matching-shopify-order).

## Step 5: Check how discounts are posted

If the sales ledger is higher but the voucher totals agree, it’s probably discounts. **Show discounts on each Tally item** controls this:

- **On:** each item shows its own discount.
- **Off:** sales vouchers use a separate **Discount** ledger.

With it off, add the Discount ledger to your comparison. The setting needs version 0.4 or later of the GST Pro Tally extension. Changing it affects how vouchers are built, so agree it with your accountant before the year starts.

## Step 6: When vouchers are missing

| What you see | Check |
| --- | --- |
| The import is refused | The API key in **Alter Company** matches the current one. Regenerating a key turns off the old one at once |
| No vouchers were created | The date range has orders, and the computer is online |
| One order won’t load | Its name is typed exactly as in Shopify, with the prefix |
| No GST Pro menu | The .tcp file is still loaded and its path hasn’t changed |

After every import, read the summary. It shows how many records were processed and how many vouchers were created.

## Find the exact order, day by day

1. Take Shopify’s sales for the month, **by day**.
2. List Tally’s sales vouchers for the same month, by day.
3. Find the first day that differs. Ignore gaps of a rupee or two for now.
4. Compare the order numbers for that day.
5. Fix that order with **Single Loader**, then check the day again.
6. Do the same with credit notes, by refund date.

**Before you re-import a whole month, back up Tally** and check what’s already there. A bulk re-import is the quickest way to turn one missing order into a bigger puzzle. For a fuller check against your return, use the [GSTR-1 reconciliation sheet](/blog/reconcile-shopify-gstr1-excel).

## How Ananya handles it now

Her ₹14,700 gap came from refunds. Five October orders worth that much in total had been refunded in November, and her November credit note import had skipped them. She loaded the five orders one by one. The credit notes came to ₹24,500, and ₹4,36,500 minus ₹24,500 is ₹4,12,000: Shopify’s figure.

The changed credit notes figure had a different cause. Someone had switched to **One per refund** between imports, so she restored the backup and went back to **One per order**.

Her month-end list is now short: missing HSN codes, sales import, credit note import, this month’s refunds on older orders loaded one by one, then a day-by-day check. For how these post to ledgers, her bookkeeper uses our [GST journal entries guide](/blog/gst-journal-entries-shopify).

Totals agree but IGST and CGST don’t? See [the wrong State in Tally](/blog/tally-wrong-state-shopify-order).

If the stock is off and not the money, see [stock items and godowns in Tally](/blog/tally-stock-items-godown-shopify).

## FAQ

### Why is a refund missing from Tally?

The credit note import looks at the date the order was placed. Include that date in the range, or load the order with **Single Loader**.

### Should Tally match Shopify’s total sales or my bank deposits?

Match it to sales and returns first. Bank deposits have fees taken out and arrive on other days, so check them separately.

### Does GST Pro update Tally automatically when an order changes?

The import is something you start from Tally. If an order changes after you’ve imported it, load it again with **Single Loader** and check the vouchers for that order.

### Can I just adjust the difference with a journal entry?

Not before you know what it is. A gap can hide a missing credit note, and that affects your GST. Ask your accountant about any small difference that’s left.

### Shopify and Tally differ by a few rupees. Is that a problem?

It’s often rounding of tax on each line. If it grows with each order, look for a wrong rate or HSN code instead.

**Related:** [Connect GST Pro to Tally and Import Shopify Sales](/blog/gst-pro-tally-integration) · [GST Journal Entries for Shopify Sales and Refunds](/blog/gst-journal-entries-shopify) · [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel)
