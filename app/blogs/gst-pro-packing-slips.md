---
title: "Packing Slips in GST Pro: From, To and No Prices"
description: "Set up a GST packing slip on Shopify with From and To addresses and no prices: choose the template, hide columns, print in bulk and add a COD amount."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Packing Slips", "Printing", "Warehouse"]
keywords: ["gst packing slip shopify", "packing slip without price", "packing slip from and to address", "shopify packing slip 4x6"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-packing-slips.webp"
    alt: "Poster reading “Packing slip from and to” beside a checklist: from – your store; to – the buyer; items – quantity; prices – none"
---

To make a GST packing slip Shopify packers can read at a glance, with From, To and no prices, use the **Packing Slip** template in [GST Pro](https://apps.shopify.com/gst-invoice-pro). It lists the items without tax details. Then show the seller and shipping blocks, rename them “From” and “To”, and hide any column your packer doesn’t need.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. If you only need a plain item list, Shopify’s own slip may be enough, and we cover that too.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and the Shopify Help Center on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao of Saanjh Cotton Co. in Bengaluru gets a lot of gift orders for bed linen before the festive season. Her packers were using a spare copy of the GST invoice as the packing list, and twice it went into a gift box. The person who opened the gift saw the price.

She wants a sheet with who it’s from, who it’s going to, and what’s inside. No prices, no tax.

## What a packing slip is, and isn’t

| Document | What it’s for | Shows tax? |
| --- | --- | --- |
| **Packing slip** | Tells the packer or receiver what’s in the box | No |
| **Tax invoice** | The legal record of the sale | Yes |
| **Delivery challan** | Goods moving without a sale, such as stock to your own godown | In some cases |

A packing slip doesn’t replace the other two. [Section 31](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) still asks for a tax invoice for the sale, so send it by email or in an outer pouch if you don’t want it in the gift box. Goods in transit need an invoice, bill of supply or challan with them, so check with your courier before you leave the invoice out.

A challan has [its own required details](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule55_v1.00.html). Our guide to [delivery challans for stock transfers](/blog/stock-transfer-delivery-challan-shopify) covers when you need one.

## Try Shopify’s own slip first

Shopify prints packing slips for free. In **Orders**, select the orders and click **Print > Print packing slips**. You can choose [A4, Letter or 4 × 6 thermal paper](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents), and an order with several shipments can have a slip for each.

To change it, go to **Settings > Shipping and delivery**, click the template under **Documents**, and [edit its code](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates).

Use GST Pro’s slip instead when you want to print it along with the GST invoice, change it without code, or email it as a PDF.

## Set up your GST packing slip for Shopify

### 1. Choose the template

1. In GST Pro, go to **Templates** and open the **Packing Slip** tab.
2. Click **Preview & Personalize** on a design to see it with your own data.
3. Click **Select** on the one you want. It’s now marked **Selected**.

Each document type has [its own template](https://docs.gstproindia.com/docs/choose-a-template-3dead0a9-6a71-4837-9f1a-661d7af7027e), so nothing you do here changes your GST invoice.

### 2. Add From and To

Click **Customize** and look for the address section. GST Pro’s [template guide](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa) describes these settings for the default invoice, and says other documents have similar ones.

- **Supplier Details** is you. Change the heading to “From”.
- **Shipping Details** is the receiver. Change the heading to “To”.
- **Billing Details** can be turned off. On a gift order it’s the buyer, not the receiver.
- Turn off lines you don’t want seen, such as the email.

The From address comes from **Settings → Addresses**. If it’s wrong on the slip, fix it there. For a move, see [changing your address on GST invoices](/blog/change-business-address-gst-invoice).

### 3. Remove prices and extras

The slip starts without tax details. Look at the preview for any price or total that remains, then:

- In the line items section, click the eye icon on columns you want hidden.
- Keep the product name, variant and quantity. Add the SKU if your shelves are labeled by SKU.
- Turn on the product image if your items look alike. Turn it off for labels.

Type a word such as “price” or “SKU” into **Search settings** to jump to a setting.

### 4. Test and save

Use the order picker above the preview. Try a gift order, a long order and one with a discount. Click **Save** when all three look right.

## If a setting isn’t there, ask GST Pro AI

[GST Pro AI](/blog/gst-pro-ai-invoice-template) works on packing slips and is included in every paid plan. Turn on **Code Editor**, open the **AI** tab and describe the layout.

**A slip with items:**

> Make this packing slip one column. Put “From” with our business name and address at the top left and “To” with the shipping name, address and phone at the top right. Below, list product, variant, SKU and quantity, with an empty tick box before each item. Remove all prices, totals and GST details. Show the order number in large text.

**Only addresses, no items:**

> Redesign this packing slip for a 4 × 6 inch label. Show only “To” in large text, “From” in smaller text, and the order number. No items, prices or images. Black text only.

Check the preview, then click **Save**. Leave **Code Editor** on, because the slip prints in its original design while it’s off.

You can have only one active packing slip design. If you need both versions, keep the one you print daily active. A courier’s label already carries the addresses, so many stores need just the item list.

## Show the cash to collect on COD orders

A COD amount is a price of a kind, so decide who will read the slip. If it goes inside the box, leave the amount off. If it’s for the person booking the courier, it helps.

We didn’t find a ready-made COD setting for packing slips in the docs. You can ask the AI:

> If the order still has an amount outstanding, show “Collect on delivery: ₹” and that amount in a box under the address. If it’s fully paid, show “Prepaid”.

Test it with a COD order, a prepaid order and a partly paid one before you use it. The amount the courier collects is the one booked in their system, not the one on your slip, so check that both agree.

## Print, download or email the slip

| You want | Do this |
| --- | --- |
| **One slip** | In GST Pro’s **Orders**, click **Print** and tick **Packing Slip** under **Templates** |
| **A slip and an invoice** | Tick **Invoice** as well |
| **A day’s batch** | Select orders in Shopify, click **⋯ > Print GST Invoice**, then tick **Packing Slip** |
| **Separate PDFs** | **Orders > Bulk download as ZIP**, then tick **Packing slips** |
| **An email to the warehouse** | Shopify Flow, with the document type `packing-slip` |

[Bulk printing](https://docs.gstproindia.com/docs/bulk-print-gst-invoices-5ae786a3-3e4b-4cbd-a265-9f81d2c8deae) takes up to 250 orders at a time and needs the Startup plan or above. The [ZIP export](https://docs.gstproindia.com/docs/bulk-download-documents-as-a-zip-6567f8e2-560d-4625-afcf-4370a1e47926) lets you pick a specific template, which is handy if you’ve set up two designs.

**Be careful with the automatic email.** The **Packaging slips** switch under **Automation** emails the slip to the **customer** when the order is fulfilled. It isn’t for your warehouse. Use a Flow for that, as shown in [emailing packing slips to your warehouse](/blog/email-packing-slips-warehouse-shopify).

For a label printer, set the paper to 4 × 6 in (100 × 150 mm) with no margins. Our [4x6 label guide](/blog/gst-invoice-4x6-thermal-label) has the font sizes.

## How Ananya handles it now

Ananya renamed the two address blocks, turned off billing details and kept product, size and quantity. On a gift order, the slip now shows the receiver’s name and nothing about money.

The packers print slips only. The GST invoice goes to the buyer by email, and her courier gets a copy in an outer pouch, never inside the gift. She put a “no amounts inside” note on the packing table, and she checks one gift box from each batch before it’s sealed.

## FAQ

### Is a packing slip required under GST?

The GST rules we checked ask for a tax invoice, bill of supply or delivery challan, not a packing slip. The slip is for your own packing.

### Can a packing slip replace the GST invoice?

No. It has no tax details. The sale still needs its tax invoice.

### Do packing slips use up a separate order limit?

GST Pro’s plans are based on orders a month, and packing slips are included on every plan. Bulk printing needs Startup or above.

### Can I hide the seller’s address for a gift?

You can turn off the supplier block, or only some of its lines. Keep a return address on the outside of the parcel in case it can’t be delivered.

### Why does my slip still show the old design?

Check that you clicked **Save**, and that **Code Editor** is on if you changed the slip with code or AI.

**Related:** [Print a GST Invoice on a 4x6 Thermal Label](/blog/gst-invoice-4x6-thermal-label) · [Email Packing Slips to Your Warehouse Automatically](/blog/email-packing-slips-warehouse-shopify) · [How to Bulk Print GST Invoices on Shopify](/blog/bulk-print-gst-invoices-shopify) · [Stock Transfers on Shopify: Delivery Challans and GST](/blog/stock-transfer-delivery-challan-shopify)
