---
title: "Proforma Invoices and Draft Orders on Shopify: GST"
description: "Need a quote or proforma before the buyer pays? How Shopify draft orders work, why a quote isn’t a GST tax invoice, and when the real invoice should be issued."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Draft Orders", "Invoices", "GST Pro"]
keywords: ["proforma invoice gst shopify", "draft order invoice shopify", "quotation gst", "estimate before payment"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-draft-orders-proforma.webp"
    alt: "Poster-style cover: “Quote first, invoice later” beside a proforma that isn’t a tax invoice, a sent draft order, a receipt voucher for an advance, and a tax invoice when goods ship"
---

A boutique in Pune wanted 40 bed linen sets from Ananya, but its owner needed a quote with GST shown before she could release payment. Ananya built the order in Shopify, clicked **Send invoice**, and stopped: was that email a GST invoice? Should the quote carry an invoice number? Here’s how she sorted quotes, proformas and tax invoices on Shopify.

**Rules checked against CBIC and GST portal sources on December 11, 2026, with the [GST Pro documentation](https://docs.gstproindia.com/) and [Shopify’s draft order guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft).**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Most orders come through checkout and get a GST invoice automatically. Wholesale is different: boutiques in Kochi and Pune ask for a quote first, check it with their accountant, and only then pay. She wanted to know which of these documents counts for GST.

## What the law calls a tax invoice

[Section 31(1) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) says a registered person supplying taxable goods shall issue a tax invoice before or at the time of:

- removal of the goods for supply to the recipient, where the supply involves movement of goods; or
- delivery of the goods, or making them available to the recipient, in any other case.

The invoice shows the description, quantity and value of the goods, the tax charged and other prescribed particulars. [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists those particulars. A few that matter here:

- a consecutive serial number of up to 16 characters, in one or more series, unique for a financial year;
- the date of issue;
- the recipient’s GSTIN, if registered;
- HSN code, taxable value after any discount, rate and amount of tax;
- the place of supply with the State’s name, for an inter-State supply;
- the supplier’s signature or digital signature.

So the tax invoice is tied to the goods leaving her godown. A quote sent days before, when the buyer hasn’t agreed to anything, isn’t issued at that point and isn’t meant to do that job. Call it a quotation, estimate or proforma, but don’t let it stand in for the tax invoice.

## Keep the quote out of your invoice series

Rule 46 asks for a consecutive invoice number, unique for the financial year. If quotes take numbers from the same series, every quote that never turns into an order leaves a gap. Give estimates their own reference, or none, and let the tax invoice take the next number when the sale happens.

Put the same detail on the quote as the invoice will carry: items, HSN, rates, the tax split and the total. For the Pune boutique, a sale from Karnataka to Maharashtra, that means IGST; our guide to [CGST, SGST and IGST](/blog/cgst-sgst-igst-explained) explains why.

## What if the buyer pays before dispatch?

Some boutiques pay against the quote, and Ananya ships a week later. [Section 31(3)(d)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) says that on receipt of an advance payment, a registered person shall issue a receipt voucher or any other document, with the prescribed particulars, evidencing the payment. If no supply follows, section 31(3)(e) allows a refund voucher.

When GST on a goods advance falls due is covered in our post on [pre-orders and advance payments](/blog/gst-pre-orders-advance-payment-shopify). The tax invoice still goes out when the goods move.

## What Shopify’s draft order invoice is

Shopify’s [draft order guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft) covers orders you build yourself. You create one under **Orders > Drafts**, add products, a customer, discounts or custom prices, and then send an invoice, accept payment, set payment terms or save it as a draft.

- **The invoice is a payment request.** By default it contains a link to a checkout the customer uses to pay. Shopify’s [guide to sending draft order invoices](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/send-draft) adds that once checkout is complete, the draft order becomes an order marked as paid.
- **No order until payment is accepted.** When you accept payment for a draft order, an order is created for it on the Orders page.
- **Tax follows the address.** By default, draft orders include taxes based on your store’s tax settings and the customer’s shipping address, or the billing address if there’s no shipping address.
- **Payment terms.** Turn on **Payment due later** and choose Due on receipt, Due on fulfillment, Net 7 to 90 days, or a fixed date.
- **Stock isn’t held by default.** Items on a draft can still be bought by other customers unless you use **Reserve inventory** and set when the reservation expires.
- **Old drafts disappear.** Drafts created on or after April 1, 2025, are deleted automatically after a year of inactivity.

So the email Shopify sends from a draft order is a checkout link with your message, not a GST tax invoice. Shopify’s pages don’t describe it as one, and they don’t mention a PDF.

## Where GST Pro fits

[GST Pro](https://apps.shopify.com/gst-invoice-pro) treats draft orders as their own document type, which its docs call an estimate:

- **Template.** Under **Templates**, the document types are Invoice, Packing Slip, Draft Order and Refund, per its [template guide](https://docs.gstproindia.com/docs/customize-the-invoice-template-and-its-fields-299e5335-11b6-4d9e-911e-47fae415c4fa). Your business details come from **Settings → General** and **Settings → Addresses**, as on the invoice.
- **Sending it automatically.** Its [Shopify Flow guide](https://docs.gstproindia.com/docs/shopify-flow-integration-65af8721-376e-4a96-a8aa-9f5d9b7f1e9f) lists “Draft Order Created → Send estimate”. In the **Send document** action, set the document type to `estimate` and the draft order ID to `{{draftOrder.id}}`; the docs flag a missing ID as the usual reason draft orders fail. Flow needs the Startup plan or higher.
- **Editing the design.** [GST Pro AI](https://docs.gstproindia.com/docs/edit-invoice-templates-with-gst-pro-ai-77e92962-1c90-451c-9517-7deae5ca3ac8) can edit estimate templates on paid plans.

GST Pro’s docs don’t say what heading the estimate prints, whether it uses a number from your invoice series, or whether estimates appear in reports. Create a test draft order, send yourself the estimate and check those three things before you send one to a buyer.

Once the buyer pays and the draft becomes an order, it’s an ordinary order: the GST invoice comes from that order, like any checkout sale.

## How Ananya handles it on Shopify

- **Quote:** she builds a draft order with the boutique’s Pune shipping address, so the tax shows IGST. The boutique is saved in GST Pro under **Customers → Add B2B customer**, so its GSTIN prints (see [collecting B2B GSTINs](/blog/gst-pro-collect-gstin-b2b)).
- **Estimate:** a Flow workflow sends GST Pro’s estimate when the draft is created. She tested it on her own email first and checked the heading and numbering.
- **Payment:** she sends Shopify’s draft order invoice for the checkout link, or sets payment terms for boutiques she trusts.
- **Stock:** for big quotes she reserves inventory until the date the quote expires.
- **Tax invoice:** once paid, the draft becomes an order, and the GST invoice from that order goes with the goods.

For the full routine from phone call to invoice, see [offline and phone orders in Shopify](/blog/offline-b2b-orders-shopify-gst-invoice).

## FAQ

### Is a proforma invoice a GST invoice?

Not on its own. Under section 31 the tax invoice is issued before or at the removal of goods, with the Rule 46 particulars. A quote sent before the sale is agreed is a price offer; keep it out of your invoice series.

### Is the invoice Shopify sends from a draft order a tax invoice?

No. By default it’s an email with a link to a checkout where the customer pays. The draft becomes an order once paid, and your GST invoice comes from that order.

### Can I send a quotation with GST before payment on Shopify?

Yes. Create a draft order with the buyer’s address so tax is calculated, then send an estimate. In GST Pro, the draft order template and the Flow “Send estimate” action handle this.

### Why is my draft order showing the wrong tax?

Draft orders are taxed on the customer’s shipping address, or the billing address if there’s none. Check the State on the draft before sending it; see our post on [IGST instead of CGST and SGST](/blog/igst-instead-of-cgst-sgst-shopify).

### Customer paid in advance but I ship next week. Which invoice date?

The tax invoice goes out before or at the time the goods are removed. For the advance itself, see our post on [pre-orders and advance payments](/blog/gst-pre-orders-advance-payment-shopify).
