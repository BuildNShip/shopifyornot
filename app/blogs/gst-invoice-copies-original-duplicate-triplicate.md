---
title: "Original, Duplicate, Triplicate: GST Invoice Copies"
description: "Original for recipient, duplicate for transporter, triplicate for supplier: how many GST invoice copies you need, which goes in the parcel and how to print them."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "GST Invoice", "Printing", "GST Pro", "Shopify India"]
keywords: ["original for recipient duplicate for transporter", "triplicate for supplier", "gst invoice copies", "how many copies of gst invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-copies-original-duplicate-triplicate.webp"
    alt: "Poster reading “Three copies or one?” beside a checklist: original – buyer; duplicate – transporter; triplicate – you; services – two copies"
---

“Original for recipient duplicate for transporter triplicate for supplier” is the marking GST rules put on the three copies of an invoice for goods. The original goes to your customer, the duplicate travels with whoever is moving the goods, and you keep the triplicate. Services need two copies, and e-invoices are exempt from the copy rule.

All three carry the same invoice number and the same figures. They’re one invoice, not three.

**Rules checked against CBIC’s consolidated [CGST Rules](https://cbic-gst.gov.in/pdf/24092021-CGST-Rules-2017-Part-A-Rules.pdf) and [CGST Act](https://cbic-gst.gov.in/pdf/CGST-Act-2017-amended-01012022.pdf), and steps against the [GST Pro documentation](https://docs.gstproindia.com/), on December 21, 2026.** Those copies of the rules and the Act are from 2021 and 2022. We also read [Notification 05/2026](https://tutorial.gst.gov.in/einvoice/files/Notification_No._05_2026.pdf), which doesn’t amend the invoice copy rule. Ask your CA whether anything newer applies.

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru sends kurtas by courier and puts one printed invoice in each parcel. Then she won a wholesale order: 60 bed linen sets for a boutique in Kochi, going by a hired tempo.

The driver asked for “the transporter copy”. She had one sheet, marked Original, already taped inside a carton. Did she need three copies for this order? And had she been doing her courier parcels wrong?

## Original for recipient, duplicate for transporter: what each copy is for

Rule 48 of the CGST Rules sets the number of copies and the exact words on each.

| Supply | Copy | Marked as | Who has it |
| --- | --- | --- | --- |
| Goods | 1 | ORIGINAL FOR RECIPIENT | Your customer |
| Goods | 2 | DUPLICATE FOR TRANSPORTER | The driver or carrier |
| Goods | 3 | TRIPLICATE FOR SUPPLIER | You |
| Services | 1 | ORIGINAL FOR RECIPIENT | Your customer |
| Services | 2 | DUPLICATE FOR SUPPLIER | You |

There’s no transporter copy for services, because nothing is being transported.

**E-invoices are different.** Rule 48(6) says the copy rules don’t apply to an invoice prepared through the e-invoice portal. Not sure if you must e-invoice? Our [invoice format guide](/blog/gst-invoice-format) covers the turnover limit.

### A delivery challan has its own wording

If goods move without a sale, such as stock going to a pop-up, the document is a delivery challan. Rule 55 marks its copies ORIGINAL FOR CONSIGNEE, DUPLICATE FOR TRANSPORTER and TRIPLICATE FOR CONSIGNER. See [stock transfers and delivery challans](/blog/stock-transfer-delivery-challan-shopify).

## Do small online sellers need all three?

Rule 48 says “in the case of supply of goods”. It has no separate line for B2C orders, courier parcels or small stores.

In practice, the original often goes alone. GST Pro’s [printing guide](https://docs.gstproindia.com/docs/print-and-download-gst-invoices-8ca44619-71b4-40ff-ac88-cf6726f2364f) says most online stores send only the original to the customer. That describes a habit, and it isn’t an exemption in the rule. Ask your CA what they want you to print, and what you can keep as a file.

One separate rule covers tiny orders. Under section 31(3)(b), you may skip a tax invoice for a supply worth less than ₹200, subject to conditions: the buyer isn’t registered, doesn’t ask for one, and you make one consolidated invoice for such sales at the end of the day.

### Does a PDF count?

Rule 46 recognises electronic invoices: it drops the signature requirement for one issued under the Information Technology Act. Rule 48 doesn’t say how three marked copies work when the invoice is only a file. One option is to save a marked PDF of each copy you need. Confirm that approach with your CA.

## What has to travel with the goods?

Rule 138A says the person in charge of the vehicle carries:

- the invoice, bill of supply or delivery challan; and
- a copy of the e-way bill or its number, when one is needed.

Section 68 lets an officer stop a vehicle and ask to see the required documents. That’s why the driver should be able to reach the transporter copy. A copy sealed in a carton doesn’t help anyone at a checkpoint.

| Shipment | In the parcel | With the driver or courier | You keep |
| --- | --- | --- | --- |
| Courier parcel to a shopper | Original | What your courier asks for | Your file copy |
| Wholesale order by hired vehicle | Original, or handed over on delivery | Duplicate, plus the e-way bill number if needed | Triplicate |
| Stock to your own pop-up | | Delivery challan | Challan copy |
| Service, such as a styling session | Original by email | | Duplicate |

Couriers set their own paperwork rules, so check your courier’s guide. For when an e-way bill applies, see [e-way bills for Shopify orders](/blog/e-way-bill-shopify-orders).

If the parcel is a gift, an invoice with prices may spoil it. Email the original to the buyer instead, and ask your courier what must stay on the outside.

## Print the marked copies in GST Pro

[GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build. We’re a Shopify agency and use it across the Indian stores we run.

1. In GST Pro, go to **Orders** and click **Print** on the order.
2. Under **Templates**, tick **Invoice**.
3. Under **Select invoice types**, tick **Original**, **Duplicate** and **Triplicate**.
4. Check the preview. There’s one page set for each copy you ticked, marked accordingly.
5. Click **Print**.

You can also start from the order in Shopify: **More actions → Print With GST Pro**. [Bulk printing](/blog/bulk-print-gst-invoices-shopify) has the same copy choices.

For a normal courier parcel, tick only **Original**. Leaving the other two ticked by accident is a common reason a [one-page invoice prints as two or three pages](/blog/gst-invoice-two-pages-one-page).

### Save copies with clear names

Go to **Settings → Invoice number & formatting** and add `{{copy}}` to **File name format**. A format of `{{order_number}}-{{doc_type}}-{{copy}}` gives `1450-Invoice.pdf` for the original and `1450-Invoice-Duplicate.pdf` for the second copy, as shown in the [file name guide](https://docs.gstproindia.com/docs/set-pdf-file-names-f5448d6b-4eb4-44f5-b094-0ae314f58a54).

### Print the rule’s exact words

Look at the marking in your preview first. If it says only “Original” or “Duplicate” and your CA wants the full wording, there are two ways to change it. On a paid plan, ask [GST Pro AI](/blog/gst-pro-ai-invoice-template). Or turn on **Code Editor** in the template and replace the existing marking with this:

```liquid
{% if invoiceType == "duplicate" %}
  DUPLICATE FOR TRANSPORTER
{% elsif invoiceType == "triplicate" %}
  TRIPLICATE FOR SUPPLIER
{% else %}
  ORIGINAL FOR RECIPIENT
{% endif %}
```

`invoiceType` is in GST Pro’s [Liquid reference](https://docs.gstproindia.com/docs/liquid-template-reference-f4546b07-4390-46e1-aa3e-1ea0402009fb), in lowercase. We haven’t run this on your template, so print all three copies of one order before you rely on it. This wording is for goods.

## Mistakes to avoid

- **Three invoice numbers for three copies.** Copies share one number. A new number is a new invoice.
- **Copies printed at different times.** GST Pro prints the order as it is now. If you edited the order after printing the original, a later duplicate won’t match it. Print the set together.
- **Handing over the wrong sheet.** The customer should get the one marked for the recipient.

## How Ananya handles it now

For the Kochi order she printed the three copies in one go. The original went in an envelope for the boutique, the duplicate went to the driver with the e-way bill number written on it, and she filed the triplicate.

Courier parcels still carry one original. Her CA was comfortable with saved PDFs for her own records, so she downloads those at month end. The packing table now has one short rule: courier, one copy; hired vehicle, three.

## FAQ

### How many copies of a GST invoice are required?

Three for goods and two for services under rule 48. The copy rules don’t apply to e-invoices.

### Which copy should I give the customer?

The one marked ORIGINAL FOR RECIPIENT.

### Is triplicate needed if I use a courier?

Rule 48 has no exception for couriers. Many stores send one original and keep their own copy as a file, so ask your CA what they’re happy with.

### Do the three copies have different invoice numbers?

No. The number, date and amounts are the same. Only the marking changes.

### Do e-invoices need three copies?

No. Rule 48(6) takes e-invoices out of the triplicate and duplicate rules.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [GST Invoice Printing on Two Pages? Fit It on One](/blog/gst-invoice-two-pages-one-page) · [E-Way Bills for Shopify Orders: When You Need One](/blog/e-way-bill-shopify-orders) · [Stock Transfers on Shopify: Delivery Challans and GST](/blog/stock-transfer-delivery-challan-shopify)
