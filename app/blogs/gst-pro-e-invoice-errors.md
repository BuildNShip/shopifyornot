---
title: "GST Pro E-Invoice Errors: HSN Rejected and More"
description: "E-invoice rejected by the IRP? Fix invalid HSN codes, buyer GSTIN and pincode errors, duplicate IRNs and late cancellations for Shopify B2B orders in GST Pro."
date: "2026-12-11"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "E-Invoicing", "Troubleshooting", "HSN Codes"]
keywords: ["e-invoice error shopify", "hsn code rejected e-invoice", "irp error", "cancel e-invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-e-invoice-errors.webp"
    alt: "Poster-style cover: “E-invoice rejected?” beside an IRP error 2176, checks for HSN digits and the buyer’s GSTIN, and cancelling within 24 hours"
---

You clicked **Push to IRP** and the portal sent the e-invoice back: HSN “invalid”, buyer GSTIN “inactive”, IRN “duplicate”. These messages come from the government’s Invoice Registration Portal (IRP), and most point to one field you can fix in minutes. Here are the common ones, what each means, and where to fix it in [GST Pro](https://apps.shopify.com/gst-invoice-pro).

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and the [e-invoice portal’s error code list](https://einvoice1.gst.gov.in/others/geterrorcodes/INV) on December 22, 2026.**

Haven’t connected the IRP yet? Start with [how to set up e-invoicing with GST Pro](/blog/gst-pro-e-invoice-setup). This post is for when it’s set up and an order won’t go through.

## Where errors show up in GST Pro

Per GST Pro’s [e-invoice guide](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1), generating an e-invoice has three steps, and errors can appear at two of them:

- **Step 1, Verify details.** GST Pro shows errors in the seller, bill-to, item and value details before anything goes to the portal. You can edit the **Bill to** details here, click **Fetch official buyer details** to fill them from the buyer’s GSTIN, and use **Edit HSN & GST** to correct an item’s HSN code or GST rate.
- **Step 2, Preview & push to IRP.** If the portal rejects the invoice, click **Go Back & Make Changes**, fix it and push again.

Apart from the HSN length message below, GST Pro’s docs don’t list the portal’s messages. The codes and wording below are the IRP’s own, so the app may word them a little differently.

## “HSN code is invalid”

**Portal message:** *HSN code(s)-xxxx is invalid* (error 2176). Related ones: *The HSN does not belong to Goods* (3047) or *to Service* (3048).

**What it means:** the HSN on that line isn’t in the portal’s HSN master, or a goods code was sent where a service code was expected, or the other way round.

**The digit rule.** Under [Notification 78/2020–Central Tax](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf), businesses with previous-year aggregate turnover above ₹5 crore must show 6-digit HSN codes, and those up to ₹5 crore 4 digits. The [e-invoice portal](https://einvoice1.gst.gov.in/) says it will stop accepting 4-digit HSN codes from taxpayers above ₹5 crore, and asks them to report 6 digits. Since e-invoicing starts at ₹5 crore aggregate turnover (see the [setup guide](/blog/gst-pro-e-invoice-setup)), most e-invoicing stores should use 6 digits or more. GST Pro’s [e-invoice guide](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1) asks for 6 or 8 digits. A shorter code isn’t caught until you push, which then fails with *The portal needs 6 or 8 digit HSN or SAC codes*.

**Fix:**

1. For this order, go back to step 1 and use **Edit HSN & GST** on the line.
2. Check the code on the e-invoice portal under **Search → Master → HSN Codes**, or with the [GST HSN search](https://services.gst.gov.in/services/searchhsnsac).
3. Fix the product itself so the next order is right. In GST Pro 2.0, add the full code on **Products & HSN → All HSN’s**, then assign it through the product’s collection rule or a manual override. The **With Missing HSN’s** view on the **Products** tab lists products with no code at all. For many products, use a CSV: see [bulk HSN updates by CSV](/blog/bulk-update-hsn-codes-csv-shopify). On the earlier version (V1), use the **Missing HSN and GST** filter on the **Products** page.

If you’re sure a code is right and it’s still rejected, the portal says to raise it with the e-invoice helpdesk. Choosing codes: [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).

## Buyer GSTIN errors

| Portal message | Code | What it means |
| --- | --- | --- |
| *GSTIN is invalid* | 3028 | The buyer’s GSTIN doesn’t exist in the e-invoice system, usually a typo |
| *GSTIN is inactive or cancelled* | 3029 | The registration isn’t active |
| *Recipient GSTIN state code does not match with the state code passed in recipient details* | 2265 | The first two digits of the GSTIN don’t match the buyer’s state |
| *The recipient GSTIN cannot be URP* | 2212 | A B2B invoice was sent without a buyer GSTIN |

**Fix:** look the GSTIN up with the GST portal’s [taxpayer search](https://services.gst.gov.in/services/searchtp). If it’s a typo, correct it in the **Bill to** details in step 1 (or use **Fetch official buyer details**), and fix the customer record too (see [collecting GSTIN for B2B orders](/blog/gst-pro-collect-gstin-b2b)). If the address state is wrong, fix the billing state. If the buyer’s GSTIN really is cancelled, don’t push it as B2B; talk to the buyer and your CA.

To stop typos reaching orders, GST Pro can [verify GSTINs on the cart page](https://docs.gstproindia.com/docs/verify-customer-gstins-on-the-cart-page-91bc337c-ea5a-4a01-b945-e2d1c81882a8) against the GST registry.

## Seller details and login errors

- *Supplier GSTIN state code does not match with the state code passed in supplier details* (2258). The seller address doesn’t match the GSTIN’s state.
- *Invalid login credentials* (1008, 3000) or *Inactive User* (1014, GSTIN not active or not enabled for e-invoicing).

**Fix:** in **Settings → Addresses**, turn off **Override supplier address from Shopify**, then set the **GST Number** on each location and check its State. On the earlier version (V1), tick **Use supplier address from Shopify** under **Settings → General** instead. For credentials, open **Settings → Integrations → E-Invoicing**. If the GSTIN shows **Not connected**, click **Connect**, enter the API username and password and click **Save and Validate**. For a connected GSTIN, **Test** checks the saved credentials and **⋮ → Edit** changes them. Selling from more than one state? See [multiple GSTINs on one Shopify store](/blog/multiple-gstin-shopify-store).

For “Invalid GSTIN for this user”, [create a separate API user for each GSTIN](/blog/e-invoice-api-user-gstin).

## Pincode errors

*Recipient pincode is not provided* (2244), *Pincode does not exists* (3038, 3040) or *does not belong to the state* (3039, 3041). Correct the pincode or state in the **Bill to** details in step 1; for the shipping address, fix it on the Shopify order.

## Totals don’t match

- *Total Invoice Value is not matching with calculated value* (2189). The portal adds up item values plus other charges minus discount, and allows a difference of ±₹1.
- *TotAmt value should be equal to (Qty \* UnitPrice)* (2192).

GST Pro’s docs don’t cover this error. Check the value details in step 1, then contact GST Pro support with the order number rather than editing amounts by hand. If the invoice itself doesn’t match the order, see [why a GST invoice doesn’t match the Shopify order](/blog/gst-invoice-not-matching-shopify-order).

## “Duplicate IRN”

- *Duplicate IRN* (2150). This document number already has an IRN.
- *IRN is already generated and is cancelled for this Document number* (2278). After an IRN is cancelled, the portal won’t issue a new one for the same number.

**Fix:** for 2150, the e-invoice usually already exists, for example after a second push. Check the order on the **B2B & e-Invoicing** page for an IRN before trying again. For 2278, don’t renumber invoices on your own; ask your CA and GST Pro support how to re-issue it.

## Date errors

*The document date should not be future date* (2163, 2307), or *IRN cannot be generated with document date prior to … days from today* (2305). The second is the reporting time limit for larger businesses, covered in the [e-invoice setup guide](/blog/gst-pro-e-invoice-setup). Turn on **Automatically generate e-invoices** so new orders don’t wait until month-end.

Credit notes have their own version of this problem: see [credit note e-invoice errors](/blog/credit-note-e-invoice-errors).

## Cancelling an e-invoice

In GST Pro, you can cancel an e-invoice **within 24 hours** of generating it: open the **⋮** menu on the order and choose **Cancel**. After 24 hours, GST Pro’s docs say to issue a credit note instead, from the **Credit Notes** tab on **B2B & e-Invoicing**.

The GST portal’s [e-invoice FAQ](https://tutorial.gst.gov.in/downloads/finalpublishingeinvoicewithfaqsforportal.pdf) says the same: cancellation has to be reported to the IRP within 24 hours and isn’t possible there after that. Amendments to an e-invoice are made on the GST portal, not the IRP.

Portal errors you may hit when cancelling:

- *The allowed cancellation time limit is crossed* (2270). Past the window: use a credit note. See [credit notes and refunds in GST Pro](/blog/gst-pro-credit-notes-refunds).
- *This IRN cannot be cancelled because e-way bill has been generated* (2230). Cancel the e-way bill first, then the IRN. GST Pro’s [e-way bill page](https://docs.gstproindia.com/docs/generate-e-way-bills-from-orders-dfbdcf2c-d1e0-4cba-a142-33ea57c577f1) says cancelling a bill is done on the e-way bill portal for now. More in [e-way bills with GST Pro](/blog/gst-pro-e-way-bill-shopify).

Rejected over a long name, a quote mark or a service line? See [e-invoice product description errors](/blog/e-invoice-product-name-too-long).

## FAQ

### HSN code rejected in e-invoice but it’s correct, what to do?

Check it under Search → Master → HSN Codes on the e-invoice portal. GST Pro needs a 6- or 8-digit code for e-invoices. If it’s listed and still rejected, the portal asks you to report it to the e-invoice helpdesk.

### Can I cancel an e-invoice after 24 hours?

No. Neither GST Pro nor the IRP can cancel it after 24 hours. Issue a credit note from the Credit Notes tab instead.

### Why is it saying duplicate IRN?

That document number already has an IRN, often from a second push. Check the order for an existing IRN before trying again.

### Can I reuse the invoice number of a cancelled e-invoice?

The IRP won’t generate a new IRN for a number whose IRN was cancelled (error 2278). Check with your CA and GST Pro support before re-issuing.
