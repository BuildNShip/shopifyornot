---
title: "One HSN Code for Every Product: Rules and Defaults"
description: "Can you use the same HSN code for all products on Shopify? When one code is right, how to set a default HSN, and when to use collection rules in GST Pro."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "HSN Codes", "GST", "Collection Rules"]
keywords: ["same hsn code for all products", "default hsn code", "hsn code by collection", "hsn code for custom items"]
readingTime: "7 min read"
cover:
    url: "/blog/hsn-collection-rules-default-hsn.webp"
    alt: "Poster reading “One HSN every product” beside a checklist: default HSN – catch-all; collection – rule; one product – by hand; rate – check it"
---

You can use the same HSN code for all products only if everything you sell really falls under that code. If it does, set it once as the default HSN in [GST Pro](https://apps.shopify.com/gst-invoice-pro) and you’re done; if it doesn’t, use one collection rule per product type and keep the default as a safety net.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.** They’re for the current version, where the menu shows **Products & HSN**. If yours shows **Products**, see [the last step](#if-your-menu-shows-products-instead).

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao runs Saanjh Cotton Co. in Bengaluru. She launched with knitted T-shirts only, so she set 6109 as her default HSN and forgot about it. A year later she added bedsheets. Nothing looked broken: no product showed as missing a code, and no invoice failed. But every bedsheet went out with the T-shirt code.

That’s the catch with a default. It fills the gap quietly, whether or not the code is right.

## Can you use the same HSN code for all products?

The code follows the product, not the store. A shop selling only knitted T-shirts can use one heading, 6109. Add bed linen and you need 6302 as well. Our [list of HSN codes for common Shopify products](/blog/hsn-codes-shopify-products) has the headings, and the GST portal’s [HSN search](https://services.gst.gov.in/services/searchhsnsac) lets you look up others. Confirm the final codes with your CA.

It matters because the HSN code is one of the details [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for on a tax invoice. In GST Pro it also sets the rate, so a wrong code can mean wrong tax.

| What you sell | Best setup |
| --- | --- |
| Everything under one code | Default HSN only |
| A few product types, already in collections | One collection rule per type, plus a default |
| A large catalogue that isn’t in collections | [CSV bulk update](/blog/bulk-update-hsn-codes-csv-shopify), plus a default |
| One odd product | A manual override on that product |

## Set one default HSN for the whole store

First add the code and its rate:

1. Go to **Products & HSN** and open the **All HSN’s** tab.
2. Click **Add HSN**, then **Find HSN**, and type a code or a description.
3. Pick the match and check the **GST Rate**. Correct it if needed.
4. Click **Save Changes**.

Then make it the default:

1. Open the **Collection Rules** tab.
2. In the **Apply Default HSN** card, turn the switch on.
3. Click **Pick default HSN**, choose your code and click **Save**.

The card then shows how many products and variants rely on the default. Per the [default HSN guide](https://docs.gstproindia.com/docs/default-hsn-and-custom-items-18e579d4-185a-45b7-91ec-248fee02ad7b), it also covers products you add later and custom items typed into an order. Without a default, those lines print with no HSN and are taxed at a fallback rate of 18%.

## Use collection rules when you sell more than one type

A collection rule gives one HSN to every product in the collections you choose. New products added to those collections pick up the code by themselves.

1. On **Collection Rules**, click **New Rule** (or **Create rules** if it’s your first).
2. Enter a **Rule name**, such as “Bed linen”.
3. Under **Applying to collections**, add one or more Shopify collections. Manual and automated collections both work.
4. Under **HSN to be set by Rule**, click **Select HSN** and pick the code.
5. Check the **Results** panel. It shows how many products the rule covers, and which ones a higher rule or a manual override already claims.
6. Click **Save**.

**Order matters.** If a product sits in two collections, the first matching rule from the top wins. Put “Silk sarees” above “All sarees”, then save.

**One variant is different?** Use **Add Exception** on the rule. It matches on the variant’s name, for example variants that contain “Silk”. See the [collection rules guide](https://docs.gstproindia.com/docs/assign-hsn-codes-with-collection-rules-efe219dd-5a11-49e7-a7e5-0aabef965915).

## Which HSN wins?

GST Pro uses the first of these that applies, per [how HSN classification works](https://docs.gstproindia.com/docs/how-hsn-classification-works-5e32371a-242e-4553-ab70-042b01426444):

1. A manual override on the product or variant.
2. The first matching collection rule.
3. A code stored on the product without an override, such as one picked in the **HSN Code** block in the Shopify admin.
4. The default HSN.
5. Nothing. The product shows as **Missing**.

So a default never overwrites a rule, and a rule never overwrites a manual override. If a rule seems to be ignored, look for an override: on the **Products** tab, filter **HSN Source** by **Manual Override**.

The third one can confuse you. A stored code doesn’t appear in the **Source** column, so a product can say “Default HSN” there while its invoices print something else. To clear it, tick the product, click **Edit HSN Manually**, turn **Manually override** off and click **Remove Override from Selected Products**.

## Same code, but the rate changes with price

You don’t need two HSN codes for cheap and expensive kurtas. Edit the code on **All HSN’s**, turn on **GST rate varies with selling price**, and fill in the threshold and the lower rate. It works with rules and with the default.

On this version, the [lower rate applies at or below the threshold](https://docs.gstproindia.com/docs/gst-rates-that-vary-with-selling-price-b418887f-f588-45af-b954-dba279734032), and the app compares the price of one unit after discounts. For a slab of “up to ₹2,500”, enter **2500**. The earlier version treats the threshold differently, which is why our [clothing and footwear GST guide](/blog/gst-pro-clothing-footwear-gst-slabs) uses 2501 for its **I sell clothes / footwear** setting. Place test orders at the threshold and just above it.

## The suggested GST rate looks wrong

When you pick a code in **Find HSN**, GST Pro fills in a suggested rate. The [docs say](https://docs.gstproindia.com/docs/add-hsn-codes-and-gst-rates-a0f978a5-4edf-4c65-8538-4adbb7cb02ad) these come from a master list and can be out of date or too general for your product. Type over it with the rate your CA confirms.

Already saved it? Edit the rate on **All HSN’s**. It applies to every product on that code, on invoices you print from then on. That includes reprints of older orders, so tell your CA if you’ve already filed for them.

## If your menu shows “Products” instead

That’s the earlier version. It has no collection rules. Use **Products → More Actions → Bulk Edit for All Products** for one code everywhere, and **Settings → Taxes → Default GST Rate** for new products and custom items. The steps are in [adding HSN codes and GST rates](/blog/gst-pro-hsn-codes-gst-rates).

## How Ananya handles it now

Ananya added 6302 to her HSN list with the rate her CA gave her, then made two rules: “T-shirts” and “Bed linen”. She kept 6109 as the default, since T-shirts are still most of what she sells. She reprinted one bedsheet invoice to check the code, and gave her CA the list of bedsheet orders already reported under the wrong one.

Now a launch has one extra step. New products go into a collection that has a rule, and she then looks for **Default HSN** in the **Source** column. Anything new there needs a rule of its own.

For one product with two codes, see [different HSN codes for variants](/blog/different-hsn-for-variants-shopify).

## FAQ

### Can I use one HSN code for my whole Shopify store?

Yes, if every product belongs under that code. Add it with its rate, then set it as the default HSN. If you sell different kinds of products, each needs its own code.

### Will new products get the HSN code automatically?

Yes, if they’re in a collection with a rule, or if a default HSN is on. Codes set by CSV or by hand apply only to the products you set them on.

### What HSN code do custom items on an order get?

The default HSN, because a custom item has no product record for a rule to match. To change one order, open its print page, click **Edit HSN & GST**, then **Edit HSN** next to the item.

### Why is my collection rule not applying?

Usually a higher rule or a manual override already covers the product. The rule’s **Results** panel shows both.

### Does GST Pro copy the HS code from my Shopify product?

Not on the current version. It keeps its own HSN list, and Shopify’s harmonized system code is separate. The earlier version has a manual sync.

**Related:** [How to Add HSN Codes and GST Rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates) · [HSN Codes for Common Shopify Product Types](/blog/hsn-codes-shopify-products) · [Clothing and Footwear GST by Price in GST Pro](/blog/gst-pro-clothing-footwear-gst-slabs) · [Bulk Update HSN Codes with a CSV on Shopify](/blog/bulk-update-hsn-codes-csv-shopify)
