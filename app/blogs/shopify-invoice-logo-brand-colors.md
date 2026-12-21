---
title: "Add Your Logo and Brand Colors to Shopify Invoices"
description: "How to add a logo to a Shopify invoice and match your brand colors: the right file, the right size in pixels, and fixes for a blurry, huge or missing logo."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoice Design", "Branding", "Templates"]
keywords: ["add logo to shopify invoice", "shopify invoice logo blurry", "shopify packing slip logo", "shopify invoice brand colors"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-invoice-logo-brand-colors.webp"
    alt: "Poster reading “Your logo your colors” beside a checklist: logo – sharp; color – one accent; text – dark; test – print it"
---

To add a logo to Shopify invoice templates, upload it to **Content → Files**, copy its link, and paste it into your invoice template as an image. The template is under **Settings → Shipping and delivery → Documents**. Colors are a few lines of CSS in the same place.

If the logo looks blurry, the template is probably loading a tiny copy. If it’s missing, the image is usually hosted outside Shopify or its file name is typed wrong.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), an invoice app where you change the logo and colors without code. Shopify’s own way comes first.

**Steps checked against the Shopify Help Center, shopify.dev and the [Pixi documentation](https://pixi.rldocs.com/docs/schema-config-reference-e601f4c8-8512-4e01-9d37-407044a69ecd) on December 21, 2026.** We haven’t run the code on a live store, so print one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha’s candle store has a new logo: thin gold lettering on a cream background. She added it to her brand settings in Shopify and expected it everywhere.

Her website changed. Her printed invoices didn’t. When she pasted the logo into the template herself, it came out soft at the edges, in a pale box, and the gold was almost invisible on the office’s black-and-white printer.

## Do Shopify’s brand settings change your invoice?

Don’t count on it. [Brand assets](https://help.shopify.com/en/manual/promoting-marketing/managing-brand-assets) are under **Settings → General → Brand assets → Manage**. Shopify says they feed the themes, sales channels and apps that connect to them. Its guide to printed documents doesn’t use them. It has you add the logo to the template.

Fill them in anyway. They’re a good place to keep your exact color codes.

## Prepare the logo file

Print needs far more detail than a screen. A common target is 300 dots per inch, and an inch is 25.4 mm. So a logo 40 mm wide needs 40 ÷ 25.4 × 300 = **472 pixels**.

| Printed width | Pixels at 300 dpi |
| --- | --- |
| 30 mm | 354 |
| 40 mm | 472 |
| 50 mm | 591 |
| 60 mm | 709 |

- **Save it as a PNG.** Flat colors stay clean, and the background can be transparent. A JPEG can’t be, which is where a white or cream box comes from.
- **Don’t upload an SVG.** Shopify’s [file requirements](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/file-uploads) list JPEG, PNG, WEBP, HEIC and GIF. Export a PNG from the SVG instead.
- **Crop the empty space.** Blank margins inside the file make the logo print small.
- **Don’t go huge.** About 600 to 800 pixels wide is plenty, and a giant file makes a [heavy PDF](/blog/shopify-invoice-pdf-too-large).
- **Avoid names ending in “small”, “large” or “icon”.** Shopify warns that its system can read those endings as resize requests.

## Add a logo to Shopify invoice templates

1. Go to **Content → Files** and upload the logo.
2. Copy its link with the link icon.
3. Go to **Settings → Shipping and delivery**.
4. In [**Documents**](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates), open your invoice, or click **Create document → Invoice**.
5. Paste this at the top, or in place of the store name, and swap in your link:

```html
<img src="YOUR_IMAGE_URL" alt="Your store name" style="width: 40mm; height: auto;">
```

6. Click **Preview**, choose an order, then **Save**.
7. Print a test page.

Step 7 matters. Shopify says printed documents include only images and fonts stored in Shopify, but the preview can still show ones from other websites. A logo linked from your old site can look perfect on screen and vanish on paper.

## Packing slip logo blurry? Check the size word

Packing slips are a separate template, so add the logo there too. Shopify’s [packing slip guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/customizing-packing-slips) uses this code:

```liquid
{{ 'shop_logo.png' | file_img_url: 'small' | img_tag: 'Logo' }}
```

That word `small` means [a 100 × 100 pixel copy](https://shopify.dev/docs/api/liquid/filters/file_img_url), however good your original is. Stretch 100 pixels across 40 mm and you get about 64 dots per inch.

Ask for `large`, which [fits within 480 × 480 pixels](https://shopify.dev/docs/api/liquid/filters/img_url), and set the printed width yourself:

```liquid
{{ 'shop_logo.png' | file_img_url: 'large' | img_tag: 'Logo', 'print-logo' }}
```

Then add this inside the `<style>` block at the end of the template:

```css
.print-logo { width: 40mm; height: auto; }
```

The file name must match the one on the **Files** page exactly, including capital letters. If it doesn’t, Shopify says the logo isn’t printed.

## Add your brand colors

Two places are enough: the title and the line above the totals. Add this to the template’s `<style>` block, with your own color code:

```css
h1, h2 { color: #7A4B2A; }
hr { border: 0; border-top: 2px solid #7A4B2A; }
```

If nothing changes, your template may use other tags for its titles. Find the title in the code and change its style there.

- **Keep names, prices and totals black.** Color is for the frame, not the facts.
- **Be careful with colored bands.** Browsers can drop backgrounds when printing, and white text on a missing band disappears. See [faint and blurry prints](/blog/invoice-print-faint-blurry-tiny).
- **Want your brand font?** Upload the font file to **Files** too. Shopify says fonts from other websites, such as Google Fonts, don’t print.

## Check it in black and white

Many invoices end up on a mono printer or photocopied by an accountant. Light gold, blush and pastel green all turn into pale gray.

Print one page in grayscale. If you can’t read the logo from arm’s length, make a second version of it in black or your darkest brand color, and use that on paperwork. On a thermal label printer, use solid black only.

## In Pixi: logo and colors without code

1. In Pixi, open **Settings** and set your store logo. Templates can use it as their default, so you upload it once.
2. Open **Templates**, choose your invoice and click **Customize**.
3. Find the logo setting. Turn it on if there’s a switch, and pick a different image if this template needs one.
4. Change the colors and font. The settings vary by design.
5. Check the preview, save, and repeat for your packing slip.

Logo and color settings in this panel aren’t code changes. If the panel says **No-Code Customizations Unavailable**, [pick another design](https://pixi.rldocs.com/docs/no-code-customizations-unavailable-142de60b-4fea-452e-b59d-c0f09d3a8468).

**To match a picture,** open **Modify with AI** and attach your logo or an old invoice. It takes one PNG, JPEG or WebP image up to 5 MB. Try: *“Match the colors of the attached logo. Use them for the title and the lines only. Keep all other text black. Make the logo 40 mm wide.”* Pixi AI needs the **Plus** plan, and so does printing a template it has changed. More in [Customize Shopify Invoices With Pixi AI](/blog/pixi-ai-template-editor).

## Quick fixes

| What you see | Likely cause | Fix |
| --- | --- | --- |
| No logo on paper, fine in preview | Image hosted outside Shopify | Upload it to **Files** and use that link |
| No logo at all | File name or link is wrong | Copy it again, matching capitals |
| Blurry | Small copy, or a small original | Use `large`, or a file with enough pixels |
| Fills half the page | No width set | Add `width: 40mm` |
| Pale box around it | Background is part of the image | Export a transparent PNG |
| Prints gray and weak | Light color on a mono printer | Use a dark version |
| Changed on the invoice only | Each document has its own template | Edit the packing slip too |

## How Nisha handles it now

Nisha asked her designer for two files: the gold logo and the same one in dark brown, both 700 pixels wide with a transparent background. The brown one goes on paper. She set it once in Pixi’s settings, and used the brown for the title and one line above the totals.

She keeps a note with her color code, the logo’s file name and its printed width. When the packing slip needed the same change, it took her five minutes, and she printed one page before the rest.

## FAQ

### Why does my logo show in the preview but not when I print?

It’s probably hosted on another website. Shopify prints only images stored in Shopify, though the preview can show others.

### What size should an invoice logo be?

About 40 mm wide suits most A4 or Letter invoices. That needs 472 pixels at 300 dpi, so a 600-pixel file gives you some room.

### Can I use an SVG logo?

Not through Shopify’s **Files** page, which doesn’t list SVG as an image format. Export it as a PNG at the size you’ll print.

### Does changing my theme logo change my invoice?

Don’t expect it to. The printed invoice has its own template, so change the logo there as well.

### Can wholesale and retail invoices have different logos?

Yes. Make two templates, each with its own logo. See [different templates for wholesale and retail](/blog/wholesale-retail-invoice-templates-shopify).

**Related:** [How to Create an Invoice Template in Pixi](/blog/pixi-create-invoice-template) · [Customize Shopify Invoices With Pixi AI](/blog/pixi-ai-template-editor) · [Invoice Printing Faint, Blurry or Tiny? How to Fix It](/blog/invoice-print-faint-blurry-tiny) · [Invoice PDF Too Big to Email? Make It Smaller](/blog/shopify-invoice-pdf-too-large)
