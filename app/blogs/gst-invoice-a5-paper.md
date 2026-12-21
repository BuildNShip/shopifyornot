---
title: "Print GST Invoices on A5 Paper From Shopify"
description: "GST invoice A5 size printing from Shopify: load the tray, match the paper size and scale, fix cut-off edges, and fit two half-page invoices on one A4 sheet."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Printing", "A5 Paper", "Invoice Template"]
keywords: ["gst invoice a5 size", "a5 invoice print shopify", "gst invoice cut off when printing", "two invoices on one a4 page"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-a5-paper.webp"
    alt: "Poster reading “A5 paper GST invoice” beside a checklist: paper – A5; scale – check; columns – fewer; test – one page"
---

The GST invoice A5 size is 148 × 210 mm, half an A4 sheet, and yes, you can use it. The CGST Rules list what an invoice must say, not how big the paper is. Load A5 in the printer, choose **A5** as the paper size in the print dialog, and lower the scale to around 70%. If the side is cut off, the paper size or scale is usually what’s wrong.

This guide uses [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/), [Microsoft’s](https://support.microsoft.com/en-us/edge/print-in-microsoft-edge) and [Apple’s](https://support.apple.com/guide/mac-help/print-settings-on-mac-prtct002/mac) printing help, and the CGST Rules on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru sends a printed invoice with every T-shirt order. Most have one line, so half of each A4 sheet is empty. She bought a pack of A5 paper to save the waste.

The first print lost its right side: no total column and half a GSTIN. The second had everything on it, in a small block at the top of the sheet.

## Is an A5 GST invoice allowed?

[Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists the details a tax invoice must carry. [Rule 48](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule48_v1.00.html) covers the copies: for goods, an original for the recipient, a duplicate for the transporter and a triplicate for the supplier. Neither sets a paper size.

What matters is that every required detail is there and can be read. Our [GST invoice format guide](/blog/gst-invoice-format) lists them. For the copies your business needs, and any buyer who insists on A4, ask your CA.

## Set up a GST invoice in A5 size

GST Pro’s documents are [designed for A4](https://docs.gstproindia.com/docs/print-on-a-label-or-thermal-printer-1c8be79d-f161-48dd-9080-2b5fea25a05b), and its docs don’t have a separate A5 page. So you’re shrinking an A4 layout: 148 ÷ 210 is about 0.7, which is where 70% comes from.

1. **Load the paper.** Put A5 in the tray and slide the guides up to it. If your printer has its own paper setting, set that to A5 too.
2. **Open the invoice.** In GST Pro, go to **Orders** and click **Print** on the order.
3. **Tick one copy.** Under **Select invoice types**, tick only the copies you need.
4. Click **Print**, choose your printer and open **More settings**.
5. **Set the paper size to A5.**
6. **Set margins to Minimum.** Microsoft notes that many printers can’t print closer than about 6 mm to the edge.
7. **Set a custom scale of 70.** Look at the preview. Go up if there’s room, or down if an edge is missing.
8. **Print one order** and read the smallest line at arm’s length.

On a Mac, the system print dialog can save these choices as a preset.

### A5 isn’t in the paper list

The list comes from the printer you’ve selected, so check that first. **Save as PDF** and a label printer offer different sizes from your office printer. If the right printer is chosen and A5 still isn’t there, look in its own preferences or its manual. Some printers don’t take A5 at all. In that case, use the two-on-A4 method below.

## Printout cut off? Match what you see

| What you see | Likely cause | Fix |
| --- | --- | --- |
| Right side missing | A4 content at 100% on A5 | Scale down to about 70% |
| Invoice small, with wide empty space | Shrunk twice: by the browser and by the printer | Set the scale in one place only |
| Printed sideways, or half off the sheet | Paper loaded the other way, or landscape chosen | Match the layout to how the sheet feeds |
| A thin strip missing on every edge | Printer can’t reach the edge | Use Default margins, or a lower scale |
| Signature on a second sheet | Content too tall | Trim the template |
| Colored heading band missing | Backgrounds are off | Turn on **Background graphics** |

“Shrunk twice” is what happened to Ananya’s second print. The browser was at 70%, and the printer’s own “fit to page” setting reduced it again.

For the last sheet problem, follow [fitting a GST invoice on one page](/blog/gst-invoice-two-pages-one-page).

## Make the template suit a smaller sheet

At 70%, 13 px text prints like 9 px. Long product names and too many columns are what make A5 hard to read. In **Templates → Invoice → Customize**:

- **Hide spare columns** under **Line Items → Line Items Order**. Each one gives width back to the product name.
- **Turn off the product image, vendor and barcode** under **Line Items → Options**.
- **Check the variant title.** If the product name already says “Medium, Indigo”, you’re printing it twice.
- **Shorten the terms** under **Notes**.
- **Raise Body Font Size** under **Branding and Style** once there’s room.

Keep the HSN code if it applies to you, taxable value, tax rate, tax amount and total.

[One template serves every copy](https://docs.gstproindia.com/docs/choose-a-template-3dead0a9-6a71-4837-9f1a-661d7af7027e): printed, downloaded and emailed. A layout built for A5 is what your wholesale buyers get by email too.

### Ask for a true A5 layout

If you print nothing but A5, a layout designed for it reads better than a shrunken one. On a paid plan, turn on **Code Editor**, open the **AI** tab and try:

> Redesign this invoice for A5 portrait paper, 148 × 210 mm. Keep every tax field, use black text, and let long product names wrap instead of widening the table.

If you edit the code yourself, this print rule asks the browser for A5:

```css
@page {
  size: A5 portrait;
  margin: 8mm;
}
```

A5 is a [standard value for this rule](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@page/size), but it only sets the page. It won’t make a wide table fit. We haven’t run it on your printer, so test one order on paper, and download the same order as a PDF to see what customers receive. With a true A5 layout, set the scale back to 100%. Leave **Code Editor** on, or invoices go back to the original design.

## No A5 paper? Put two on one A4 sheet

You can get half-page invoices from ordinary A4 paper.

1. Tick both **Original** and **Duplicate** for one order. For different orders, select them together. Bulk printing needs the Startup plan or above.
2. In the print dialog, keep the paper size at **A4**.
3. Set **Pages per sheet** to **2**.
4. Check that the preview shows two pages side by side, print, then cut down the middle.

Each half is A5. Leave the scale alone, because the browser already shrinks each page. This works best when every invoice is a single page. Otherwise a second page takes the next invoice’s half.

Shopify’s own [packing slips and invoices](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents) don’t list A5 either, only 4 × 6, Letter and A4. They do offer two documents per page on A4, which is handy if you only need a packing slip.

## When to stay on A4

- **Long orders.** Ten lines on A5 are hard to check.
- **E-invoices.** The QR code shrinks with everything else. Scan a printed one before you send A5 copies to business buyers.
- **Faint printers.** Small, pale text is worse than wasted paper. See [faint, blurry or tiny invoices](/blog/invoice-print-faint-blurry-tiny).

## How Ananya handles it now

She turned off “fit to page” in the printer’s settings and kept 70% in the browser. Then she hid the vendor and barcode, which gave the T-shirt names enough width to stay on one or two lines.

Orders with up to three items now go on A5. Bed linen sets and boutique orders stay on A4, filtered and printed as a separate batch so nobody swaps paper halfway. When the A5 pack runs out, her team prints two to an A4 sheet and cuts it. Before each batch, they print one order and check that the total and GSTIN are complete.

## FAQ

### What is the A5 size for an invoice?

148 × 210 mm, which is half an A4 sheet.

### Why is my A5 invoice cut off on the right?

The page is laid out for A4 and printing at full size. Choose A5 as the paper size and lower the scale to about 70%.

### Can I use A5 for some orders and A4 for others?

Yes. With the standard template, only the print dialog changes. Print the two groups as separate batches.

### Does the emailed invoice become A5 too?

Changing the paper size in the print dialog affects only that print. Changing the template affects every copy, so check the PDF after an edit.

**Related:** [GST Invoice Printing on Two Pages? Fit It on One](/blog/gst-invoice-two-pages-one-page) · [Print a GST Invoice on a 4x6 Thermal Label](/blog/gst-invoice-4x6-thermal-label) · [How to Bulk Print GST Invoices on Shopify](/blog/bulk-print-gst-invoices-shopify) · [Invoice Printing Faint, Blurry or Tiny? How to Fix It](/blog/invoice-print-faint-blurry-tiny)
