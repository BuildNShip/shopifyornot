---
title: "Selling Nil-Rated Products on Shopify: GST and HSN Setup"
description: "Nil rated products in GST on Shopify: how nil, exempt and zero-rated differ, which HSN to use for “any chapter” goods, and how to set up mixed carts and GSTR-1."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Exempt Goods", "HSN Codes", "Shopify India"]
keywords: ["nil rated products gst", "exempt goods gst list", "nil rated vs exempt vs zero rated", "puja items gst", "gstr-1 table 8"]
readingTime: "7 min read"
cover:
    url: "/blog/nil-rated-exempt-products-shopify.webp"
    alt: "Poster reading “Nil-rated products” beside a checklist: rate – 0%; HSN – still find it; document – bill of supply; mixed cart – check"
---

Nil rated products in GST carry no tax, but they still need an HSN code, a document and a line in your return. On Shopify, turn off **Charge tax** for each one, give it a 0% HSN code in your invoice app, and report the sales in Table 8 of GSTR-1. The part that trips people up is an order that mixes tax-free and taxable items.

For the document itself, see [bill of supply on Shopify](/blog/bill-of-supply-shopify).

**Rules checked against CBIC and GST portal sources, and steps against Shopify’s help pages and the [GST Pro documentation](https://docs.gstproindia.com/), on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao of Saanjh Cotton Co. in Bengaluru added a small festive range next to her kurtas and bed linen: clay diyas, cotton wicks, roli, and a gift box with diyas and a cotton table runner at one price.

She had heard that diyas and puja items are GST-free. But the official list showed “any chapter” where the code for roli should be, her invoice app wanted an HSN, and she wasn’t sure the gift box was tax-free at all.

## Nil rated, exempt, zero rated and non-GST

People use “nil rated” for all of these. The law doesn’t.

| Term | What it means | Example |
| --- | --- | --- |
| **Nil rated** | The GST rate itself is 0% | Depends on the tariff entry |
| **Exempt** | A notification removes the tax | Clay lamps, printed books, rakhis |
| **Non-GST** | GST isn’t charged on it at all | Petrol, alcohol for drinking |
| **Zero rated** | Exports and supplies to SEZs | A kurta shipped to London |

[Section 2(47) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) puts the first three together as “exempt supply”. Zero rating is separate, under [section 16 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chaptervii/section16_v1.00.html). The difference matters for credit: exporters keep their input tax credit, while exempt sales can [reduce it](/blog/rule-42-common-credit-reversal).

## Is your product on the exempt list?

The current list for goods is [Notification 10/2025–Central Tax (Rate)](https://egazette.gov.in/WriteReadData/2025/266210.pdf), in force since September 22, 2025. It replaced the older Notification 2/2017. Some entries an online store might sell:

| Goods | Code in the notification |
| --- | --- |
| Earthen pots and clay lamps | 6912 00 40 |
| Idols made of clay | 69 |
| Glass bangles, except those made from precious metals | 7018 |
| Bangles of lac or shellac | 7117 |
| Exercise books and notebooks | 4820 |
| Printed books | 4901 |
| Pencils, crayons, pastels and chalks | 9608, 9609 |
| Listed puja items, including roli, kalava, wicks for diyas, sacred thread and rudraksha | Any chapter |
| Rakhis, except those made of goods in Chapter 71 | Any chapter except 71 |

Read the whole entry, not only the code:

- **The description decides.** Clay lamps are listed under 6912 00 40. A ceramic dinner plate isn’t, even though its code also starts with 6912.
- **Packing can matter.** Rice, wheat flour and natural honey are exempt only when they’re “other than pre-packaged and labelled”, a term the notification defines.
- **“Puja item” isn’t a category.** Only the ten entries listed under puja samagri are covered.

The list can change, so have your CA confirm each product.

## Which HSN do you use for “any chapter”?

“Any chapter” tells you the exemption applies wherever the item is classified. It isn’t an HSN code. Roli still has a proper code based on what it’s made of and used for.

You need one in two places:

1. **The document.** [Rule 49](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule49_v1.00.html) lists the HSN code among a bill of supply’s contents.
2. **GSTR-1 Table 12.** Codes there are [picked from the portal’s list](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm), and typing your own isn’t allowed.

Search the [GST portal’s HSN lookup](https://services.gst.gov.in/services/searchhsnsac) by material and use, shortlist one or two headings, and ask your CA to choose. See our [HSN guide](/blog/hsn-codes-shopify-products).

## Set up nil rated products in GST on Shopify

### In Shopify

1. Go to **Products** and open the product.
2. In the **Price** section, [turn off **Charge tax**](https://help.shopify.com/en/manual/taxes/tax-overrides).
3. Add the HSN in the **HS tariff code** field in the shipping section, if you have at least 6 digits. [Shopify suggests](https://help.shopify.com/en/manual/taxes/india-gst) a metafield or tag for shorter codes.
4. Click **Save** and place a test order.

### In GST Pro

Shopify doesn’t create GST-compliant bills. If you use [GST Pro](https://apps.shopify.com/gst-invoice-pro) for them, set the products up there too. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

1. Go to **Products & HSN → All HSN’s** and click **Add HSN**.
2. Enter the code your CA confirmed and set **GST Rate** to 0%. If you don’t have one yet, you can [select **Any Chapter**](https://docs.gstproindia.com/docs/add-hsn-codes-and-gst-rates-a0f978a5-4edf-4c65-8538-4adbb7cb02ad), which GST Pro sets to 0%.
3. Click **Save Changes**, then assign the code with a collection rule or a manual override.
4. Go to **Settings → Taxes**. If you sell both kinds of product, choose [**Tax only “Taxable” Products**](https://docs.gstproindia.com/docs/tax-all-products-or-only-taxable-products-2d404c51-b470-4586-9370-731412625373) and click **Save**.

Two things to watch:

- **A missing HSN isn’t treated as 0%.** GST Pro’s docs say a product with no HSN prints without a code and is [taxed at a fallback rate](https://docs.gstproindia.com/docs/how-hsn-classification-works-5e32371a-242e-4553-ab70-042b01426444), 18% for most stores.
- **Each code holds one rate.** If you sell clay lamps and taxable ceramics, use the full 8-digit code for the lamps, so a 0% rate on 6912 doesn’t reach the plates.

## Mixed carts and gift boxes

**Separate items in one cart.** Say a shopper buys a kurta for ₹1,000 plus GST (5% here, as an example) and diyas for ₹300. Those are two supplies: ₹50 of GST on the kurta and none on the diyas.

- For a buyer **without a GSTIN**, [Rule 46A](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46a_v1.00.html) lets you issue one “invoice-cum-bill of supply” showing the details of both documents.
- For a buyer **with a GSTIN**, Rule 46A doesn’t apply. Ask your CA whether to issue a tax invoice and a separate bill of supply.

**One box at one price.** This is different. If the items aren’t naturally sold together, a set at a single price can be a **mixed supply**, and [section 8](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section8_v1.00.html) taxes the whole box at the highest rate inside it. Diyas in that box would be taxed too.

## Where nil rated sales go in GSTR-1

They go in [Table 8](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm), as totals, not invoice by invoice. The portal asks for nil rated, exempted and non-GST amounts, each split by inter-State or intra-State and by registered or unregistered buyer.

GST Pro’s Automatic Filing [doesn’t generate this section](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-1643baef-046b-4486-84d4-1839a7b5cebc), so add the totals on the portal before you file. The portal compares Table 12 with your other tables, Table 8 included. Check that exempt sales aren’t also counted in your B2C figures.

## What to ask your CA

1. Is each product covered by the exact wording, and which HSN goes with it?
2. Is our gift box a mixed supply, and at what rate?
3. How should delivery be taxed on an exempt-only order?
4. Do we enter these sales as “nil rated” or “exempted” in Table 8?
5. How much input tax credit do we have to reverse?

## How Ananya handles it now

Her diyas use 6912 00 40 at 0%. Her CA picked numeric codes for the wicks and roli, so nothing is left as “any chapter”. All of them have **Charge tax** off.

The gift box turned out to be the expensive one. Her CA read it as a mixed supply, so it’s taxed at the table runner’s rate. She now sells the diyas and runner separately.

Before each launch, she sends her CA the product, material and proposed HSN.

Some everyday items are exempt too: see [crayons and colouring books](/blog/gst-on-toys-games-shopify) and [khakhra](/blog/gst-on-packaged-food-snacks-shopify).

## FAQ

### Do nil rated products need an HSN code?

Yes, in most cases. Rule 49 asks for it on a bill of supply, and Table 12 of GSTR-1 is organized by HSN.

### Are all puja items GST-free?

No. The notification names specific items, such as roli, kalava, wicks for diyas and sacred thread. Incense sticks aren’t in that entry.

### Do I need GST registration if I sell only exempt goods?

[Section 23](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section23_v1.00.html) says a person dealing exclusively in goods that are wholly exempt or not liable to tax isn’t liable to register. One taxable product changes that, so check with your CA.

### Is a zero-rated export the same as a nil rated sale?

No. An export is zero rated, keeps its input tax credit and goes in the export table. See [zero GST on export orders](/blog/zero-gst-export-orders-shopify).

**Related:** [Bill of Supply on Shopify: Format and Setup](/blog/bill-of-supply-shopify) · [HSN Codes for Common Shopify Product Types](/blog/hsn-codes-shopify-products) · [GST Showing Zero on Your Invoice? Fix It](/blog/gst-showing-zero-on-invoice) · [Rule 42: When Exempt Income Cuts Your ITC](/blog/rule-42-common-credit-reversal)
