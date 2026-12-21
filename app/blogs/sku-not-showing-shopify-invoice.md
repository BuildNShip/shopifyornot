---
title: "SKU Not Showing on Your Shopify Invoice?"
description: "SKU not showing on your invoice? Turn on the SKU setting in the template, add SKUs to every Shopify variant, and see why older orders can still print it blank."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "SKU", "Invoice Template", "Troubleshooting"]
keywords: ["sku not showing on invoice", "add sku to shopify invoice", "show sku on gst invoice", "po number on invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/sku-not-showing-shopify-invoice.webp"
    alt: "Poster reading “SKU not showing?” beside a checklist: template – show SKU; variant – has a SKU?; old orders – may stay blank; new orders – show it"
---

If your SKU is not showing on an invoice, either the SKU setting is off in the invoice template, or the variant had no SKU in Shopify when the order was placed. Turn the setting on first. If some lines are still blank, add the missing SKUs to those variants and test with a new order.

The steps here are for [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and [Shopify’s SKU help page](https://help.shopify.com/en/manual/products/details/sku) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao of Saanjh Cotton Co. in Bengaluru supplies kurtas to a boutique that checks each delivery by SKU. The boutique asked for SKUs on the invoice, so she turned them on in her template and reprinted its last order.

Four lines showed a SKU. Two didn’t. Both were a new block-print kurta, and when she opened it in Shopify, the SKUs were right there. She had added them the day after the boutique ordered.

## Step 1: Turn on the SKU in your invoice template

1. In GST Pro, go to **Templates** and open the **Invoice** tab.
2. Click **Customize** on the active template.
3. Go to **Line Items → Options** and turn on **Show Product SKU**.
4. Use the order picker above the preview to choose an order whose products have SKUs.
5. Click **Save**.

That path is for the default Bold template. Others have similar sections, so type “SKU” in **Search settings** if yours looks different.

Nothing changes on your invoices until you click **Save**. Each document type has its own template too, so to see SKUs on packing slips or credit notes, repeat this on the **Packing Slip** and **Refund** tabs.

**Still not there?** Check that you edited the template marked **Selected**. Changes stay with the template you made them on, and [every print, download and email uses the selected one](https://docs.gstproindia.com/docs/choose-a-template-3dead0a9-6a71-4837-9f1a-661d7af7027e).

**No setting at all?** Some templates show a message that they have no no-code customizations. [Choose another template, or edit this one](https://docs.gstproindia.com/docs/no-code-customizations-unavailable-b1694fe7-9bbd-4814-a9f2-be0717b2e2ef) with GST Pro AI, which is on paid plans, or in the Code Editor.

## Step 2: Check that every variant has a SKU

If some lines print a SKU and others don’t, the setting works and the gaps are in your products.

Shopify keeps SKUs on the **variant**. A kurta in five sizes needs five of them, and a SKU on size M does nothing for size L. SKUs aren’t required in Shopify, so it’s easy to miss some.

1. In your Shopify admin, go to **Products** and open the product.
2. In the variant list, click the variant.
3. In the **Inventory** section, click **SKU**, enter it and click **Save**.

For many products, use Shopify’s bulk editor or a CSV import. Give each variant a unique SKU. Shopify suggests keeping them short, such as no more than 16 characters, which also helps them fit on an invoice line.

**Custom items** are different. They’re lines typed into an order by hand, with no product behind them, so there’s no variant SKU to show. If a buyer needs a code on that line, put it in the item’s name.

## Step 3: Why is an old order still missing the SKU?

Because Shopify records the SKU with the sale. Its SKU help page says the report column **Product variant SKU at time of sale** stays empty for orders placed before you added the SKU. In the order data that apps read, each [line item](https://shopify.dev/docs/api/admin-graphql/latest/objects/LineItem) carries its own SKU field, separate from the link to the live variant.

So there are two different moments to think about:

| What you change | Effect on old orders |
| --- | --- |
| The invoice template | Applies the next time you print any order, old or new |
| A SKU on the product | Expect it on new orders. Older orders can stay blank, or keep the earlier SKU |

GST Pro’s docs don’t say what a reprint does after you change a product’s SKU, so print one affected order and look before you promise a buyer anything.

If it’s still blank, send the buyer a short list matching product names to SKUs along with the invoice. Don’t cancel and recreate a completed order just to fill in a code: that creates a second sale to account for.

## Does a GST invoice need a SKU?

No. [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for the HSN code, a description and the quantity. The SKU is your own code, so a missing one doesn’t make the invoice incomplete.

Don’t use one in place of the other. The **HS Code** column must show the product’s HSN, not your SKU. If that’s the blank one, see [adding HSN codes in GST Pro](/blog/gst-pro-hsn-codes-gst-rates).

A SKU is still worth printing if you sell wholesale, handle many returns, or pack from the invoice. If customers never use it, leave it off and keep the lines short.

## PO number, barcode and other details

Other fields buyers ask for are in the same editor:

| Detail | Where to turn it on |
| --- | --- |
| PO number | **Overview → Invoice Details → Show PO Number** |
| Order number, tracking, order tags | **Overview → Invoice Details** |
| Product barcode, vendor, weight, image | **Line Items → Options** |
| Batch number, material and other metafields | **Line Items → Item Metafields** |

The same rule applies to each one: the detail must be on the order or product before it can print. You can also sort lines by SKU with **Sort Line Items By**, which makes picking quicker.

For metafields, see [showing Shopify metafields on GST invoices](/blog/show-metafields-shopify-gst-invoice). For notes, tags and cart fields, see [order notes, tags and custom fields](/blog/gst-pro-order-notes-tags-invoice).

## How Ananya handles it now

She reprinted the boutique’s order once to be sure, and the two lines were still blank. She sent the boutique the SKUs for that kurta by email, and left the order alone.

Then she changed her launch routine. Before a new product goes live, every variant has a SKU and an HSN code. She places one test order, prints the invoice and checks that each line has both. She also turned on SKUs for her packing slips, so her packer and the boutique now check the same codes.

SKUs also make a [pick list](/blog/shopify-pick-list) far quicker to use.

## FAQ

### How do I add the SKU to my Shopify invoice?

In GST Pro, open **Templates → Invoice → Customize**, then **Line Items → Options**, and turn on **Show Product SKU**. Save and print an order again.

### Why does the SKU show for some products and not others?

Those variants probably had no SKU when the order was placed. Open each variant in Shopify and check its **Inventory** section.

### I added the SKU today. Will last week’s invoice show it?

It may not. Shopify records the SKU at the time of sale, so orders placed before you added it can stay blank. Reprint one to check.

### Is the SKU the same as the HSN code?

No. A SKU is your own code for tracking stock. An HSN code is the official classification for tax, and it’s the one Rule 46 asks for.

### Can I show the SKU on the packing slip but not the invoice?

Yes. Each document type has its own template, so turn the setting on in one and leave it off in the other.

**Related:** [Order Notes, Tags and Custom Fields on GST Invoices](/blog/gst-pro-order-notes-tags-invoice) · [How to Show Shopify Metafields on GST Invoices](/blog/show-metafields-shopify-gst-invoice) · [How to Customize Your GST Invoice Template in GST Pro](/blog/gst-pro-customize-invoice-template) · [How to Add HSN Codes and GST Rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates)
