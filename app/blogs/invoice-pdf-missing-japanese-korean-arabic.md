---
title: "Japanese, Korean or Arabic Text Missing in an Invoice PDF"
description: "Missing characters in an invoice PDF? Japanese, Korean and Arabic text needs a font that includes those letters. How to add one to a Shopify invoice and test it."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoice Template", "Fonts", "International"]
keywords: ["missing characters in invoice pdf", "japanese text missing pdf invoice", "arabic invoice pdf shopify", "korean font invoice template"]
readingTime: "7 min read"
cover:
    url: "/blog/invoice-pdf-missing-japanese-korean-arabic.webp"
    alt: "Poster reading “Text missing in your PDF?” beside a checklist: on screen – shows; in the PDF – missing; cause – the font; fix – pick Noto Sans"
---

Missing characters in an invoice PDF usually mean the template’s font doesn’t contain those letters. The customer’s Japanese, Korean or Arabic name is still in your order. The PDF had no shapes to draw it with, so you see empty boxes or blank gaps. Add a font that covers the script, such as Noto Sans JP, and the text appears.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers. The cause is the same in any template, and there’s a short section on Shopify’s own invoice templates too.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center, Google Fonts and MDN on December 21, 2026.** We haven’t run the code below on a live store, so test it first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A customer in Osaka orders four candles from Nisha and types their name and address in Japanese. On her screen, the invoice looks perfect. In the PDF, the address block is a row of small boxes, with only the postcode readable.

Nisha checks the order in Shopify, and the address is fine there. So where did it go?

## Why text shows on screen but not in the PDF

A font is a file of letter shapes, and most fonts cover only a few scripts. A typical Latin font has A to Z and accents, but no kanji, Hangul or Arabic.

On a web page, your browser hides that gap. It picks fonts [one character at a time](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-family), and when your chosen font lacks one, it tries the next in the list. Your computer or phone probably has fonts for Japanese or Arabic already, so the preview looks right.

A PDF can be made on a different machine, with different fonts. If nothing there has the character, you get a box or a gap. That’s why your own screen isn’t proof. The PDF is.

| What you see in the PDF | Likely cause |
| --- | --- |
| Boxes or gaps in place of names | The font lacks that script |
| Some kanji fine, a few missing | The font covers another East Asian language |
| Arabic letters fine, commas and numbers in odd places | Text direction isn’t set |
| Everything missing, including English | A different problem: check the template or the order |

## Which font covers which script

