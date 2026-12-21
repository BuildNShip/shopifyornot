---
title: "GST on Payment Gateway Fees for Shopify Stores"
description: "GST on payment gateway charges applies to the gateway’s fee, not your customer’s payment. The rate, input tax credit, COD fees and TCS for Shopify sellers."
date: "2026-12-08"
updated: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Payment Gateways", "GST Pro"]
keywords: ["gst on payment gateway charges", "gst on online payment", "shopify payments gst india", "input tax credit on gateway fees"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-on-payment-gateway-charges-shopify.webp"
    alt: "Poster-style cover: how a payment gateway fee carries GST and input tax credit"
---

Ananya’s gateway settlements kept landing short of her order totals, and the statement listed GST on fees she hadn’t expected. GST on payment gateway charges applies to the fee the gateway takes from you, not to the money your customer pays. You charge GST on your sale as usual; the gateway charges GST on its service to you, and if you’re registered you can usually claim that back as input tax credit.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Bengaluru Shopify store selling cotton kurtas, T-shirts and bed linen. Most of her orders are prepaid through her payment gateway. When her bookkeeper matched a month’s settlements to orders, every payout was a little less than the order total, and the gateway’s statement showed GST on its fees.

That raised two questions. Is that GST just a cost, or can she claim it? And the fee she adds to cash-on-delivery orders: does she charge GST on it?

## Is GST charged on her customers’ online payments?

Not on the payment itself. When a customer pays ₹1,000 for a kurta, that ₹1,000 is the price of the goods. Under [Section 15(1) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html), the value of your supply is the price actually paid or payable, so your GST is worked out on the sale. The way the money travels doesn’t add a second tax.

What carries GST is the gateway’s **service** to you: processing the payment and settling it to your bank. That’s a separate supply, from the gateway to your business, and the gateway charges GST on its fee. That explains the line on Ananya’s statement.

The fee also doesn’t reduce your own taxable value. If the gateway keeps ₹20 of a ₹1,000 payment, you still charge GST on the full sale.

## What rate is the GST on her gateway fees?

Payment processing falls under financial and related services (heading 9971). [Notification 11/2017-Central Tax (Rate)](https://cbic-gst.gov.in/hindi/pdf/central-tax-rate/Notification11-CGST.pdf) puts financial and related services not listed elsewhere at **9% CGST plus 9% SGST, or 18% IGST**. The government’s [FAQs on the September 2025 rate changes](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202593627501.pdf) don’t list a change for these services.

Your gateway’s tax invoice is the final word on what was charged. Ananya checks hers each month, and asks her CA if a rate on it looks wrong.

**Shopify Payments in India.** Shopify’s help center doesn’t list India among the [countries where Shopify Payments is available](https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries), so Indian stores use a third-party payment provider. The GST on fees comes from that provider.

## Can she claim it as input tax credit?

Usually yes, since the fee is a business expense. [Section 16(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) sets the conditions. In plain terms:

1. **You hold a tax invoice** from the gateway. For it to be a B2B invoice in your name, the gateway needs your GSTIN, so add it in your gateway account.
2. **The invoice appears in your GSTR-2B.** [Rule 36(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule36_v1.00.html) allows credit only for invoices the supplier has reported in GSTR-1 and that reach you in GSTR-2B.
3. **You received the service**, the gateway has paid the tax, and you’ve filed your return.

If the gateway’s invoice is missing from your GSTR-2B, ask the gateway to check how it reported it before you claim.

**Deadline:** under [Section 16(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html), you can’t take credit on an invoice after November 30 following the end of the financial year, or after you file the annual return, whichever is earlier.

### Example: one ₹1,000 kurta order

Example: a customer pays Saanjh ₹1,000. The gateway’s fee is an illustrative 2% (not any real gateway’s rate).

| Line | Amount |
| --- | --- |
| Customer pays | ₹1,000 |
| Gateway fee (2%) | ₹20 |
| GST on the fee (18%) | ₹3.60 |
| Settled to your bank | ₹976.40 |

That ₹23.60 gap is the shortfall Ananya kept seeing. Her output GST is worked out on the ₹1,000 sale, unchanged. The ₹3.60 is input tax she can claim once the gateway’s invoice is in her GSTR-2B. The ₹20 fee is a business expense in her books.

## Does she charge GST on her COD fee?

Yes, when you charge it to the customer. [Section 15(2)(c)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html) includes in the value of supply incidental expenses and “any amount charged for anything done by the supplier” at or before delivery. A cash-on-delivery fee you add to the order is part of what you sell, not a separate fee.

The rate follows the same logic as delivery. Under the composite-supply rule in [Section 8](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section8_v1.00.html), it generally takes the rate of the goods. Our guide to [GST on shipping charges](/blog/gst-on-shipping-charges-shopify) covers mixed-rate orders, like a kurta and a bedsheet in one parcel. Ananya confirmed the method with her CA.

A fee the courier charges her for collecting cash is different: that’s the courier’s service to her business, billed on the courier’s own invoice.

## Does TCS apply to her store?

[Section 52](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section52_v1.00.html) makes an **electronic commerce operator** collect tax at source on supplies made through it **by other suppliers**, where the operator collects the payment. [Section 2(45)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) defines an operator as anyone who owns, operates or manages a digital platform for e-commerce. In practice, that’s a marketplace selling other sellers’ goods.

On your own Shopify store, you sell your own goods and the payment comes to you through your gateway, so you generally aren’t in that position. If you also sell on marketplaces, TCS collected there appears in your GST records and is credited to your cash ledger. Ask your CA to confirm how this applies to your setup.

## What about her Shopify bill?

Shopify bills you for your plan and apps. Its help center says that if your store is in India, [you’re charged GST on your Shopify fees](https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/types-of-charges/taxes/billing-taxes-india-malaysia-singapore-thailand), and that adding your GSTIN under **Settings → Billing → Billing profile** exempts you from that charge on invoices issued afterward, not earlier ones. How to treat these bills in your GST records is a question for your CA.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but [it doesn’t issue GST-compliant invoices or file returns](https://help.shopify.com/en/manual/taxes/india-gst). Gateway fees sit entirely outside the order: they show up in her gateway’s settlement reports and tax invoices.

Ananya uses [GST Pro](https://apps.shopify.com/gst-invoice-pro) on the sales side:

- **Customer invoices.** A GST invoice for every Shopify order, with CGST and SGST or IGST by place of supply. See our [setup guide](/blog/gst-pro-setup-guide-shopify).
- **Shipping GST.** Set in the app, for delivery fees she charges. See our [shipping GST guide](/blog/gst-on-shipping-charges-shopify).
- **Reports.** The **GSTR 1 Full Report and Summary** and **GSTR 3B Supply Summary** give her CA the output side. See our [GSTR-1 reports guide](/blog/gst-pro-gstr1-reports).

GST Pro doesn’t calculate gateway fees, reconcile GSTR-2B, or post journal entries. Its [Purchases](https://docs.gstproindia.com/docs/purchases-record-vendor-bills-and-track-input-tax-credit-89c2a56f-d244-4225-b9ab-8e5e68c36826) section can record the gateway’s GST invoice as a Services bill from a registered vendor, and shows the claimable credit in a GSTR-3B Table 4 summary. The rest belongs in her books, kept by her bookkeeper; our guide to [GST journal entries](/blog/gst-journal-entries-shopify) shows one way to record a gateway fee with input tax credit.

If your settlements also come in short, read them as two supplies: your sale to the customer, and the gateway’s service to you.

## Good to know

- **Give your GSTIN to every business that bills you** (gateway, courier, apps). Without it, the supplier can’t report the invoice against your GSTIN, so it won’t reach your GSTR-2B.
- **Refunds.** Check your gateway’s terms on whether fees are returned on refunded orders; this varies by provider.
- **Match settlements to orders.** Our guide to [reconciling Shopify sales with GSTR-1](/blog/reconcile-shopify-gstr1-excel) covers payouts.
- **Monthly routine.** For when each return is due, see [GST return due dates](/blog/gst-return-filing-dates).

To see where those charges sit in each payout, see [matching gateway payouts to Shopify orders](/blog/match-payment-gateway-settlements-shopify).

## FAQ

### Is GST charged on online payments?

No GST is charged on the payment itself. GST applies to your sale and, separately, to the fee the gateway charges you.

### What is the GST rate on payment gateway charges?

18% (9% CGST plus 9% SGST, or 18% IGST), the rate for financial and related services not listed elsewhere. Your gateway’s invoice shows what was charged.

### Can I claim input tax credit on gateway fees?

Yes, if the invoice carries your GSTIN, it appears in your GSTR-2B, and the other Section 16 conditions are met.

### Do I charge GST on a COD fee?

Yes. A COD fee you charge the customer is part of the value of your supply and generally takes the rate of the goods.

### Does GST Pro handle gateway fees?

Partly. GST Pro invoices the customer’s order and reports your sales. You can log the gateway’s GST invoice under **Purchases** to track the input tax credit, but the fee itself belongs in your accounts.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [GST Return Due Dates for Online Sellers in India](/blog/gst-return-filing-dates) · [GST Journal Entries for Shopify Sales and Refunds](/blog/gst-journal-entries-shopify).
