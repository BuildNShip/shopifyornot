---
title: "Show MRP and Discount on a GST Invoice"
description: "Show MRP on GST invoice lines with the discount beside it, while GST stays on the selling price. One GST Pro setting, worked examples and what to test first."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GST Invoice", "Discounts", "MRP", "Invoice Template"]
keywords: ["mrp on gst invoice", "show discount on gst invoice", "compare at price on invoice", "gst on mrp or selling price"]
readingTime: "7 min read"
cover:
    url: "/blog/mrp-discount-on-gst-invoice.webp"
    alt: "Poster reading “Show MRP and discount” beside a checklist: MRP – compare-at price; discount – the gap; GST – on selling price; setting – taxes page"
---

To show MRP on GST invoice lines, turn on **Compare at price as rate** in GST Pro under **Settings → Taxes**. The product’s compare-at price becomes the item rate, the gap to your selling price shows as a discount, and GST is still worked out on the selling price.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build. We’re a Shopify agency running stores for Indian brands, and we use it across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and [section 15 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru sells a kurta with ₹1,999 on the tag for ₹1,499 online. The product page shows both prices. The invoice in the parcel says ₹1,499 and nothing else. Customers buying gifts asked where the ₹500 off had gone, and a boutique wanted to see the MRP next to its price. She wanted the discount on the invoice, without paying GST on ₹1,999.

## Do you have to show MRP on an invoice?

GST law doesn’t ask for it. [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) wants the total value and the taxable value “taking into account discount or abatement, if any”, along with the rate and tax. MRP isn’t on the list, so this is a choice you make for the customer’s sake.

## Is GST charged on MRP or the selling price?

On the selling price. [Section 15(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html) values a normal sale at the price actually paid or payable. Section 15(3)(a) leaves out a discount given before or at the time of supply, as long as it’s recorded in the invoice.

That second part is the reason to keep the discount visible once the rate column shows MRP. An invoice with a ₹1,999 rate, a ₹1,499 total and no discount line leaves the reader guessing. Our guide to [GST on discounts and free gifts](/blog/gst-on-discounts-free-gifts-shopify) covers coupons, buy-one-get-one offers and discounts given later.

## How to show MRP on GST invoice lines

### Step 1: Fill in the compare-at price

GST Pro reads the price from Shopify’s compare-at field.

1. In Shopify, go to **Products** and open the product. For a variant, pick it from the variant list.
2. In the **Price** section, enter the MRP in **Compare-at price** and what you charge in **Price**.
3. Save.

[Shopify’s sale price guide](https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing) says the compare-at price must be higher than the price for the sale to show, and that you can bulk edit it for many products.

**From January 1, 2027, check this with a lawyer.** India’s amended e-commerce rules ask you to show the lowest price of the last 30 days when you announce a price cut, and they don’t say how a crossed-out MRP is treated. Our [e-commerce rules checklist](/blog/ecommerce-rules-2027-shopify-india) explains the open question, and our guide to [MRP, origin and importer details](/blog/product-page-legal-metrology-shopify) covers the product page.

Shopify doesn’t know what an MRP is. It’s a “was” price field, so make sure the number you put there is the real MRP on the tag.

### Step 2: Turn on the setting

1. In GST Pro, go to **Settings → Taxes**.
2. Turn on **Compare at price as rate**.
3. Click **Save**.

The [tax settings doc](https://docs.gstproindia.com/docs/tax-settings-242f8448-4268-4faf-9cbf-9e0fea618cb0) describes exactly this: the compare-at price is used as the item rate, the difference shows as a discount, and the tax is calculated on the selling price.

### Step 3: Check the discount column

1. Go to **Templates → Invoice** and click **Customize**.
2. Open **Line Items → Line Items Order**.
3. Make sure **discount** is visible. The eye icon hides or shows a column.
4. Under **Order Totals → Totals Order**, check that the discount line is showing too, if you want it in the totals.
5. Pick a discounted order in the preview, then click **Save**.

You can also rename the unit price column to “MRP” in the template’s labels. Only do that if every product has a compare-at price.

## What the numbers look like

These use an illustrative 5% rate, with GST included in the price.

| | Setting off | Setting on |
| --- | --- | --- |
| Rate shown | ₹1,499 | ₹1,999 |
| Discount shown | None | ₹500 |
| Taxable value | ₹1,427.62 | ₹1,427.62 |
| GST at 5% | ₹71.38 | ₹71.38 |
| Customer paid | ₹1,499 | ₹1,499 |

Only the first two rows change. Some templates show rates before tax, so your rate and discount figures may look different. The taxable value, tax and total shouldn’t move at all. If they do, something else is wrong: see [why an invoice doesn’t match the order](/blog/gst-invoice-not-matching-shopify-order).

### With a coupon on top

Say the customer also uses a 10% code. They pay ₹1,349.10, which is ₹1,284.86 plus ₹64.24 GST. The invoice now has two reductions to explain: ₹500 from the MRP and ₹149.90 from the code. The docs don’t spell out how the two are laid out together, so preview one such order before you switch this on for everyone.

## Products without a compare-at price

The setting has nothing to work with if the field is empty. The docs don’t cover this case, so check one of those products in the preview. You’d expect the selling price as the rate and no discount.

A mixed order can then confuse people, with an MRP on one line and a selling price on the next. Either fill in the field for the whole catalog, or use the lighter option below.

## Effect on price-based GST rates

Clothing and footwear can carry a lower rate below a price threshold. Showing MRP doesn’t push an item into the higher slab. GST Pro’s [price-based rate doc](https://docs.gstproindia.com/docs/gst-rates-that-vary-with-selling-price-b418887f-f588-45af-b954-dba279734032) says the comparison uses the price of one unit **after discounts**.

So with a ₹2,500 threshold, a kurta with an MRP of ₹2,999 sold at ₹2,399 stays in the lower slab. The invoice will show a rate above ₹2,500 with the lower GST rate beside it, which can prompt a question from a buyer’s accountant. The visible discount answers it. See [clothing and footwear GST by price](/blog/gst-pro-clothing-footwear-gst-slabs).

## A lighter option: show it as a detail

If you only want customers to see the MRP, leave the tax setting off. In the template, open **Line Items → Options** and turn on the compare-at price. It prints as an extra product detail, and the rate stays your selling price.

| You want | Use |
| --- | --- |
| MRP as the rate, with a discount amount | **Compare at price as rate** in tax settings |
| Selling price as the rate, MRP for information | Compare-at price under **Line Items → Options** |
| Only checkout coupons shown | Neither; keep the discount column on |

## Before you switch it on

- **It applies to past orders too.** Tax settings affect documents you generate from then on, including reprints. A reprinted October invoice may look different from the one you sent.
- **Reports use today’s compare-at price.** Shopify keeps the price each order was sold at, but not the compare-at price it had then. So a report for an old order shows the product’s current compare-at price. Generate and save the month’s reports before you change compare-at prices, for example before a sale.
- **Tell your CA.** The tax doesn’t change, but the invoice will. GST Pro’s docs suggest the same.
- **Test three orders:** one plain sale, one with a coupon, and one with a product that has no compare-at price. If you sell across State lines, include an IGST order.

## How Ananya handles it now

She filled in the tag price for all 140 kurta variants with Shopify’s bulk editor, then turned on **Compare at price as rate**. Her test invoice showed ₹1,999, a ₹500 discount and the same ₹71.38 of GST as before.

Her bed linen has no MRP tag, so she left the unit price column’s label alone. Now a new product isn’t published until its compare-at price matches the tag, and she never raises that figure for a sale. The number on the invoice is the one on the kurta.

Selling outside India? See [showing the original price on a Shopify invoice](/blog/show-original-price-shopify-invoice).

For an order-wide code on items at 5% and 18%, see [splitting an order discount across GST rates](/blog/gst-order-discount-mixed-rates).

## FAQ

### Is GST calculated on MRP or the discounted price?

The discounted price, when the discount is given at or before the sale and recorded on the invoice.

### Is it compulsory to show MRP on a GST invoice?

Rule 46 doesn’t list MRP among the required details.

### Why does my invoice show a higher price than the customer paid?

**Compare at price as rate** is probably on. The rate is the compare-at price, and the difference appears as a discount. Turn it off to show the selling price.

### Does showing MRP change my GSTR-1?

The setting changes the rate and discount shown, not the tax or total, according to GST Pro’s docs. Compare one report before and after to be sure. Reports take the product’s current compare-at price, so if you’ve changed it since, an old order’s rate and discount can differ from the invoice you sent.

### Can I show MRP for only some products?

The setting is for the whole store. Leaving the compare-at price empty on a product means it has no MRP to show, so preview one first.

**Related:** [GST on Discounts, Free Gifts and Samples on Shopify](/blog/gst-on-discounts-free-gifts-shopify) · [How to Customize Your GST Invoice Template in GST Pro](/blog/gst-pro-customize-invoice-template) · [Clothing and Footwear GST by Price in GST Pro](/blog/gst-pro-clothing-footwear-gst-slabs) · [GST Invoice Total Not Matching the Shopify Order?](/blog/gst-invoice-not-matching-shopify-order)
