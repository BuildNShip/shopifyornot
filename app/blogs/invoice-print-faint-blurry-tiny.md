---
title: "Invoice Printing Faint, Blurry or Tiny? How to Fix It"
description: "Invoice printing too light, blurry or tiny? One quick test shows whether the template, printer or print settings are to blame, with the exact fix for each one."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Printing", "Invoices", "Thermal Printer", "Troubleshooting"]
keywords: ["invoice printing too light", "invoice printing blurry", "invoice prints too small", "faint thermal label print"]
readingTime: "7 min read"
cover:
    url: "/blog/invoice-print-faint-blurry-tiny.webp"
    alt: "Poster reading “Faint print? fix it” beside a checklist: text – darker; scale – 100%; paper size – match it; print – the PDF"
---

If your invoice is printing too light, the cause is either pale gray text in the template or a printer saving ink. If it’s blurry, you’re probably printing a picture of the invoice instead of the PDF. If it’s tiny, a full-size page is being shrunk to fit smaller paper.

One test tells you which. **Open the invoice PDF at 100% on your screen.** If it looks pale there too, fix the template. If it’s dark on screen and pale on paper, fix the printer or its settings.

**Steps checked against Shopify, Apple, Microsoft, Zebra and MDN help pages, and the [Pixi](https://pixi.rldocs.com/) and [GST Pro](https://docs.gstproindia.com/) documentation, on December 21, 2026.**

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana runs a small home goods store. She picked an elegant invoice design with thin, light gray text. It looked great on her laptop. On paper, customers couldn’t read the order number, and one mailed a return with the wrong one.

Then she bought a 4 × 6 label printer and sent the same invoice to it. The whole page came out about half its normal size, faint and fuzzy. Now she had two problems at once.

## Find your problem first

| What you see | Most likely cause | Go to |
| --- | --- | --- |
| Pale on screen and on paper | Gray text or a thin font | Fix the template |
| Dark on screen, pale on paper | Draft or toner-saving mode, low ink | Fix the printer |
| Pale on a thermal printer only | Darkness, speed, dirty print head, old labels | Thermal printers |
| Fuzzy edges on letters | Printing a screenshot or photo | Print the PDF |
| Everything small, or in a corner | Paper size, scale, pages per sheet | Fix the size |
| Colored header missing | The browser dropped the background | Backgrounds |

## Invoice printing too light: fix the template

Gray that looks refined on a laptop can almost disappear in print, and a thermal printer has no gray ink at all.

- **Use black for anything a person must read:** order number, names, address, items, totals. Keep gray for lines, if you use it.
- **Choose a regular weight.** Thin and light fonts lose their fine strokes on paper.
- **Keep text at 9 to 10 points or larger.** That’s our advice, not a rule. In a template that uses pixels, it’s about 12 to 13 px.

**In Pixi.** Open the template and change the colors and fonts in the **Customize template** panel. On the Plus plan, you can ask [Pixi AI](/blog/pixi-ai-template-editor): “Make all text black, use a regular-weight font and make the body text 10 pt.” We’re a Shopify agency, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer).

