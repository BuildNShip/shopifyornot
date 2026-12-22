---
title: "Bill-to-Ship-to Orders Under GST"
description: "Bill to ship to GST rules for Shopify sellers: place of supply when a buyer directs delivery elsewhere, CGST+SGST or IGST, invoice fields, e-way bills and ITC."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Place of Supply", "GST Pro"]
keywords: ["bill to ship to gst", "bill to ship to e-way bill", "gst place of supply bill to ship to", "drop shipping gst india"]
readingTime: "8 min read"
cover:
    url: "/blog/bill-to-ship-to-gst-shopify.webp"
    alt: "Poster-style cover: “Bill here, ship there” beside an invoice billed to a Pune boutique, shipped to a Goa hotel, with Maharashtra as the place of supply"
---

Ananya’s Pune boutique wants an invoice in its own name, with the bed linen delivered straight to a hotel client in Goa. For bill to ship to GST, the question is whose State counts: the buyer’s, or the place the goods end up. The answer decides CGST plus SGST or IGST, what the invoice shows and who claims the credit.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Her wholesale customer in Pune, Maharashtra, ordered bed linen for a hotel it furnishes in Goa. It wants the invoice billed to the boutique, with the cartons shipped to the hotel. The same week, Ananya asked her fabric mill in Tamil Nadu to bill her for cotton rolls but send them straight to her tailor in Bengaluru, a job worker who stitches for her.

For the boutique’s order, she needed the place of supply, the tax head and what goes on the invoice and e-way bill. For the fabric, she needed to know whether she can claim credit for rolls that never reached her godown.

## Who is the place of supply when the buyer directs delivery?

For goods that move, the usual rule is where the movement ends. [Section 10(1)(b) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html) carves out the bill-to-ship-to case. Where goods are delivered to a recipient or any other person “on the direction of a third person”, the third person is deemed to have received the goods. The place of supply is then “the principal place of business of such person”.

In Ananya’s order, the boutique is that third person. It gives the direction and receives her invoice. So the place of supply of her sale is the boutique’s principal place of business, not the hotel’s address.

## CGST+SGST or IGST?

Assume a 5% rate, for illustration only. For the rate on a product, use the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac).

| Her customer | Goods delivered to | Place of supply | Tax on her invoice |
| --- | --- | --- | --- |
| Boutique in Pune, Maharashtra | Hotel in Goa | Maharashtra | IGST |
| Boutique in Mysuru, Karnataka | Hotel in Goa | Karnataka | CGST + SGST |
| Boutique in Pune, delivered to its own shop | Pune | Maharashtra | IGST |

Example: the Pune boutique’s order has a taxable value of ₹60,000. Saanjh is in Karnataka and the place of supply is Maharashtra, so she charges IGST at 5%: ₹3,000. The Goa delivery doesn’t change the head.

Example: had a Mysuru boutique placed the same order for the same Goa hotel, the place of supply would be Karnataka, the same State as Saanjh. She’d charge CGST ₹1,500 and SGST ₹1,500, even though the cartons cross into Goa. Section 8 of the IGST Act treats a supply as intra-State when the supplier and the place of supply are in the same State. See [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained).

The boutique’s own invoice to the hotel is a separate supply, and its CA’s call.

## What goes on her invoice?

[Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) covers both addresses:

- **Recipient:** name, address and GSTIN of the registered recipient (clause d), which is the Pune boutique.
- **Place of supply:** with the State name, on an inter-State supply (clause n), which is Maharashtra.
- **Address of delivery:** “where the same is different from the place of supply” (clause o), which is the hotel in Goa.

So the invoice shows the boutique as “Bill to” with its GSTIN, Maharashtra as the place of supply and the hotel as “Ship to”. See [what a GST invoice must show](/blog/gst-invoice-format) for the other fields.

## Does the e-way bill handle bill-to-ship-to?

Yes. The consignment is moving from Karnataka to Goa, and [Rule 138](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html) requires an e-way bill from the registered person causing the movement when the consignment value exceeds ₹50,000. The value includes the tax charged, so ₹63,000 here.

