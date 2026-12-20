---
title: "Credit Note E-Invoice Errors: 2305, 2189 and No HSN"
description: "Credit note e-invoice error on a Shopify refund? What IRP codes 2305 and 2189 mean, why a custom refund can lack an HSN, and how to fix each one in GST Pro."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "E-Invoicing", "Credit Notes", "Troubleshooting"]
keywords: ["credit note e-invoice error", "irp error 2305", "irp error 2189", "credit note irn hsn missing"]
readingTime: "7 min read"
cover:
    url: "/blog/credit-note-e-invoice-errors.webp"
    alt: "Poster reading “Credit note rejected?” beside a checklist: 2305 – too old; 2189 – totals differ; no HSN – custom refund; fix – before you push"
---

A credit note e-invoice error usually comes down to one of three things: the credit note is too old to report (2305), its total doesn’t add up (2189), or a line has no HSN code. The last two can often be corrected and pushed again. The first can’t be fixed by retrying, so it needs your CA.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) pushes credit notes for refunded B2B orders to the government’s Invoice Registration Portal (IRP). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/), the [e-invoice portal’s error list](https://einvoice1.gst.gov.in/others/geterrorcodes/INV) and [Shopify’s refund help](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru now e-invoices its wholesale orders. At the end of the quarter she had three credit notes stuck. A hotel had returned bed linen in October, but nobody pushed the credit note until December. A boutique had been refunded a typed-in amount for faded kurtas. A third note, for a part-returned order, was rejected because the totals didn’t match.

## Which credit note e-invoice error do you have?

| What you see | What it means | First thing to do |
| --- | --- | --- |
| **2305**: IRN cannot be generated with document date prior to a set number of days | The document is past the reporting window | Stop retrying; speak to your CA |
| **2189**: Total Invoice Value is not matching with calculated value | The total differs from the items, charges and discount added up | Check the value details and the refund |
| **The portal needs 6 or 8 digit HSN or SAC codes** (GST Pro’s message) | A line’s HSN is too short for the portal | Correct it under **Edit HSN & GST** |
| No HSN on the line at all | The product or the refund line has no code | Add the code, or look at how the refund was made |

The app may word the portal’s codes slightly differently. For rejected sales invoices, see [GST Pro e-invoice errors](/blog/gst-pro-e-invoice-errors).

## Error 2305: the credit note is older than 30 days

The portal’s text for 2305 says an IRN can’t be generated for a document dated before a set number of days from today, “for suppliers with turnover above” a set limit.

Both numbers come from a GSTN advisory, reprinted in the [GST Council’s November 2024 newsletter](https://gstcouncil.gov.in/sites/default/files/2025-01/november_2024_newsletter.pdf):

- **Who:** taxpayers with an aggregate annual turnover (AATO) of ₹10 crore and above.
- **Since when:** April 1, 2025.
- **What:** invoices, credit notes and debit notes that need an IRN.
- **How long:** 30 days. A document dated April 1 can’t be reported after April 30.

Below ₹10 crore, the advisory says there is no such restriction “as of now”.

The clock runs on the date of the document being reported. A credit note issued today against a four-month-old invoice isn’t late just because the invoice is old.

**What to do:**

1. In GST Pro, open the credit note from **B2B & e-Invoicing → Credit Notes** and check the document date in step 1, **Verify details**.
2. If it’s past 30 days, don’t keep pushing it. The result won’t change.
3. Don’t change the date just to get it through. The date decides which month’s return the credit note belongs in.
4. Give your CA the credit note, the original invoice and its IRN, and the refund date.

Your CA needs to settle two separate points:

- **The return.** [Section 34(2) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) says a credit note is declared in the return for the month it’s issued, and no later than November 30 after the financial year of the supply, or the annual return date if earlier. The portal’s [GSTR-1 guide](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) lets you add a note to a registered buyer by hand in table **9B**.
- **The missing IRN.** The advisory doesn’t say how to treat a note that missed the window. Adding it to GSTR-1 doesn’t give it an IRN, so ask whether the note stands as it is or a different document is needed.

## Error 2189: the total doesn’t match

The portal adds up the item values, adds other charges and subtracts the discount. If your total is more than ₹1 away from that, it returns 2189.

Example: a credit note has one line of ₹1,000 plus ₹50 GST. The portal expects a total of ₹1,050. If the note says ₹1,000 because ₹50 was held back as a fee, it fails.

Refunds where the money doesn’t equal the items are the ones to look at first:

- The **Refund amount** was edited by hand. Shopify lets you [change it](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders), for example to keep a restocking fee.
- Shipping was refunded along with the items, or left out.
- The order had several refunds. GST Pro makes [one credit note covering all the refunds on an order](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443).

**What to do:**

1. Compare the value details in step 1 with the refund on the Shopify order.
2. If an HSN or rate is wrong, correct it under **Edit HSN & GST** and push again.
3. If the lines look right and the total still doesn’t, send GST Pro support the order number. Don’t issue a second refund to make the numbers meet: Shopify says a refund can’t be cancelled or reversed once you start it.

If you keep fees on returns, read [GST on cancellation and restocking fees](/blog/gst-on-cancellation-restocking-fees).

## No HSN: refunds typed in as an amount

The IRP’s [invoice schema](https://einv-apisandbox.nic.in/version1.03/generate-irn.html) lists the HSN code as required on every item. A refund of “₹500 for the trouble” isn’t tied to a product, so there may be no HSN to send. GST Pro’s docs don’t describe this case.

**Fix it in this order:**

1. **Product returned, HSN missing.** Set the code on the product, or use **Edit HSN & GST** in step 1. The [e-invoice guide](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1) asks for 6 or 8 digits.
2. **Amount refunded with no item chosen.** See whether step 1 gives you a line to correct. If not, ask your CA which supply the money relates to, and GST Pro support how to issue the note.
3. **Goodwill payment.** Ask your CA whether it needs a GST credit note at all. Section 34(1) covers specific grounds, such as returned or deficient goods, or too much tax charged.

**Next time, refund by line item.** On Shopify’s refund page, enter the quantity of each item being refunded. If the customer keeps the item and you’re giving part of the price back, Shopify also lets you apply a discount to that line before refunding. Either way, the refund stays attached to a product.

## Before you push any credit note

1. **Check the invoice has an IRN.** GST Pro’s docs say to generate the order’s e-invoice before you issue the credit note.
2. **Check whether you can still cancel.** Within 24 hours of generating the e-invoice, you can cancel it instead.
3. **Refund in Shopify,** by line item.
4. **Go to B2B & e-Invoicing → Credit Notes** and click **Generate Credit Note**.
5. **Verify, preview and push** the same day.

The [automatic e-invoice setting](/blog/gst-pro-e-invoice-setup) is described only for new B2B invoices, so don’t count on it for credit notes.

## How Ananya handles it now

The boutique’s refund was for faded kurtas, so her CA tied it to that product line and GST Pro support helped with the note. The part-return had a courier fee held back by hand, which explained the gap. The hotel’s October note went to her CA, because her turnover is above ₹10 crore and the window had closed.

Now her team refunds by line item and pushes the credit note the same day. Every Friday someone opens the **Credit Notes** tab and clears whatever is pending.

## FAQ

### Does the 30-day limit apply to credit notes too?

Yes. The advisory names invoices, credit notes and debit notes, for taxpayers with an AATO of ₹10 crore and above.

### My original invoice is three months old. Can I still make a credit note IRN?

The limit is on the date of the document you’re reporting, so a newly issued credit note isn’t late because of the invoice’s age. Section 34’s November 30 deadline still applies.

### What does error 2189 mean on a credit note?

The total on the note differs by more than ₹1 from the portal’s own sum of items plus charges minus discount. Check for an edited refund amount, a fee or shipping.

### Can I report the credit note in GSTR-1 without an IRN?

The portal lets you add notes by hand in table 9B. Whether a note that needed an IRN is valid without one is a question for your CA.

### Do refunds to ordinary customers need an e-invoice credit note?

No. E-invoicing doesn’t cover B2C invoices, so this applies to your B2B orders. See [who needs e-invoicing](/blog/gst-pro-e-invoice-setup).

**Related:** [GST Pro E-Invoice Errors: HSN Rejected and More](/blog/gst-pro-e-invoice-errors) · [Credit Notes for Shopify Refunds in GST Pro](/blog/gst-pro-credit-notes-refunds) · [E-Invoice Error 1015: Create an API User per GSTIN](/blog/e-invoice-api-user-gstin) · [When Your Store Crosses ₹5 Crore: GST Changes](/blog/crossing-5-crore-gst-shopify)
