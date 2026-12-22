---
title: "Download Your E-Invoice List and Match It to GSTR-1"
description: "E-invoice list download, two ways: the List of IRNs Excel on the e-invoice portal and the e-invoice Excel on GSTR-1. Then match both to your sales with a checklist."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["E-Invoicing", "GSTR-1", "IRN", "Reconciliation", "GST Pro"]
keywords: ["e-invoice list download", "list of irns excel", "e-invoice gstr-1 auto-population", "download details from e-invoice excel"]
readingTime: "6 min read"
cover:
    url: "/blog/e-invoice-irn-list-gstr1-match.webp"
    alt: "Poster reading “E-invoice list vs GSTR-1” beside a checklist: your sales – invoice list; e-invoice portal – List of IRNs; GSTR-1 – e-invoice Excel; match on – number + GSTIN"
---

For an e-invoice list download, you have two official files. The **List of IRNs** tab on the e-invoice portal gives a month’s IRNs in Excel, active and cancelled, and the **Download details from e-invoices (Excel)** button on your GSTR-1 shows which of them reached GSTR-1 and which failed.

Put both beside your own sales register and every B2B invoice should line up three ways before you file.

**Steps checked against GSTN’s e-invoice guides on December 22, 2026:** [Download e-Invoice FAQs and manual](https://tutorial.gst.gov.in/downloads/news/e-invoice_json_download_functionality.pdf), [Auto-population of e-invoice details into GSTR-1](https://tutorial.gst.gov.in/downloads/news/E-invoice_to_GSTR1.pdf) and [GSTN’s GSTR-1 advisory](https://tutorial.gst.gov.in/downloads/E-invoice_Advisory_GSTR-1_v3.pdf).

## A month-end that didn’t add up

*Rohit is a fictional composite, not a real client: we made him up to show a problem many Indian B2B stores on Shopify run into.*

Rohit sells block-print fabric from Jaipur to boutiques, almost all B2B with the buyer’s GSTIN on the invoice. Before filing GSTR-1, his CA wanted to know whether every invoice had an IRN and every IRN was in the return. Rohit had invoices in Shopify and IRNs on the portal, but nothing joining them.

## Where to download the e-invoice list

The two files answer different questions, so you need both.

| | List of IRNs (e-invoice portal) | E-invoice Excel (GSTR-1 dashboard) |
| --- | --- | --- |
| Answers | Which IRNs exist for this GSTIN? | Which IRNs reached my GSTR-1? |
| Covers | One month, active and cancelled IRNs | One tax period, by document date, including cancelled |
| Where | Services > E-Invoice > Download E-Invoice | Returns Dashboard > period > GSTR-1 > Prepare Online |
| How long it stays | Files stay in Download History for two days | Last five downloads listed in e-invoice download history |

### The List of IRNs Excel

1. Log in to the GST portal and go to **Services > E-Invoice > Download E-Invoice**, or log in at [einvoice.gst.gov.in](https://einvoice.gst.gov.in) with your GST portal credentials.
2. Stay on the **Generated** tab. (**Received** is for e-invoices your suppliers issued to you.)
3. Open **List of IRNs**, choose the **Financial Year** and **Month**, and click **DOWNLOAD E-INVOICE (Excel)**.
4. The request is queued. Open **DOWNLOAD HISTORY**, refresh until the file is ready, and download it.
5. Save it straight away. GSTN’s FAQ says files stay in Download History for two days, after which you generate them again.

The **For Period** tab gives the signed JSONs in bulk, available for six months from the IRN date.

### The e-invoice Excel on GSTR-1

1. Go to **Returns Dashboard**, pick the period, and open **Prepare Online** under GSTR-1.
2. Click **Download details from e-invoices (Excel)** at the bottom of the page.
3. Up to 500 records download straight away. With more, the file appears under **e-invoice download history**, which keeps your last five.

The file lists every document reported on the IRP for that period with these columns: IRN, IRN date, e-invoice status (**Valid** or **Cancelled**), the date it was auto-populated or deleted, the auto-population status (**Auto-populated**, **Deleted**, **Auto-population failed** or **Deletion failed**) and an error description.

## How e-invoices reach GSTR-1

Knowing the rules explains most mismatches. From GSTN’s guide:

- **Two-day lag.** Documents reported on the IRP reach the GST system two days after generation, and show as **Saved** records with **Source** set to e-invoice.
- **Document date decides the period.** An invoice dated November 30 but reported on December 4 lands in November’s GSTR-1.
- **Filed period, no auto-population.** If you report after filing GSTR-1 for that period, the invoice is not added to any later GSTR-1. It still appears in that period’s Excel.
- **Manual entries win.** If you typed the invoice into GSTR-1 before reporting it, your entry isn’t overwritten, and the Excel says so against that document.
- **Editing clears the link.** Edit an auto-populated row and its Source, IRN and IRN date fields are cleared. The Excel keeps the IRP version, so GSTN warns it no longer works for reconciliation once you change those rows.
- **Cancelled IRNs are removed.** A cancelled document is deleted from GSTR-1 and its status in the Excel changes from Valid to Cancelled.
- **Which tables.** B2B (4A, 4B), exports (6A), credit and debit notes (9B) and the HSN summary (12). B2C sales in table 7 are not auto-populated, so they never appear in these files.

## Columns for your matching sheet

One row per invoice or credit note from your own records, then look each up in the two downloads. Our [GSTR-1 reconciliation guide](/blog/reconcile-shopify-gstr1-excel) covers the Shopify side.

| Column | Comes from |
| --- | --- |
| Invoice or credit note number | Your invoice app or sales register |
| Document date | Your invoice app |
| Buyer GSTIN | Your invoice app |
| Taxable value and tax | Your invoice app |
| IRN and IRN status | List of IRNs Excel |
| GSTR-1 status and error | GSTR-1 e-invoice Excel |
| Action | You |

Match on document number plus buyer GSTIN, not on value. Two boutiques can buy the same bale on the same day.

## Matching checklist

| What you see | Usually means | What to do |
| --- | --- | --- |
| Invoice in your records, no IRN | It was never reported | Generate the e-invoice, then check which GSTR-1 period it falls in |
| IRN in the portal list, not in your records | A test, a duplicate, or an invoice raised outside Shopify | Find the source document before filing |
| IRN valid, status **Auto-population failed** | The error column gives the reason | Fix the cause or add the invoice to GSTR-1 yourself, with your CA |
| IRN reported after GSTR-1 was filed | Not auto-populated anywhere | Ask your CA about adding it through [GSTR-1A or a later return](/blog/amend-gstr-1-gstr-1a) |
| IRN status **Cancelled** but the sale stands | Cancelled by mistake | Ask your CA how to re-issue the invoice |
| Refund in Shopify, no credit note IRN | The credit note wasn’t reported | Raise it against the original e-invoice |
| Row edited in GSTR-1 | IRN fields cleared | Keep a note of why, for your file |
| Values differ between your sheet and GSTR-1 | GSTR-1 shows rate-level totals | Compare tax per rate, not line by line |

The last row matters: GSTN says item-level details are aggregated at rate level when they’re auto-populated, so a five-line invoice can show as one or two rows in GSTR-1.

## Where GST Pro fits

If you raise e-invoices with [GST Pro](https://apps.shopify.com/gst-invoice-pro), the **Orders** tab on **B2B & e-Invoicing** already shows each B2B order’s status: **Pending**, its IRN, or **Failed**. That’s the fastest way to find invoices with no IRN before you download anything. GST Pro’s [GSTR-1 B2B report](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0) gives you the invoice and credit note columns for your matching sheet. We build GST Pro, and it’s the GST app we use on our clients’ Indian stores.

GST Pro’s [e-invoice guide](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1) says an e-invoice can be cancelled within 24 hours of generating it, and after that you issue a credit note instead. So a mistake found at month-end is a credit note, not a cancellation.

## Rohit’s monthly routine

Early each month he downloads both files for the month just ended, pastes them into his sheet and sorts by Action. Usually only a few rows need work, such as a credit note never reported, and he fixes those before his CA files.

Take the gaps to your CA with three questions: which failed invoices to add to GSTR-1 by hand, how to show an invoice reported after filing, and whether a rate-level difference is rounding or a real gap. GSTN’s files help you check; your CA decides the treatment.

## FAQ

### Why is my e-invoice not showing in GSTR-1?

Check three things: two days have passed since the IRN was generated, you’re looking at the period of the document date, and GSTR-1 for that period wasn’t already filed. If all three hold, the GSTR-1 e-invoice Excel shows the status and the error.

### Does the e-invoice list include B2C invoices?

No. E-invoicing covers B2B invoices, exports and notes against them, and B2C sales in table 7 aren’t auto-populated.

**Related:** [Verify an E-Invoice QR Code and IRN](/blog/e-invoice-qr-code-verification) · [GSTR-1 Report from Shopify: Generate It with GST Pro](/blog/gst-pro-gstr1-reports) · [How to Set Up E-Invoicing on Shopify with GST Pro](/blog/gst-pro-e-invoice-setup) · [How to Fix a Mistake in GSTR-1 After Filing](/blog/amend-gstr-1-gstr-1a)
