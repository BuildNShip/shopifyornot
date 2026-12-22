---
title: "Charged Too Much GST? Section 76 Explained"
description: "Excess GST collected from customers? Section 76 says it must reach the government. Here’s how to refund buyers with credit notes, or pay it over, the right way."
date: "2026-12-09"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Credit Notes", "GST Pro"]
keywords: ["excess gst collected", "gst charged wrongly refund", "section 76 gst", "wrong gst rate charged to customer"]
readingTime: "8 min read"
cover:
    url: "/blog/charged-too-much-gst-section-76.webp"
    alt: "Poster-style cover: “Charged too much?” beside a Rs 1,000 T-shirt billed Rs 180 GST when Rs 50 was due, with the excess to pay over or refund"
---

For two weeks in October, Ananya’s new T-shirts were billed at 18% GST instead of 5%, and she only noticed in December. Excess GST collected from customers doesn’t become the seller’s money, and it can’t quietly be reported at the lower rate either: Section 76 of the CGST Act says any amount collected as tax goes to the government. Her real choice is between paying it all over and giving the excess back to customers properly.

**Rules checked against CBIC and GST portal sources on December 9, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao sells cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. In October 2026 she launched a T-shirt range priced well under ₹2,500, which puts it in the 5% slab for apparel under [Notification 9/2025–Central Tax (Rate)](https://taxinformation.cbic.gov.in/view-pdf/1010436/ENG/Notifications). During setup, the range went into the wrong tax group, and for two weeks checkout charged 18% and the invoices showed 18%. Her CA reported October’s sales as invoiced and paid the tax.

When she spotted it, her bookkeeper asked two questions. Since the law only wanted 5%, can the store keep the extra? And if not, could they report those sales at 5% and pay less?

## What does Section 76 say?

[Section 76(1) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter15/section76_v1.00.html) says every person who has collected from any other person any amount as representing the tax, and hasn’t paid it to the government, must pay it to the government forthwith. That applies whether or not the supplies were taxable at all, and it overrides anything to the contrary elsewhere.

If you don’t:

| Sub-section | What it says |
| --- | --- |
| 76(2) | The officer can issue a notice asking why the amount shouldn’t be paid, **and why a penalty equal to that amount** shouldn’t be imposed. |
| 76(4) | Interest at the [section 50](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section50_v1.00.html) rate runs from the date the amount was collected to the date it is paid. |
| 76(9)–(10) | What’s paid is adjusted against the tax actually payable on those supplies. Any surplus is credited to the Consumer Welfare Fund or refunded to the person who bore the incidence. |
| 76(11) | That person may apply for the refund under section 54. |

So neither idea works. The store can’t keep the extra, and reporting at 5% after collecting 18% is exactly the gap Section 76 targets.

## How much did Saanjh over-collect?

Example: 100 T-shirts at a taxable value of ₹1,000 each.

| | Per T-shirt | 100 T-shirts |
| --- | --- | --- |
| GST charged at 18% | ₹180 | ₹18,000 |
| GST payable at 5% | ₹50 | ₹5,000 |
| **Excess collected** | **₹130** | **₹13,000** |

Her CA already paid the full ₹18,000, so Saanjh is clear under Section 76. The question is whose ₹13,000 it is.

## Can she refund the customers instead?

Yes, and this is the clean fix. [Section 34(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) lets a supplier issue a credit note where the tax charged in an invoice “is found to exceed” the tax payable on that supply. The steps:

1. **Refund the excess** to each customer: ₹130 per T-shirt in the example.
2. **Issue a credit note** against each original invoice for the excess tax.
3. **Report the credit notes** in GSTR-1, which reduces her output tax for the month they’re issued.

There is a deadline. Under Section 34(2), credit notes must be declared no later than November 30 following the end of the financial year of the supply, or the date of the annual return, whichever is earlier. For October 2026 sales, that is November 30, 2027 at the latest.

There is also a condition, added from October 1, 2025. The proviso to Section 34(2) allows no reduction in the supplier’s output tax if:

- for a **registered buyer**, the buyer hasn’t reversed the credit attributable to the credit note; or
- in **other cases**, the incidence of the tax has been passed on to any other person.

For retail customers, that second limb is why the money has to actually go back; a credit note on paper doesn’t meet it. Ask your CA how to evidence it.

## What about the B2B boutiques?

Some of the T-shirts went to her Pune boutique, which bought with its GSTIN and likely claimed the 18% as input tax credit.

Example: 20 of the 100 T-shirts went to Pune. The excess on those is 20 × ₹130 = ₹2,600 of IGST. The other 80 went to retail customers, with an excess of ₹10,400.

Ananya refunds the boutique ₹2,600 and issues a credit note. Once her CA reports it in GSTR-1, the note lands in the boutique’s [Invoice Management System](/blog/gst-invoice-management-system-ims) dashboard. If the boutique accepts it and reverses the ₹2,600 credit, her liability comes down. If it rejects the note, the reduction doesn’t stand.

## Can she just claim a refund from the government?

Not easily. Under [Section 54(8)(e)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter11/section54_v1.00.html), tax refunded by the government is paid to the applicant only if the applicant hasn’t passed on the incidence of the tax to anyone else. Otherwise it goes to the Consumer Welfare Fund. Her customers bore the ₹13,000, so a claim by Saanjh would likely fail that test. Ask your CA before trying it.

## Refunding many small retail orders

Eighty refunds of ₹130 each is real work:

- **Prepaid orders** can be refunded through Shopify.
- **Cash on delivery orders** have no card or account to send money back to, so she’ll need another route, such as a bank or UPI transfer the customer confirms. Agree the method and the records with your CA.
- **Unreachable customers.** If some can’t be refunded, those credit notes can’t reduce her tax, and that part of the excess stays paid to the government.

Paying the excess over and leaving it there is a legitimate choice. Keeping it isn’t.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but [it doesn’t issue GST-compliant invoices or file returns](https://help.shopify.com/en/manual/taxes/india-gst). The slip happened in two places, so she fixes both:

- **Checkout.** She moves the range to the right tax collection in Shopify. The [tax override settings](https://help.shopify.com/en/manual/taxes/tax-overrides) work by collection and region, and she places a test order to check the rate.
- **Refunds.** Shopify lets her [send the full or a partial payment amount back](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/refund-order), so each prepaid customer gets ₹130 per T-shirt.

In [GST Pro](https://apps.shopify.com/gst-invoice-pro), she corrects the rate behind the invoices:

- In GST Pro 2.0, the rate belongs to the HSN code. On **Products & HSN → All HSN’s**, she checks her apparel code: **GST Rate** 18, **GST rate varies with selling price** on, **Selling price threshold** 2500 and **GST Rate upto threshold** 5. The new range had landed on a flat 18% code, so she moves it to the apparel code with a collection rule. The docs say invoices and reports use the current HSN and rate, so she saves October’s invoices as issued first. On the earlier version (V1), where the menu shows **Products**, the same fix is **I sell clothes / footwear** under **Settings → Taxes** and **Min GST** set to 5 on each product. See [clothing and footwear GST by price](/blog/gst-pro-clothing-footwear-gst-slabs) and [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).
- GST Pro prepares a credit note automatically for each order she refunds in Shopify, and lists it under **Orders → Credit Notes**. She checks a few before they reach the CA. Our [revised invoice and credit note guide](/blog/revised-tax-invoice-credit-note-shopify) covers the format.
- Each month, a custom report type under **Reports & Filing**, with **Refund report** as its category, lists the refunds for the date range, next to the **GSTR-1 Full Report**. See [GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports).

GST Pro doesn’t file returns; her CA does.

Whenever you change a product’s rate, test one order at checkout and read one invoice before the range goes live: two weeks of a wrong rate takes months to unwind.

## Good to know

- **The opposite mistake** (charging 5% where 18% was due) means paying the shortfall yourself, with interest. See [paying a shortfall with DRC-03](/blog/drc-03-voluntary-gst-payment).
- **Tax-inclusive prices.** If your prices include GST, the customer paid the same total and the wrong rate only changed the split between value and tax. Section 76 still covers what the invoice shows as tax collected, but the fix looks different; ask your CA.
- **Reporting errors aren’t the same thing.** If the invoices were right but GSTR-1 was wrong, that’s an amendment. See [fixing a GSTR-1 mistake](/blog/amend-gstr-1-gstr-1a).
- **Rate changes.** Our [GST 2.0 rate changes guide](/blog/gst-rate-changes-2025-shopify) covers updating checkout and invoices together.

## FAQ

### Can I keep GST I charged by mistake?

No. Section 76 requires any amount collected as tax to be paid to the government, even if it wasn’t due.

### Can I pay only the correct rate on invoices where I charged more?

Not while the customer still bears the higher tax. That invites a Section 76 notice with interest and a penalty equal to the unpaid amount.

### How do I fix excess GST charged to a customer?

Refund the excess and issue a credit note under Section 34, declared by November 30 after the financial year ends or the annual return, whichever is earlier.

### What if my B2B buyer already claimed the higher credit?

Your liability comes down only once the buyer reverses the credit linked to your credit note, which they do through IMS.

### Can I apply to the government for a refund of the excess?

Only if you haven’t passed the tax on to customers; otherwise it goes to the Consumer Welfare Fund. Check with your CA.

**Related:** [Revised Tax Invoice and Credit Notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify) · [Paying a GST Shortfall Voluntarily With DRC-03](/blog/drc-03-voluntary-gst-payment) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
