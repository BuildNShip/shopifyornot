---
title: "GST 2.0 Rate Changes: Updating Your Shopify Store"
description: "The new GST rate change of September 22, 2025 explained for Shopify sellers: the GST 2.0 slabs, which orders took the new rate, and how to update settings."
date: "2026-12-08"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Rates", "GST Pro"]
keywords: ["new gst rate", "gst rate change 2025", "gst slabs", "gst 2.0"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-rate-changes-2025-shopify.webp"
    alt: "Poster-style cover: the September 22, 2025 GST slabs and the apparel price line at ₹2,500 a piece"
---

Ananya’s CA, reviewing her 2025-26 figures, pointed at a handful of kurta orders from late September 2025 and asked one question: old rate or new? The new GST rate structure took effect on September 22, 2025, and for a Shopify seller it meant two jobs: find each product’s new rate, and make sure every order on either side of that date was taxed correctly.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. In September 2025 the rates on her products changed. Some of her pricier kurtas moved to a higher slab, and her Shopify tax settings and invoices had to follow from the right day, not a week later.

What she needed to know: what changed, which of her orders fell under the old rates and which under the new, and what to update in Shopify and in her invoicing app so that it doesn’t go wrong again.

## What changed on September 22, 2025?

At its 56th meeting, the GST Council recommended replacing the four main slabs with what the [Council’s press release](https://gstcouncil.gov.in/sites/default/files/2025-09/press_release_press_information_bureau.pdf) calls a two-rate structure: a standard rate of 18% and a merit rate of 5%, plus a special 40% rate for a few goods. These changes are often called GST 2.0.

For goods, the new central tax rates are in [Notification 9/2025–Central Tax (Rate)](https://taxinformation.cbic.gov.in/view-pdf/1010436/ENG/Notifications), dated September 17, 2025. It replaced the original 2017 rate notification and came into force on September 22, 2025. The government’s [FAQs on the change](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2163560) confirm that date for goods and services, except for certain tobacco products, which followed a separate timeline.

| | Before September 22, 2025 | From September 22, 2025 |
| --- | --- | --- |
| Main slabs | Four main slabs: 5%, 12%, 18% and 28% | 5% and 18% |
| Special rate | None | 40%, for a select few goods |
| Where the rates are | Notification 1/2017–Central Tax (Rate) | Notification 9/2025–Central Tax (Rate), as amended |

Don’t work from a general rate table, including this one. For any product, check the current rate in the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac) or the notification itself.

## What happened to Ananya’s kurtas and bed linen?

Clothing is priced by slab, per piece. Notification 9/2025 puts these goods in its 5% schedule when the sale value is **up to ₹2,500 per piece**, and in its 18% schedule above that:

| Goods | Up to ₹2,500 per piece | Above ₹2,500 per piece |
| --- | --- | --- |
| Apparel and clothing accessories, knitted or crocheted (Chapter 61) | 5% | 18% |
| Apparel and clothing accessories, not knitted or crocheted (Chapter 62) | 5% | 18% |
| Other made-up textile articles and sets (Chapter 63, with a few exclusions) | 5% | 18% |

The government’s [textiles factsheet](https://pib.gov.in/FactsheetDetails.aspx?Id=150293) notes that the lower limit was ₹1,000 before the change.

Her cotton T-shirts and most kurtas sit under ₹2,500, so they carry 5%. Her bed linen falls under Chapter 63, so the same ₹2,500 per-piece test applies. A bed sheet set sold as one item raises the question of what counts as a “piece”, so she asked her CA to confirm how to read it for her sets.

Example: a kurta with a taxable value of ₹2,000 carries 5% GST, which is ₹100. A ₹3,000 kurta carries 18%, which is ₹540. Sold to a customer in Mysuru, the ₹540 splits into ₹270 CGST and ₹270 SGST. Sold to the boutique in Kochi, it’s ₹540 IGST. See [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained).

## Which orders took the old rate, and which the new?

This is what her CA was asking. [Section 14 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section14_v1.00.html) sets the time of supply when a rate changes. It looks at three events: when the goods were supplied, when the invoice was issued, and when payment was received.

| Goods supplied | Invoice | Payment | Time of supply | Rate |
| --- | --- | --- | --- | --- |
| Before the change | After | After | Invoice or payment, whichever is earlier | New |
| Before the change | Before | After | Invoice date | Old |
| Before the change | After | Before | Payment date | Old |
| After the change | Before | After | Payment date | New |
| After the change | Before | Before | Invoice or payment, whichever is earlier | Old |
| After the change | After | Before | Invoice date | New |

A simple way to read it: if two of the three events fall on the same side of the change, that side’s rate applies.

Two details matter for a Shopify store:

- **Date of payment** is the date it’s entered in your books or credited to your bank account, whichever is earlier. If the bank credit comes more than four working days after the change, the date of credit counts.
- **Stock on hand** doesn’t keep its old rate. The government’s FAQs say the new rates apply to goods supplied on or after September 22, 2025, whatever you paid when you bought the stock.

Example: a ₹3,000 kurta order was paid online on September 20, 2025, and shipped and invoiced on September 23. The supply and the invoice came after the change, and the payment before, so the time of supply is the invoice date, and the new 18% rate applied. A cash-on-delivery order invoiced and shipped on September 20 but paid on September 24 falls the other way: the supply and invoice came first, so the invoice date and the old rate applied.

For orders edited, split or partly refunded around the date, ask your CA. If an invoice went out at the wrong rate, see [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).

## How Ananya handles it on Shopify

**Shopify.** The [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says Shopify’s default rates are only a starting point that you update for your business. To charge different rates on different products, it suggests hidden collections for each tax category, with a tax override on each collection. Shopify calculates the tax at checkout, but it doesn’t create a GST-compliant bill or file returns.

So Ananya grouped her products into collections by their new rate, updated each collection’s override, and placed test orders to check the tax at checkout.

Shopify’s [tax override settings](https://help.shopify.com/en/manual/taxes/tax-overrides) work by collection and region. The help center doesn’t describe an override that changes with an item’s price, so a kurta that crosses ₹2,500 in a sale needs its checkout tax watched.

**GST Pro.** Her invoices come from [GST Pro](https://apps.shopify.com/gst-invoice-pro). In GST Pro 2.0, the rate belongs to the HSN code, and every product assigned to that code uses it. Her steps for the new slabs:

1. Go to **Products & HSN** and open the **All HSN’s** tab.
2. Edit the code for her kurtas: **GST Rate** 18, turn on **GST rate varies with selling price**, **Selling price threshold** 2500, **GST Rate upto threshold** 5.
3. Do the same for her bed linen’s code, then click **Save Changes**.

The lower rate applies at or below the threshold, so 2500 matches the law’s “up to and including ₹2,500”. Each HSN also keeps a second period, **Jan 1, 2024 → Sep 22, 2025**, for the old rate and ₹1,000 threshold. GST Pro picks the period by the order date. For an order like the COD example above, where the time of supply differs from the order date, her CA checks the invoice.

On the earlier version (V1), where the menu shows **Products**, the setting is **I sell clothes / footwear** under **Settings → Taxes**, with a **GST** and a **Min GST** field on each product. V1 applies the higher rate at prices **equal to or above** the threshold, so it needs just above ₹2,500, such as 2501. Our [clothing and footwear slabs guide](/blog/gst-pro-clothing-footwear-gst-slabs) walks through both versions and the edge-case test orders.

For products whose rate doesn’t depend on price, she updated each HSN code’s rate once, then checked that every product was assigned a code, by collection rule or CSV upload. See [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates) and [bulk updating HSN codes by CSV](/blog/bulk-update-hsn-codes-csv-shopify).

With shipping GST on automatic, shipping takes the highest product rate in the order, so it moved with her rates (see [GST on shipping charges](/blog/gst-on-shipping-charges-shopify)).

Finally, she pulled the **GSTR-1 Full Report** from **Reports & Filing** (**GSTR 1 Full Report and Summary** under **Reports** on V1) for September 2025 so her CA could check the orders either side of the date (see [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports)).

Whenever rates change, update the rate in two places, your checkout and your invoices, from the same date, and test an order before the first real one goes through.

## Good to know

- **Discounts and the ₹2,500 line:** the slab depends on the sale value of each piece, so a sale price can move a kurta from 18% to 5%. Ask your CA how your discounts and tax-inclusive prices should be treated, and test a discounted order.
- **Per piece, not per order:** three ₹1,200 T-shirts in one order each stay at 5%.
- **Input tax credit:** the government’s FAQs say credit already in your ledger can still be used after the change, in line with Section 49(4) of the CGST Act.
- **Later amendments:** Notification 9/2025 has been amended since September 2025. Check the current rate in the portal search rather than relying on an old copy.

For clothing priced near ₹2,500, see [how discounts affect the slab](/blog/gst-2500-clothing-slab-discount).

## FAQ

### When did the new GST rates take effect?

On September 22, 2025, under Notification 9/2025–Central Tax (Rate) for goods. Certain tobacco products followed a separate timeline.

### What are the GST slabs now?

The main rates are 5% and 18%, with a special 40% rate for a select few goods. Check each product’s rate in the GST portal’s HSN and rate search.

### What is the GST rate on clothes now?

5% per piece for apparel with a sale value up to ₹2,500, and 18% above that.

### Which rate applies to an order placed just before the change?

Section 14 decides by the dates of supply, invoice and payment. If two of the three fall on one side of September 22, 2025, that side’s rate applies.

**Related:** [Clothing and Footwear GST by Price in GST Pro](/blog/gst-pro-clothing-footwear-gst-slabs) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [HSN Codes for Common Shopify Product Types](/blog/hsn-codes-shopify-products).
