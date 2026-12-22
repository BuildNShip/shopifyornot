---
title: "GST on Bundles and Gift Hampers on Shopify"
description: "Mixed supply GST for Shopify bundles: how gift hampers and combo offers are taxed, composite vs mixed supply, the highest-rate rule and separate pricing."
date: "2026-12-08"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Composite and Mixed Supply", "GST Pro"]
keywords: ["mixed supply gst", "composite supply gst", "gst on gift hamper", "gst on combo offers"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-bundles-gift-hampers-shopify.webp"
    alt: "Poster-style cover: “One box, one rate?” in red beside a hamper list of a kurta, a cushion cover and sweets at one price."
---

For Diwali, Ananya put a kurta, a cushion cover and a box of sweets in a gift box and sold the lot at one price. Mixed supply GST rules decide what rate that hamper carries, and the answer isn’t each item’s own rate. The same question applies, more quietly, to her “kurta + dupatta” combo.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Her Diwali hamper holds one of her kurtas, a cushion cover, a box of sweets she buys from a local maker and a printed gift box, all for one price. She also sells a kurta with a matching dupatta as a combo at a single price.

The kurta, the cushion cover and the sweets each have their own HSN code and rate. Which rate goes on the hamper’s invoice? Would listing each item’s price separately change the answer? And how should the combo be set up in Shopify and in her invoicing app?

## What are composite and mixed supplies?

The CGST Act defines two kinds of bundles:

- **Composite supply** ([Section 2(30)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html)): two or more taxable supplies that are “naturally bundled” and supplied together in the ordinary course of business, one of which is a **principal supply**. The Act’s own illustration is goods that are packed and transported with insurance: the goods are the principal supply.
- **Mixed supply** ([Section 2(74)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html)): two or more individual supplies made together “for a single price”, where the bundle isn’t a composite supply.

[Section 8](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section8_v1.00.html) then sets the tax:

| Type | Test | Taxed as |
| --- | --- | --- |
| Composite supply | Naturally bundled; one item is the principal supply | The principal supply |
| Mixed supply | Sold together for one price; not naturally bundled | The item with the highest rate of tax |

CBIC’s [flyer on composite and mixed supply](https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Composite%20supply%20&%20Mixed%20Supply-050819.pdf) adds the order of the test: first rule out a composite supply. Only then can a bundle be a mixed supply.

## Is Ananya’s Diwali hamper a mixed supply?

Very likely. The Act’s illustration for Section 2(74) reads almost like a festive hamper: a package of canned foods, sweets, chocolates, cakes, dry fruits, aerated drinks and fruit juices “supplied for a single price is a mixed supply”. Each item can be sold separately and doesn’t depend on the others.

Ananya’s hamper fits that pattern. Nobody buys a kurta expecting a box of sweets with it, so they aren’t naturally bundled, and the hamper has one price. Treated as a mixed supply, the whole hamper is taxed at the rate of whichever item carries the **highest** rate.

To find that rate, she and her CA look up each item’s HSN code in the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac) and take the highest. We aren’t quoting rates here because they depend on each item’s exact classification. Our guide to [HSN codes for common Shopify products](/blog/hsn-codes-shopify-products) helps with the codes.

Example: the hamper sells at a taxable value of ₹3,000. Say the sweets carry the lowest rate, the cushion cover a middle rate and the kurta the highest. The full ₹3,000 is then taxed at the kurta’s rate, including the value of the sweets.

**The gift box:** it’s packing, not a separate gift. The Section 2(30) illustration treats packing materials as part of the supply of the goods they hold. So the box most likely goes with the hamper rather than being taxed on its own. Her CA confirms this for printed or premium boxes.

## Does pricing each item separately avoid mixed supply?

It can. The same Section 2(74) illustration ends: “It shall not be a mixed supply if these items are supplied separately.” CBIC’s flyer also quotes two related positions:

- In a bundle of services, it is “fully justifiable” to charge for each element separately “as long as there is no attempt to offload the value” of one item onto another taxed at a lower rate.
- Circular 47/21/2018-GST, as the flyer quotes it, says that where goods and services are supplied together and their values are shown separately, each is taxed at its own rate. That clarification was about car servicing, and the circular says each case depends on its facts.

So a hamper whose invoice shows the kurta, the cushion cover and the sweets at their own prices, each a fair price, has a reasonable case to be taxed item by item. A single hamper price split arbitrarily, with most of the value moved onto the lowest-rate item, doesn’t. We didn’t find a CBIC ruling that settles separate prices on one invoice for every case, so Ananya agreed the approach with her CA before Diwali.

## What about the kurta + dupatta combo?

Here the composite question is closer. A kurta set with a matching dupatta is often sold together, and CBIC’s flyer lists signs of natural bundling:

- a single price;
- the items are advertised as a package;
- the items aren’t available separately;
- removing one would change the nature of what’s supplied.