Google’s Noto fonts are free, and each family handles a set of scripts. No single file covers everything: Google says [there’s no universal Noto font](https://fonts.google.com/noto/use), because one font file can’t hold that many shapes.

| Script | Font to use |
| --- | --- |
| Latin, Greek, Cyrillic | Noto Sans |
| Japanese | Noto Sans JP |
| Korean | Noto Sans KR |
| Chinese, simplified | Noto Sans SC |
| Arabic | Noto Naskh Arabic, or Noto Sans Arabic |

Choose by language, not by looks. Japanese and Chinese share many characters, but a Chinese font isn’t the right pick for Japanese, which also uses kana.

## Fix missing characters in an invoice PDF with Pixi

### First, look for a font setting

Some templates let you change the font without code.

1. In Pixi, open **Templates**, choose your invoice and click **Customize**.
2. Look for a font setting in the **Customize template** panel.
3. If it offers a font that covers your customer’s script, pick it, save, and download a PDF of the affected order.

If the setting only changes the Latin font, or there’s no setting, you’ll need the code.

### Then, add the font in the code

Editing the code needs the **Plus** plan. On lower plans, a template with code changes [stops printing, and emails that use it pause](/blog/pixi-template-stopped-printing-after-edit). Work on a copy of the template if you can, so your live invoice is safe.

1. Open the template, click **Customize**, then **Code editor**.
2. In the **Liquid** tab, add this line near the top, before the template’s styles:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;700&family=Noto+Sans+JP:wght@400;700&display=swap"
  rel="stylesheet"
>
```

3. Find the `font-family` lines in the template’s CSS, and list the new fonts:

```css
body {
  font-family: "Noto Sans", "Noto Sans JP", sans-serif;
}
```

4. Save, then download the PDF for a real order in that language.

The order in that list matters. English comes from Noto Sans, and anything it lacks comes from Noto Sans JP. Google recommends putting **Noto Sans before the Japanese, Korean or Chinese font**.

If other parts of the template set their own font, such as `h1` or `.address`, change those too. One leftover `font-family` rule is the usual reason that the address works and the title doesn’t.

For Korean, swap in `Noto+Sans+KR` and `"Noto Sans KR"`. For Arabic, use `Noto+Naskh+Arabic` and `"Noto Naskh Arabic"`.

### If a developer builds your templates

Pixi’s [schema reference](https://pixi.rldocs.com/docs/schema-config-reference-e601f4c8-8512-4e01-9d37-407044a69ecd) has a `font_picker` setting, which takes a font name and a Google Fonts CSS link. A developer can add it so your team can change the font later without code. Our guide to [Liquid and schema in Pixi](/blog/pixi-liquid-schema-custom-templates) explains how settings work.

Prefer not to touch code? On Plus, you can ask Pixi AI: “Keep the current font for English, and add Noto Sans JP for Japanese text.” Check the PDF afterwards in the same way.

## Arabic also needs a direction

Arabic reads from right to left. The right font fixes missing letters, but punctuation and numbers can still land on the wrong side.

HTML has an attribute for this, [`dir`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/dir):

- **An invoice in English with an Arabic name or address.** Put `dir="auto"` on the element around the customer’s details. Each block then takes its direction from its own text, so English addresses stay as they are.
- **An invoice written fully in Arabic.** Put `dir="rtl"` on the element around the whole document. In a table, this also reverses the column order, so the item name moves to the right. That’s correct for Arabic readers, but check that your totals still line up.

```html
<div dir="auto">
  <!-- your template’s customer name and address lines -->
</div>
```

Keep separate templates for left-to-right and right-to-left invoices.

## Using Shopify’s own invoice template?

Google Fonts links won’t work there. Shopify says its printed documents include [only fonts and images stored in Shopify](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates), and that the preview may still show a font that won’t print.

The fix is to download the font, upload it under **Content → Files**, and load it with an `@font-face` rule. The same help page has the code. Don’t put quotation marks around the file’s link, or Shopify says the whole style block won’t print.

## Test with real orders

1. Find one order for each script you sell to. Include a full address and a company name, not only a first name.
2. **Download the PDF.** Don’t judge from the preview.
3. Open it on a second device, such as your phone.
4. Check every place customer text appears: billing, shipping, order note, product options.
5. Email it to yourself, since the emailed copy is what your customer gets.

No such order yet? Create one for yourself with a sample address in that language.

## How Nisha handles it now

Nisha copied her invoice template, added Noto Sans and Noto Sans JP, and downloaded the Osaka order again. The address appeared, but the “Ship to” name in a separate box was still blank. That box had its own font rule. She changed it, and the PDF was right.

She now keeps three past orders as tests: one Japanese, one Korean and one plain English. Any time she edits a template, she downloads all three PDFs before she uses it for customer emails.

Fonts can also make files heavy: see [when an invoice PDF is too big](/blog/shopify-invoice-pdf-too-large).

## FAQ

### Why does my invoice PDF show squares instead of letters?

The font used for that text doesn’t include those characters. Add a font made for the script, and list it after your main font in the template’s `font-family`.

### Which font works for Japanese, Korean and Chinese together?

List them all, for example Noto Sans, then Noto Sans JP, then Noto Sans KR. Put the language you sell to most first, because shared characters come from the first font that has them.

### Do I need Pixi’s Plus plan to change the font?

Not if your template has a font setting that covers the script. If you edit the code, printing that template needs Plus.

### Why does the preview look right when the PDF doesn’t?

Your browser fills gaps with fonts from your own device. The PDF can only use the fonts available where it’s made.

### Will adding a font translate the invoice?

No. It only draws the characters you already have. For translated labels, see [sending invoices in your customer’s language](/blog/shopify-invoice-translation-by-country).

**Related:** [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates) · [Currency Formats for International Shopify Orders](/blog/pixi-currency-format-international-orders) · [Send Shopify Invoices in Your Customer’s Language](/blog/shopify-invoice-translation-by-country) · [Pixi Template Stopped Printing After an Edit?](/blog/pixi-template-stopped-printing-after-edit)