The [e-way bill portal’s FAQ](https://ewaybillgst.gov.in/Staticpages/faq.aspx) covers it directly: select **Bill to - Ship to** in the **Transaction Type** dropdown, and the system enables the “Ship to” field for the consignee’s different State and PIN code. Ananya generates it as the supplier, because she causes the movement. She tells the boutique not to generate a second one.

E-way bill fields change from time to time, so check the e-way bill portal’s latest notices for what the ship-to section asks for, and get the hotel’s GSTIN (if it has one) before dispatch. See [e-way bills for Shopify orders](/blog/e-way-bill-shopify-orders).

## Can she claim credit for fabric sent straight to her tailor?

Yes. [Section 16(2)(b) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) requires that you’ve received the goods before claiming credit. Its Explanation deems you to have received them where the supplier delivers to “any other person on the direction of” you.

For inputs going to a job worker, [Section 19(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section19_v1.00.html) says the same: the principal can take credit even if inputs are sent directly to the job worker without first reaching her place of business. Two conditions come with that:

- **Her challan:** [Rule 45(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule45_v1.00.html) requires inputs to go to the job worker under a challan issued by the principal, “including where such goods are sent directly to a job-worker”. Ananya issues one even though the mill’s truck carries the rolls.
- **The one-year clock:** under the Section 19(3) proviso, the year for getting inputs back starts when the job worker receives them, not when the mill dispatches them.

On the mill’s side, Ananya is the third person directing delivery, so the place of supply is her principal place of business in Karnataka. A mill in Tamil Nadu charges her IGST. The other credit conditions still apply: a valid invoice, the supplier reporting it and paying the tax, and her own return. See [input tax credit for Shopify sellers](/blog/input-tax-credit-shopify-sellers) and [job work and ITC-04](/blog/gst-job-work-itc-04-shopify).

## What about dropshipping from an Indian supplier?

The same rules appear to fit; ask your CA to confirm. When an Indian supplier ships to your customer on your direction, Section 10(1)(b) points the supplier’s place of supply to your principal place of business. The Section 16(2)(b) Explanation lets you treat the goods as received. Your own sale to the customer is a separate invoice from you, with the place of supply set by the customer’s address.

## How Ananya handles it on Shopify

Shopify keeps a billing address and a shipping address on each order. Its [address collection settings](https://help.shopify.com/en/manual/checkout-settings/address-collection-preferences), under **Settings > Checkout**, let you allow the shipping and billing address to be different. By default, Shopify uses the shipping address as the billing address, and the customer can enter a different one. Shopify calculates tax at checkout but, as its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) notes, doesn’t create a GST-compliant bill or file returns.

For the boutique’s order, Ananya puts the boutique’s Pune address as the billing address and the hotel as the shipping address.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) creates her GST invoice, with CGST+SGST or IGST split by place of supply. It also records the boutique’s GSTIN and company name (see [collecting buyer GSTIN](/blog/gst-pro-collect-gstin-b2b)). When the billing and shipping States differ, **Tax Split Method** in GST Pro’s [tax settings](https://docs.gstproindia.com/docs/tax-settings-242f8448-4268-4faf-9cbf-9e0fea618cb0) decides which one is used. The default is the shipping address. For the Pune order it doesn’t matter: Maharashtra and Goa both give IGST. For a Karnataka boutique shipping to Goa it does, so she checks one such invoice, and asks her CA, before sending it.

Her CA gets the monthly **GSTR-1 B2B** report from **Reports & Filing** (see [GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports)).

If you take orders like these, test one invoice where the billing and shipping States differ before you trust the split.

## Good to know

- **Unregistered buyers:** Section 10(1)(b) is about a third person directing delivery. For B2C orders, the address on the invoice decides, and [Circular 209/3/2024-GST](https://gstcouncil.gov.in/sites/default/files/2024-09/circular-no-209-03-2024.pdf) says the delivery address wins where billing and delivery differ.
- **Check the boutique’s GSTIN:** its State code shows where it’s registered. See [how to verify a GSTIN](/blog/verify-gstin-online).
- **Returns and refunds:** if the hotel sends cartons back, the credit note goes to the boutique, the party you invoiced. See [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).
- **Shipping charges:** delivery you charge as part of the sale usually follows the goods’ rate. See [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).

When the buyer is billed abroad but the parcel stays in India, see [which GST applies](/blog/foreign-billing-address-indian-delivery-gst).

Buyer collecting from your shop instead? See [GST on store pickup orders](/blog/gst-store-pickup-orders-shopify).

## FAQ

### What is the place of supply in a bill-to-ship-to sale?

Where goods are delivered on a third person’s direction, Section 10(1)(b) of the IGST Act makes the place of supply that person’s principal place of business. That person is usually your billed buyer.

### Is a bill-to-ship-to sale within my State taxed as CGST and SGST?

Yes, if the billed buyer’s principal place of business is in your State, even when the goods are delivered in another State.

### Which address goes on the invoice?

The billed buyer’s name, address and GSTIN, the place of supply, and the delivery address where it differs from the place of supply, under Rule 46.

### Can I claim ITC if goods were delivered to my job worker?

Yes. The Section 16(2)(b) Explanation and Section 19(2) treat goods delivered on your direction as received. Issue your own job work challan under Rule 45.

### How do I make an e-way bill for bill-to-ship-to?

Choose the “Bill to - Ship to” transaction type on the e-way bill portal, which opens a “Ship to” field for the delivery address.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained) · [Job Work Under GST: Sending Fabric to a Tailor](/blog/gst-job-work-itc-04-shopify).
