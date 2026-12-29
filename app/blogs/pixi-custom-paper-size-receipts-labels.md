---
title: "Shopify Receipts and Labels at Any Paper Size With Pixi"
description: "Shopify receipt paper size stuck at A4 or Letter? Set a custom page size in inches in Pixi for 58 mm or 80 mm rolls and 4×6 labels, with a mm-to-inch table."
date: "2026-12-29"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Thermal Printer", "Printing", "Receipts", "Packing Slip"]
keywords: ["shopify receipt paper size", "80mm receipt shopify", "custom paper size pixi", "4x6 packing slip shopify"]
readingTime: "6 min read"
cover:
    url: "/blog/pixi-custom-paper-size-receipts-labels.webp"
    alt: "Poster reading “Any paper size” beside a checklist: 58 mm roll – 2.28 in; 80 mm roll – 3.15 in; 4 x 6 label – 4 x 6 in; minimum – 1 in a side"
---

To change your Shopify receipt paper size in Pixi, turn on **PDF size customization** in **Settings**, then open the template’s customize panel and set **Page size** to **Custom** with a width and height in inches. Shopify’s own document printing stops at three sizes (4 × 6, Letter and A4), so a custom size is how you get an 80 mm roll receipt or any other paper you have.

This guide covers the setting, the conversions for common rolls and labels, the print dialog, and what to do when a layout breaks. It uses [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer). We’re a Shopify agency, and we build Pixi Order Printer, the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) and [Shopify’s printing documents help page](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents) on December 29, 2026.**

## A receipt roll and a label printer on one packing bench

*Leon is a fictional composite, not a real client: we made him up to show a printing setup plenty of small Shopify stores end up with.*

Leon sells loose-leaf tea from Melbourne. He packs orders at one bench with two printers: a receipt printer loaded with 80 mm roll paper and a label printer loaded with 4 × 6 labels. He wants a receipt dropped in every bag and a packing slip stuck on every box.

Both came out as shrunken A4 pages: a tiny receipt in the middle of the roll, and a slip too small to read. The printers were fine. The documents were built for a page size neither printer uses.

## Do you need an app for this?

Check Shopify first. Its [document printing](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents) lets you pick a **Paper size** when you use **Print multiple documents**: **4 × 6 (Thermal)**, **8.5 × 11 (Letter)** or **8.27 × 11.69 (A4)**.

| What you want to print | Shopify’s own printing | Pixi custom page size |
| --- | --- | --- |
| Packing slip on a 4 × 6 label | Yes, choose **4 × 6 (Thermal)** | Yes |
| Packing slip on Letter or A4 | Yes | Yes |
| Receipt on a 58 mm or 80 mm roll | No such size | Yes |
| Any other label size | No such size | Yes, 1 in or more each side |

If a 4 × 6 packing slip is all you need, Shopify can do it: open the order, click **More actions → Print multiple documents**, pick the slip, choose **4 × 6 (Thermal)** and click **Continue to print**. Leon needs the roll receipt too, so he uses Pixi for both.

## Shopify receipt paper size in inches

Pixi’s custom size takes inches, and each side must be at least 1 inch. Most rolls and labels are sold in millimetres, so convert first. One inch is 25.4 mm.

| Paper | Size in mm | Width (in) | Height (in) |
| --- | --- | --- | --- |
| 58 mm receipt roll | 58 wide | 2.28 | Depends on the order |
| 80 mm receipt roll | 80 wide | 3.15 | Depends on the order |
| 4 × 6 label | 101.6 × 152.4 | 4 | 6 |
| Label sold as 100 × 150 mm | 100 × 150 | 3.94 | 5.91 |
| A6 | 105 × 148 | 4.13 | 5.83 |

Two things to watch:

- **Roll paper has no fixed height, but the page you set needs one.** Pick a height that fits a long order, then print your biggest recent order to test it. Leon starts with 3.15 × 10 in and adjusts from there.
- **Measure the label, not the backing.** If a label pack says 100 × 150 mm, use 3.94 × 5.91 rather than 4 × 6, or the content can drift onto the next label.

To work out any other size, divide the millimetres by 25.4 and round down to two decimals. Rounding down keeps content on the paper.

