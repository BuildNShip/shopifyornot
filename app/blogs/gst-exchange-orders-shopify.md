---
title: "GST on Exchange Orders: Invoice and Credit Note"
description: "GST on exchange orders in Shopify: what happens to the invoice on a size or product swap, when a credit note is needed, and how GSTR-1 shows the exchange."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Exchanges", "Credit Notes", "Shopify India"]
keywords: ["gst on exchange orders", "exchange order gst invoice", "credit note for exchange", "shopify exchange gst"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-exchange-orders-shopify.webp"
    alt: "Poster reading “GST on exchanges” beside a checklist: returned – credit note; new item – taxed; price gap – pay or refund; GSTR-1 – check both"
---

GST on exchange orders is usually handled as two steps: the returned item is reversed with a credit note, and the new item is a fresh supply with its own tax. On Shopify both items sit on the same order, so you choose whether the invoice shows only the new item or both. Agree the method with your CA and use it every time, because GST law has no separate rule for exchanges.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) has one setting that controls this. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/), [Shopify’s returns and exchanges help](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns) and [section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru changed its kurta sizing in November, and exchanges jumped. One customer swapped an M for an L at the same price. Another sent back a ₹1,000 T-shirt set and took a ₹1,400 kurta. Both original orders were from October, and October’s GSTR-1 was already filed. Her bookkeeper printed the first invoice again and it listed only the L. Where had the M gone, and did November need a credit note?

## What GST law says about an exchange

The CGST Act doesn’t mention exchanges by name. Two sections cover the two halves:

- **The item coming back.** [Section 34(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) lets you issue a credit note when goods are returned by the recipient. It must point to the original invoice’s number and date, under [Rule 53(1A)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule53_v1.00.html).
- **The item going out.** [Section 31(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) asks for a tax invoice before or at the time goods are removed for supply.

That’s why many accountants prefer a credit note plus a new invoice. A free replacement for a **defective** item under warranty is different: see [GST on free replacements](/blog/gst-free-replacement-defective-goods).

## How Shopify records the swap

There are two ways to swap an item, depending on whether it has shipped.

| | Already shipped | Not shipped yet |
| --- | --- | --- |
| **Use** | A return with an exchange item | Edit the order |
| **On the order** | Returned item and new item | The old item is removed and the new one added |
| **GST question** | Credit note for the returned item? | Has the invoice already gone out? |

For an unshipped order, follow [editing an order after the GST invoice](/blog/edit-shopify-order-after-gst-invoice). For a shipped one, [Shopify’s steps](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns) are:

1. In **Orders**, open the order and click **Return**.
2. Enter the quantity coming back and the reason, such as **Too small**.
3. Under **Exchange items**, click **Products** and add the new item.
4. Create the return. When the parcel arrives, click **Process return**.
5. Refund the customer, collect the balance, or do neither if the values match.
6. Fulfil the exchange item.

Two Shopify limits affect GST. You can’t add a **custom item** as an exchange item. And if the shipping address has changed, the new item is taxed on the current address, so a move to another State can switch CGST + SGST to IGST.

## Choose what the invoice shows

In GST Pro, go to **Settings → Taxes**, find **Show returned line items on invoice**, choose on or off, and click **Save**. The [exchange orders doc](https://docs.gstproindia.com/docs/exchange-orders-32206f1e-9ccd-4adc-b8e2-3274b51a01d6) describes each choice:

| Setting | Invoice and reports | Credit note for the returned item |
| --- | --- | --- |
| **Off** (default) | Only the new item | No |
| **On** | Both the returned and the new item | Yes |

**Leave it off** if you want the invoice to show only the final sale. GST Pro’s docs say this suits most stores.

**Turn it on** if your CA wants the return recorded as a credit note and the replacement as a fresh supply.

Two things to know before you switch:

- **It changes past orders too.** Earlier exchange orders will look different in any report you generate afterwards. Pick one and keep it for the whole financial year.
- **It’s the same Shopify order.** GST Pro’s docs don’t describe a separate invoice number for the exchange item. If your CA wants a new invoice with its own number, one option is to refund the return and create a new order for the replacement.

## Worked examples

These use an illustrative 5% GST rate. Use the rates on your own invoices.

| Swap | Returned item reversed | New item taxed | Money |
| --- | --- | --- | --- |
| M kurta to L, both ₹1,200 | ₹1,200 + ₹60 | ₹1,200 + ₹60 | Nothing due |
| ₹1,000 set to ₹1,400 kurta | ₹1,000 + ₹50 | ₹1,400 + ₹70 | Customer pays ₹420 |
| ₹1,400 kurta to ₹1,000 set | ₹1,400 + ₹70 | ₹1,000 + ₹50 | You refund ₹420 |

Watch for two traps:

- **A different rate.** Clothing and footwear rates depend on price, so a swap to a costlier item can change the rate, not only the amount. See [clothing and footwear GST by price](/blog/gst-pro-clothing-footwear-gst-slabs).
- **A refund of the difference.** Once Shopify shows the order as **Partially refunded**, GST Pro [prepares a credit note](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443) for the refunded amount, whichever way the setting is. Check that the invoice and credit note together equal what the customer finally paid, and that the difference isn’t taken off twice.

## What happens in GSTR-1

**Same month.** If the sale and the exchange fall in one month and you haven’t filed, both methods should leave you with the tax on what the customer kept. Compare the report with your Shopify total before filing.

**Different months.** This is where the method matters. Under section 34(2), a credit note is declared in the return for the month you issue it, so an October return filed with the M doesn’t have to change. November carries the credit note and the new supply.

With the setting off, there’s no credit note for the returned item. If you regenerate October’s report after the exchange, it may no longer match what you filed. Keep a copy of every report you file from, and ask your CA how to record the swap.

**Where it goes:**

- **Buyer with a GSTIN:** the credit note goes in table 9B, as a registered (CDNR) note.
- **Most B2C orders:** there’s no credit note table for small B2C sales, so refunds are netted into the B2C Small figures.

Credit notes also have a last date: November 30 after the financial year of the sale, or your annual return date if that’s earlier.

## B2B exchanges with an e-invoice

Swapping an item in Shopify doesn’t change an invoice already registered on the government portal. GST Pro lets you cancel an e-invoice within 24 hours of generating it. After that, the returned item needs a credit note that’s registered too. Ask your CA whether to put the replacement on a fresh order, so it can have its own e-invoice. See [credit notes for Shopify refunds](/blog/gst-pro-credit-notes-refunds).

## Test it before you rely on it

1. Fulfil a test order, then return one item and exchange it for one at a different price.
2. Print the invoice in GST Pro with the setting off, then on.
3. Check **Orders → Credit Notes** and the month’s report each time.
4. Send both versions to your CA and ask which one to use.

## How Ananya handles it now

The M had been hidden because the setting was off. Her CA preferred a visible trail across months, so she turned on **Show returned line items on invoice**. Both October orders now show the returned item, the new one and a credit note, which went into November’s figures.

She agreed to keep it that way until March 31. Her team also asks for a reason on every return, because a wrong size is an exchange and a dye defect is a replacement, and the two are treated differently.

## FAQ

### Do I need a credit note for a size exchange at the same price?

Many CAs prefer one, because goods were returned and section 34(1) allows it. No money moves, so in GST Pro you need **Show returned line items on invoice** turned on to get it.

### Why is the returned item missing from my GST invoice?

GST Pro hides items returned in an exchange by default. Turn on the setting under **Settings → Taxes** to show them.

### Is GST charged only on the price difference?

The customer pays only the difference. In your records, the full tax on the returned item is reversed and the new item is taxed in full, which comes to the same net amount when the rates match.

### What if the original sale was last month and already filed?

A credit note goes in the month you issue it, so you don’t reopen the filed return for it.

**Related:** [GST on Free Replacements for Defective Goods](/blog/gst-free-replacement-defective-goods) · [Edited a Shopify Order After the GST Invoice?](/blog/edit-shopify-order-after-gst-invoice) · [Credit Notes for Shopify Refunds in GST Pro](/blog/gst-pro-credit-notes-refunds) · [Revised Tax Invoice and Credit Notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify)
