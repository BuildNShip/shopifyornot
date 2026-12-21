---
title: "GST Invoice Printing on Two Pages? Fit It on One"
description: "GST invoice printing on two pages? Check for extra copies, hide spare columns, shorten the notes and set paper size and scale so it fits on one A4 or A5 sheet."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoice Template", "Printing", "Troubleshooting"]
keywords: ["gst invoice printing on two pages", "fit invoice on one page", "a5 gst invoice print", "shopify invoice print size"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-two-pages-one-page.webp"
    alt: "Poster reading “One invoice two pages?” beside a checklist: item names – shorten; font size – reduce; columns – hide extras; paper – A4 or A5; print scale – check"
---

If your GST invoice is printing on two pages, the content is usually a few lines too tall for the paper, or the print settings don’t match the sheet. Trim the template first (font size, extra columns, long notes), then set the right paper size and scale in the print dialog. This guide does that in [GST Pro](https://apps.shopify.com/gst-invoice-pro), in the order that’s quickest to check.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao runs Saanjh Cotton Co. in Bengaluru, selling kurtas, T-shirts and bed linen. Single-kurta orders print on one A4 sheet. Her bed linen orders don’t: a duvet set with two pillow covers and a fitted sheet pushes the signature and footer onto a second page that’s otherwise blank.

She’d also like to move small orders to A5 paper, and her first A5 test came out cut off at the side.

## First, look at what’s on page two

Page two tells you which fix you need.

| What’s on the second page | Likely cause | Fix |
| --- | --- | --- |
| The same invoice again, marked Duplicate or Triplicate | More than one copy is ticked | Tick only **Original** under **Select invoice types** |
| A packing slip or credit note | More than one document is ticked | Untick it under **Templates** on the print page |
| Only the signature, notes or footer | The content is slightly too tall | Trim the template, then adjust the scale |
| More products | Many items, or tall rows | Hide columns and details; some orders need two pages |
| A cut-off right edge, or an odd layout | Wrong paper size or scale | Fix the print dialog |

The first row is easy to miss. GST Pro prints [one page set for each copy you tick](https://docs.gstproindia.com/docs/print-and-download-gst-invoices-8ca44619-71b4-40ff-ac88-cf6726f2364f), so a two-page printout can be two complete one-page invoices.

## How to stop a GST invoice printing on two pages

Start with the template, because a fix there applies to every order.

1. In GST Pro, go to **Templates** and open the **Invoice** tab.
2. Click **Customize** on the template marked **Selected**.
3. Use the order picker above the preview to choose the order that spills over.
4. Work through the changes below, one at a time, watching the preview.
5. Click **Save**. Nothing changes on your invoices until you do.

These are the settings in the default Bold template, from GST Pro’s [template guide](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa). Other templates have similar ones. Type a word into **Search settings** if you can’t find something.

### Make each product row shorter

Long product names wrap when the description column is narrow, and every wrapped line adds height.

- **Hide columns.** Go to **Line Items → Line Items Order** and click the eye icon on columns you don’t need. Fewer columns leave more width for the product name.
- **Remove extra details.** Under **Line Items → Options**, turn off the product image, vendor, weight, barcode or SKU if nobody uses them. Images usually make the tallest rows.
- **Check the variant title.** It’s useful for size and color. If your product names already say the same thing, turn it off.
- **Check metafields.** Each one prints under the item’s name, so three metafields can mean three more lines per product.

### Shrink the text a little

Go to **Branding and Style** and lower **Body Font Size** and **Heading Font Size** by a step or two. Print a page before going further. An invoice that fits but can’t be read helps nobody.

### Cut the notes and footer

- **Terms and conditions.** A long returns policy under **Notes → Notes** is often what fills the last third of the page. Keep one or two lines and put the full policy on your website.
- **Logo.** Reduce **Logo Width** under **Overview → Logo**.
- **Footer.** Turn off social links and notes you don’t need.
- **Order Totals.** Hide lines that don’t add anything, such as **Total in Words**, if your accountant is happy without it.

### Don’t remove what the law asks for

[Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists what a tax invoice must contain, including your name, address and GSTIN, the invoice number and date, the description, quantity, taxable value, tax rate and tax amount. It sets the contents, not a number of pages, so a two-page invoice isn’t wrong. Our [GST invoice format guide](/blog/gst-invoice-format) has the full list, including when HSN codes are needed.

## Set the paper size and scale

If the template is already lean, the print dialog is next. On GST Pro’s print page, click **Print**, then open **More settings** in the browser’s dialog.

| Paper | Paper size | Margins | Scale |
| --- | --- | --- | --- |
| A4 | A4 | Default or Minimum | Default, or Fit to page |
| A5 | A5 | Minimum | Around 70%, then adjust |
| Label, such as 4 × 6 in | Your label size | None or Minimum | Fit to page, or reduce until it fits |

The A4 settings come from GST Pro’s [printing problems page](https://docs.gstproindia.com/docs/invoices-will-not-print-preview-or-download-9376a6ac-4d72-4724-bacd-7575ca2418d6), and the label ones from its [label printer guide](https://docs.gstproindia.com/docs/print-on-a-label-or-thermal-printer-1c8be79d-f161-48dd-9080-2b5fea25a05b).

If one or two lines still spill over on A4, set a custom scale just below 100% and check the preview’s page count.

### Printing on A5

GST Pro’s templates are laid out for A4. An A5 sheet is half that size, so choose **A5** as the paper size and bring **Scale** down to around 70%. Then print one page and read it at arm’s length. Text at 70% is noticeably smaller, so don’t shrink the template font as well. If it’s hard to read, raise the font size and hide more columns instead.

### Printing on a thermal label

A label needs the opposite treatment: less content in larger text. GST Pro suggests starting at 14 to 16 px, turning off images and hiding spare columns. If the label doubles as your tax invoice, keep the amounts, GST and totals clearly visible.

## When two pages is the right answer

A wholesale order with 25 lines won’t fit on one sheet at a size anyone can read. Let it run over. If you’d like a compact layout for everyday orders, describe it to [GST Pro AI](/blog/gst-pro-ai-invoice-template) on a paid plan, for example: “Reduce the spacing between sections and keep the totals and signature side by side.” Check the preview before you save.

## How Ananya handles it now

She opened the duvet order in the template preview and found two causes. The product image made each row tall, and her returns policy ran to nine lines. She turned the image off, hid the vendor, cut the policy to one line with her website address, and saved. The order now prints on one A4 sheet.

For single-item orders she prints on A5 at 70% with minimum margins. She didn’t change the template font, because the same template still prints her A4 invoices.

Now, whenever she edits the template, she checks it against her longest bed linen order and not a one-kurta order. If the longest common order fits, the rest do too.

For print that’s too light or too small, see [fixing faint, blurry or tiny invoices](/blog/invoice-print-faint-blurry-tiny).

Printing on half sheets? See [GST invoices on A5 paper](/blog/gst-invoice-a5-paper).

## FAQ

### Why is my invoice printing a blank second page?

The content is usually just taller than the sheet, so spacing or an empty footer moves to page two. Set margins to **Minimum**, then shorten the notes or lower the scale slightly.

### Can a GST invoice be two pages long?

Yes. Rule 46 lists what the invoice must contain and doesn’t limit the pages. Make sure both pages reach the customer.

### How do I print a GST invoice on A5 paper?

Choose A5 as the paper size in the print dialog and reduce **Scale** to around 70%, since the templates are laid out for A4. Print one test page first.

### Do I have to set the scale every time?

GST Pro’s docs suggest saving a separate print preset for a label printer so you don’t have to. Template changes are saved in GST Pro and apply to every invoice you print afterwards.

### Will these changes affect invoices I’ve already sent?

No. PDFs you’ve already downloaded or emailed stay as they were. If you reprint an older order, it uses the new layout.

**Related:** [How to Customize Your GST Invoice Template in GST Pro](/blog/gst-pro-customize-invoice-template) · [How to Bulk Print GST Invoices on Shopify](/blog/bulk-print-gst-invoices-shopify) · [GST Invoice Still Using the Old Template?](/blog/gst-invoice-still-old-template) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format)