## Set a custom page size in Pixi

1. In Pixi, open **Settings** and turn on **PDF size customization**.
2. Open **Templates** and open the template you want, for example the invoice Leon uses as his receipt.
3. Click **Customize** to open the customize panel.
4. Under **Page size**, choose **Custom**.
5. Enter the width and the height in inches. Each must be at least 1 inch. Leon enters **3.15** and **10** for his receipt.
6. Save, then preview an order to see the new page.
7. Repeat for each template that needs its own paper. Leon sets his packing slip template to **4** × **6**.

The page size belongs to each template, so a receipt and a slip can use different paper. If you don’t have a packing slip template yet, [create one from a Final Order design](/blog/pixi-packing-slips-gift-return-forms).

This is a setting in the customize panel, not a code edit, so it doesn’t turn your template into a code-edited one.

### No setting? Use the print dialog instead

You can also leave the template alone and change the paper size in your browser or operating system’s print dialog. This works for one-off prints. A custom page size in Pixi is easier when you print every day, because the PDF itself already has the right shape and you don’t rely on the dialog each time.

## Print dialog settings for rolls and labels

Whichever way you set the size, the print dialog has the last word. Choose the receipt or label printer, then check these:

| Setting | Receipt roll | 4 × 6 label |
| --- | --- | --- |
| Paper size | The roll size your printer driver offers (80 mm or 58 mm wide) | 4 × 6 in, or your label’s size |
| Margins | None | None |
| Scale | 100% (actual size) | 100% (actual size) |
| Pages per sheet | 1 | 1 |

Use **100%** when the Pixi page matches the paper. **Fit to page** only shrinks a page that’s too big, which is how Leon got his tiny A4 receipts. On a Mac, Apple lists **Paper Size** and **Scaling** among the [print settings](https://support.apple.com/guide/mac-help/print-settings-on-mac-prtct002/mac). If your size isn’t in the list, add it in the printer’s own settings on your computer.

Print one order first, then save the settings as a preset so you don’t set them every time.

## Make the content fit a narrow page

A custom page size changes the paper, not the design. An invoice built for A4 often has several columns, which won’t fit 3.15 inches. Where your template’s customize panel has the settings:

- **Hide columns you can spare,** such as images, SKU or a separate tax column.
- **Raise the font size** and use black text in a regular weight. Thermal printers print one colour, and thin grey text fades.
- **Drop the logo** or make it small. A wide logo takes space a roll doesn’t have.
- **Test with your biggest order.** If a receipt runs onto a second page, raise the height or trim lines.

Our guide to [faint, blurry or tiny invoice printing](/blog/invoice-print-faint-blurry-tiny) shows why a full page can’t just shrink onto a roll. The [4 × 6 thermal label guide](/blog/gst-invoice-4x6-thermal-label) is written for GST invoices in India, but its font and column advice works for any label.

## If a code edit breaks the layout

On the Plus plan, you can change a template’s code or ask Pixi AI to redesign it for a narrow page. If an edit breaks the layout, go to **Templates → Customize** and click **Reset to Base**. It restores the template’s base code, and you can start again.

On lower plans, a template with code changes stops printing. If that’s what you’re seeing, read [why a Pixi template stops printing after an edit](/blog/pixi-template-stopped-printing-after-edit) before you change anything else.

## Printing receipts automatically

Leon now clicks **Print** for each order. If you’d rather have a slip come out of the printer by itself, Pixi can auto-print new orders on a Star printer through CloudPRNT, and the [Star setup](https://pixi.rldocs.com/docs/connect-a-star-printer-to-auto-print-orders-0f42d11c-9c74-4a1a-ad9c-aa2fab0442f6) has its own **Receipt size** setting. Our [Star printer guide](/blog/pixi-star-printer-auto-print-orders) walks through it.

**Related:** [Packing Slips, Gift and Return Forms in Pixi](/blog/pixi-packing-slips-gift-return-forms) · [Receipt vs Invoice on Shopify: Which to Send](/blog/receipt-vs-invoice-shopify) · [Print a Small Label for Every Item in a Shopify Order](/blog/print-product-labels-shopify-orders)