**In GST Pro, for stores in India.** Go to **Templates → Customize → Branding and Style** and change **Font Family**, **Body Font Size** and **Heading Font Size**. We build [GST Pro](https://apps.shopify.com/gst-invoice-pro) too.

**In your own template code,** a small print rule can force dark text:

```css
@media print {
  body, p, td, th { color: #000; }
}
```

If text stays gray, a more specific style is overriding it, so change the color there. White text on a dark band would also turn black, so check your header and table titles. We haven’t run this on a live store: print one order first. In Pixi, templates with code changes need the Plus plan to print.

## Fix the printer or its settings

1. **Turn off draft mode.** On a Mac, the print dialog’s [**Media & Quality**](https://support.apple.com/guide/mac-help/print-settings-on-mac-prtct002/mac) section lets you pick normal or draft. On Windows, open your printer’s preferences and look for a draft, economy or toner-saving option.
2. **Check the ink or toner,** then print the printer’s own test page. If that’s pale too, the printer is the problem.
3. **Check the quality setting in your browser.** Microsoft Edge has [**More settings > Quality**](https://support.microsoft.com/en-us/edge/print-in-microsoft-edge), and lists 600 DPI as good for most text.

## Thermal printers: darkness, speed and a clean head

Thermal printers make marks with heat, so there’s no toner to replace. Zebra’s [print quality guide](https://docs.zebra.com/us/en/printers/desktop/gk420d-desktop-printer-user-guide/c-gk420d-ug-troubleshooting/r-gk420d-ug-print-quality-problems.html) for one of its desktop models covers the usual causes. Work through them in order:

1. **Clean the print head,** following your printer’s manual.
2. **Try another roll.** Shopify’s [DYMO printer page](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/label-printers/dymo-labelwriter-4xl) lists old rolls, other brands’ labels and a damaged coating as causes of poor prints.
3. **Adjust the darkness.** Go up one step at a time and stop when the text is solid. Too much heat can fill in small letters.
4. **Slow the print speed** if your printer allows it.
5. **Check the software.** Zebra notes that the Windows driver or the app you print from can change these settings, so a change on the printer may not stick.

## Blurry? Print the PDF, not a picture of it

A PDF keeps text as text, so it stays sharp at any size. A screenshot or phone photo is a grid of dots, and enlarging it to a full page makes every edge soft.

- Download the PDF from your invoice app and print that.
- If only the logo is fuzzy, the logo file is too small. Upload a larger one, but [not a huge one](/blog/shopify-invoice-pdf-too-large).
- If letters look smeared on a thermal label, lower the darkness a step.

Printing from a phone? [Print or share a Shopify invoice from your phone](/blog/print-shopify-invoice-from-phone) shows how to get the real file.

## Tiny? Fix the paper size and scale

In the print dialog, open **More settings** and check these:

| Setting | What to choose |
| --- | --- |
| Paper size | The paper that’s in the printer: Letter, A4 or 4 × 6 |
| Scale | Default or 100% for a page made for that paper |
| Pages per sheet | 1 |
| Margins | Default or Minimum |

**Pages per sheet** is easy to miss. At 2 or more, each invoice is shrunk to share the page. Shopify’s own [document printing](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents) has a similar **Documents per page** option for Letter and A4, and it can start with the settings you used last time.

### Why a full page can’t just shrink onto a label

Here’s the arithmetic for an A4 invoice, which is 210 mm wide:

| Printed on | Scale needed | 10 pt text becomes |
| --- | --- | --- |
| A4 | 100% | 10 pt |
| 4 × 6 in label (about 100 mm wide) | About 48% | 4.8 pt |
| 80 mm receipt roll | About 38% | 3.8 pt |
| 58 mm receipt roll | About 28% | 2.8 pt |

Nobody can comfortably read 4.8 pt. The answer is a **separate layout** made for the label: one column, large black text, fewer details, no photos.

For a label-size invoice in India, see [GST invoice on a 4x6 label](/blog/gst-invoice-4x6-thermal-label). For automatic slips on a receipt printer, see [auto-print on a Star printer](/blog/pixi-star-printer-auto-print-orders).

## Colored bands or shading missing?

Browsers can leave out backgrounds when printing. If your column titles are white text on a dark band, the band may vanish and take the titles with it.

- Turn on **Background graphics** under **More settings**.
- In template code, `print-color-adjust: exact` asks the browser to keep an element’s colors. [MDN warns](https://developer.mozilla.org/en-US/docs/Web/CSS/print-color-adjust) that there’s no guarantee it will.
- The safest fix is dark text on white.

## How Dana handles it now

Dana opened the PDF at 100% and saw the gray text was pale on screen too. She changed all of it to black in a regular-weight font, and turned off draft mode, which had been on since she bought the printer. Her Letter invoices were readable that afternoon.

She stopped sending invoices to the label printer. Instead, she made a 4 × 6 packing slip with the order number, items and quantities in large text. Then she cleaned the print head and raised the darkness one step.

Now, whenever she changes a design, she prints one real order and reads it at arm’s length.

If only the logo is soft, [check its size in pixels](/blog/shopify-invoice-logo-brand-colors).

## FAQ

### Why does my invoice look fine on screen but faint on paper?

The printer is probably in draft or toner-saving mode, or low on ink. Print its own test page. If that’s dark, look at the settings in the print dialog.

### Why is my invoice printing small in the corner of the page?

The scale, paper size or pages per sheet is wrong. Match the paper size to your paper, and set the scale to default.

### What font size should an invoice be?

There’s no single rule. We suggest 9 to 10 points or more for body text on Letter or A4, and larger on a label. GST Pro suggests starting at 14 to 16 px for label printers.

### Should I use Fit to page or 100%?

Use 100% when the design matches your paper. Fit to page helps when it’s slightly too big. It won’t make a full-page invoice readable on a label.

### Why do my thermal labels fade?

Old rolls, other brands’ labels and a dirty print head can all give weak prints. Try a new roll and clean the head before you change the darkness.

**Related:** [Print a GST Invoice on a 4x6 Thermal Label](/blog/gst-invoice-4x6-thermal-label) · [GST Invoice Printing on Two Pages? Fit It on One](/blog/gst-invoice-two-pages-one-page) · [Auto-Print Shopify Orders on a Star Printer](/blog/pixi-star-printer-auto-print-orders) · [Print or Share a Shopify Invoice From Your Phone](/blog/print-shopify-invoice-from-phone)