If Ananya also sells the dupatta on its own, the combo looks less like a natural bundle and more like a mixed supply. Since both pieces are apparel, the classification may not change the rate in many cases, but one detail can: price.

Since September 22, 2025, readymade garments sold at up to ₹2,500 per piece are taxed at a lower rate than those above, per the government’s [textiles factsheet](https://pib.gov.in/FactsheetDetails.aspx?Id=150293). A combo at one price doesn’t say what each piece sold for.

Example: the combo sells for ₹2,800. Priced separately as a ₹1,900 kurta and a ₹900 dupatta, each piece is under ₹2,500. Priced as one ₹2,800 combo, it isn’t clear which value the per-piece test uses. Her CA decides. See [clothing and footwear GST by price](/blog/gst-pro-clothing-footwear-gst-slabs) for how the slabs work.

Buy-one-get-one offers are a separate question, covered in our guide to [GST on discounts and free gifts](/blog/gst-on-discounts-free-gifts-shopify).

## How Ananya handles it on Shopify

Shopify’s help center describes a [bundle](https://help.shopify.com/en/manual/products/bundles) as “a set of two or more related products, commonly offered at a discount”, and says you need a bundles app installed to create one. Its free [Shopify Bundles](https://help.shopify.com/en/manual/products/bundles/shopify-bundles) app makes fixed bundles and multipacks. According to that page, orders list the individual items’ SKUs, and a discount on the bundle is allocated to the components by weighted price, with “taxes calculate on the individual components”.

That gives Ananya two ways to set up the hamper:

- **As a bundle:** orders show each component, and Shopify calculates tax per component. That matches the separately priced approach, so she only does this if her CA agrees with it.
- **As one product:** the hamper is a single product with one price, which fits treating it as a mixed supply at the highest rate.

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t issue GST-compliant invoices or file returns.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) issues the GST invoice for every order, with CGST + SGST or IGST by place of supply. In GST Pro 2.0, where the menu shows **Products & HSN**, the rate belongs to the HSN code, and a product takes the rate of the HSN assigned to it ([GST Pro docs](https://docs.gstproindia.com/docs/how-hsn-classification-works-5e32371a-242e-4553-ab70-042b01426444)). The practical result:

- **A hamper sold as one product** gets one HSN code and so one rate. Ananya adds the HSN her CA chose under **All HSN’s**, checks that its rate is the highest item’s rate, and assigns it to the hamper with a manual override, so no collection rule gives it a kurta code. See [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).
- **Price-based rates:** if the hamper’s HSN has **GST rate varies with selling price** turned on, GST Pro picks the rate by the line’s selling price, which may not suit a mixed bundle. On the earlier version (V1), where the menu shows **Products**, the same check applies to the **GST** and **Min GST** fields when **I sell clothes / footwear** is on.
- **Test invoices:** she placed one test order for each Diwali product and checked the HSN, rate and tax split on the invoice before launch.

Whichever way you list a bundle, decide the tax treatment first, then set up the product to match it.

## Good to know

- **Shipping on a hamper order:** see [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).
- **Hampers bought by companies:** a business buyer with a GSTIN needs a full tax invoice; see [what a GST invoice must show](/blog/gst-invoice-format).
- **Exempt items in a hamper:** if one item may be exempt, ask your CA how the highest-rate rule applies to the hamper.
- **Gift cards in a hamper:** these follow separate rules; see [GST on Shopify gift cards and vouchers](/blog/gst-on-gift-cards-vouchers-shopify).

Putting food in the hamper? Check [the FSSAI number rules for invoices](/blog/fssai-number-on-invoice).

Worked gift-set examples: [a skincare box](/blog/gst-on-cosmetics-skincare-shopify) and [a festive sweet box](/blog/gst-on-packaged-food-snacks-shopify).

## FAQ

### What is the GST rate on a gift hamper?

If it’s a mixed supply sold for one price, the rate of the highest-taxed item in it. Check each item’s rate on the GST portal’s rate search.

### What is the difference between composite and mixed supply?

A composite supply is naturally bundled with one principal item and is taxed at that item’s rate. A mixed supply isn’t naturally bundled, is sold for one price, and is taxed at the highest rate among its items.

### Can I avoid the highest rate by pricing items separately?

The Act says items supplied separately aren’t a mixed supply, and CBIC accepts separate charges where values aren’t shifted to lower-rate items. Agree the approach with your CA.

### Is a combo offer a composite supply?

It depends on the facts. If the items are usually sold together and not separately, it may be composite. If each is also sold alone, it’s more likely a mixed supply.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [GST on Discounts, Free Gifts and Samples on Shopify](/blog/gst-on-discounts-free-gifts-shopify) · [Clothing and Footwear GST by Price in GST Pro](/blog/gst-pro-clothing-footwear-gst-slabs).
