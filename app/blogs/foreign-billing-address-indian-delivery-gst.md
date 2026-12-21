---
title: "Foreign Billing Address, Indian Delivery: Which GST?"
description: "Billing address outside India, GST on delivery inside it: why it isn’t an export, when it’s CGST and SGST or IGST, and how to check the invoice on Shopify."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Place of Supply", "Exports", "GST Pro"]
keywords: ["billing address outside india gst", "nri order indian delivery gst", "foreign customer delivery in india gst", "is it export if goods delivered in india"]
readingTime: "7 min read"
cover:
    url: "/blog/foreign-billing-address-indian-delivery-gst.webp"
    alt: "Poster reading “Paid abroad sent in India” beside a checklist: billed to – London; delivered to – Kochi; export? – no; GST – applies"
---

If the billing address is outside India but the parcel is delivered inside India, charge GST as on any Indian order. It isn’t an export, because the goods never leave the country. The delivery State decides the split: CGST + SGST if it’s your own State, IGST if it’s another one.

It doesn’t matter that the buyer lives abroad or paid with a foreign card. Here’s the rule behind a billing address outside India for GST, and how to make sure your Shopify order and invoice agree with it.

**Steps checked against [section 10](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html) and [section 2 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteri/section2_v1.00.html), [CBIC Circular 209/3/2024](https://gstcouncil.gov.in/sites/default/files/2024-09/circular-no-209-03-2024.pdf) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru gets a rush of gift orders before Pongal. One customer in New Jersey bought two kurtas, ₹3,150 in all, for her mother in Mysuru. Another in Dubai sent bed linen to his brother in Kochi.

Her new packer saw the foreign billing addresses and set both aside as exports, at zero GST. Ananya wasn’t sure. The money came from abroad, but the parcels weren’t going there.

## Why it isn’t an export

Section 2(5) of the IGST Act defines export of goods as “taking goods out of India to a place outside India”. That’s the whole test for goods. It says nothing about who pays, where they live or which currency they use.

So a kurta that travels from Bengaluru to Mysuru is a sale within India. Zero-rating under [section 16](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chaptervii/section16_v1.00.html) doesn’t apply, and a Letter of Undertaking doesn’t change that.

For parcels that do leave the country, see [zero GST on export orders](/blog/zero-gst-export-orders-shopify).

## Billing address outside India: which GST applies

**A person buying a gift.** This is the common case. The buyer has no GSTIN, so section 10(1)(ca) applies: the place of supply is the buyer’s address recorded on the invoice. When the billing and delivery addresses differ, CBIC’s Circular 209/3/2024 says the **delivery address** on the invoice decides. It also lets you record the delivery address as the buyer’s address on the invoice.

The circular’s own example has two Indian States, not a foreign billing address. The clause it explains covers any buyer who isn’t registered, and the delivery address is what counts.

| Buyer’s billing address | Delivered to | Seller in Karnataka charges |
| --- | --- | --- |
| New Jersey, USA | Mysuru, Karnataka | CGST + SGST |
| Dubai, UAE | Kochi, Kerala | IGST |
| Mumbai, Maharashtra | Kochi, Kerala | IGST |
| Bengaluru, Karnataka | New Jersey, USA | Export: zero-rated |

The last row is the mirror image. An Indian buyer sending a parcel abroad *is* an export, because the goods leave India.

**A foreign company buying for delivery in India.** Take more care here. Section 10(1)(b) covers goods delivered on a third person’s direction, and it uses that person’s “principal place of business”. A company with no Indian registration doesn’t fit neatly into that. It still isn’t an export of goods, because nothing leaves India, but ask your CA for the place of supply before you invoice.

**An Indian company with a GSTIN.** If the invoice is to its Indian registration, use the usual [bill-to-ship-to rules](/blog/bill-to-ship-to-gst-shopify).

## Worked example

These use an illustrative 5% rate, with prices that include GST. Use the rate for your own product.

**New Jersey buyer, two kurtas delivered to Mysuru, ₹3,150:**

- Taxable value: ₹3,150 ÷ 1.05 = ₹3,000
- CGST at 2.5%: ₹75
- SGST at 2.5%: ₹75

**If it had been treated as an export**, the invoice would show ₹0 GST. The ₹150 would still be due, and it would come out of Ananya’s pocket.

## What Shopify does

- **Different addresses are allowed.** Under **Settings > Checkout**, [address collection](https://help.shopify.com/en/manual/checkout-settings/address-collection-preferences) lets you choose **Allow shipping and billing address to be different**. Without it, gift orders don’t work well.
- **Delivery drives tax on draft orders.** For orders you create yourself, Shopify [bases tax on the shipping address](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft), and falls back to the billing address if there’s no shipping address. So always add the Indian delivery address before you send the invoice.
- **It’s not a GST invoice.** Shopify calculates tax but [doesn’t create a GST-compliant bill](https://help.shopify.com/en/manual/taxes/india-gst).

## Check two settings in GST Pro

[GST Pro](https://apps.shopify.com/gst-invoice-pro) decides both the split and the export treatment from one address. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

1. Go to **Settings → Taxes**.
2. Check that **Tax Split Method** is **Shipping Address**. This is the default.
3. If you ship abroad under an LUT, turn on **International / Export orders should have zero GST**.
4. Click **Save**.

The [docs](https://docs.gstproindia.com/docs/zero-gst-on-international-orders-12ec8488-6f98-42c3-8ac0-4f212458b722) say an order counts as international when the address used for the tax split is outside India. That gives you this:

| Tax Split Method | Foreign billing, Indian delivery |
| --- | --- |
| **Shipping Address** (default) | An Indian order, taxed as usual |
| **Billing Address** | Treated as international: 0% if the export setting is on |

So a store that switched to **Billing Address** can end up with zero GST on gifts delivered in India. The [tax settings doc](https://docs.gstproindia.com/docs/tax-settings-242f8448-4268-4faf-9cbf-9e0fea618cb0) says to change that setting only on your CA’s advice.

**Then print one invoice of each kind:** a foreign billing address with delivery in your State, and one with delivery in another State. Check the addresses, the place of supply and the tax lines.

## What the invoice should show

- The **Indian delivery address**, with the State.
- The buyer’s name. The foreign billing address can appear too.
- GST at the normal rate, as CGST + SGST or IGST.
- **No export wording.** The “supply meant for export” line belongs only on goods leaving India.

The sale goes in GSTR-1 with your domestic sales, not in the export table.

## Gift orders: two practical tips

- **The price.** The person who opens the parcel may see the invoice. The law on carrying an invoice doesn’t change for gifts, so talk to your CA before leaving it out. You can email the buyer their copy as well.
- **The phone number.** Couriers call the number on the label. Ask buyers abroad to enter the recipient’s Indian number with the shipping address.

## How Ananya handles it now

She pulled both orders back out of the export pile. Mysuru got CGST + SGST and Kochi got IGST. Her **Tax Split Method** was already on **Shipping Address**, so the GST Pro invoices were right, and only the packer’s sorting was wrong.

The packing desk now has one rule on the wall: *look at where the box is going, not who paid.* Before each festival she prints one test invoice for a foreign-billed gift.

## FAQ

### The customer paid in dollars with a foreign card. Is it an export?

Not if the goods are delivered in India. For goods, export means taking them out of India. The currency isn’t part of the test.

### Which State do I use if the billing address is abroad?

The State where the parcel is delivered, for a buyer without a GSTIN. Your State gives CGST + SGST; any other gives IGST.

### Can an NRI buy without paying GST for delivery in India?

No. A gift sent to family in India is taxed like any other order delivered in India.

### An Indian customer wants delivery to a relative abroad. What then?

That’s an export, since the goods leave India. See [LUT and export invoices](/blog/export-invoice-lut-shopify) for the paperwork.

### Why does my invoice show zero GST on an order delivered in India?

Check whether **Tax Split Method** is set to the billing address while the zero-GST export setting is on. See [GST showing zero on an invoice](/blog/gst-showing-zero-on-invoice) for other causes.

**Related:** [Bill-to-Ship-to Orders Under GST](/blog/bill-to-ship-to-gst-shopify) · [Zero GST on Shopify Export Orders: A Setup Guide](/blog/zero-gst-export-orders-shopify) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained)
