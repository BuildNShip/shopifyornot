---
title: "Invoice PDF Too Big to Email? Make It Smaller"
description: "How to reduce invoice PDF size on Shopify: shrink the logo, ask for smaller product photos, cut extra fonts, and send a link when the file won’t go by email."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoices", "Email", "Images", "Troubleshooting"]
keywords: ["reduce invoice pdf size", "invoice pdf too large to email", "shopify invoice pdf file size", "shopify image maxWidth graphql"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-invoice-pdf-too-large.webp"
    alt: "Poster reading “Invoice PDF too big?” beside a checklist: logo – resize; photos – smaller; fonts – fewer; or – send a link"
---

To reduce invoice PDF size, make the pictures smaller. Text takes almost no space, so when a three-line invoice comes out at several MB, the cause is nearly always a large logo, full-size product photos or an extra font.

Start with the logo, then the product photos, then the fonts. If the file still won’t go by email, send a download link instead.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers. The causes are the same in any template, including Shopify’s own.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), shopify.dev, and Google’s help pages on December 21, 2026.** We checked the field names in the code against Shopify’s API reference, but haven’t run it on a live store. Test it on one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha’s photographer sent her a new logo and fresh product pictures. She put the logo on her invoice and turned on photos for every line, and the preview looked lovely.

Then a boutique ordered 40 different candles. Their mail system refused the invoice for being too large, and Nisha found out only when they asked where it was. The invoices for small orders had been going out fine.

## How big is too big?

| Mail service | Limit |
| --- | --- |
| Personal Gmail | [25 MB of attachments](https://support.google.com/mail/answer/6584?hl=en) |
| Google Workspace | Set by the company’s administrator |
| Outlook and other company mail | Check with the provider. It can be lower |

Stay far below these numbers. The usual way of attaching a file to an email makes it [about 33 percent larger](https://www.rfc-editor.org/rfc/rfc2045) on the way, so an 18 MB PDF becomes about 24 MB. And your customer’s limit counts as well as yours.

A smaller file is also kinder to someone opening an invoice on a phone. For a normal invoice, under 1 MB is a sensible target of our own, not a rule.

## How to reduce invoice PDF size: find the heavy part first

Don’t guess. Take one order that gives you a big PDF and remove one thing at a time:

1. Copy your template, so your live invoice is safe.
2. Download the PDF for that order and note the size.
3. Remove the logo, save, download again and compare.
4. Put it back. Remove the product photos and compare.
5. Put them back. Remove any extra font and compare.

| What you notice | Look at |
| --- | --- |
| Every invoice is big, even with one item | Logo, signature, background image or font |
| The size grows with the number of lines | Product photos |
| It got big after you added Japanese, Chinese or Korean text | The font |
| It got big after a redesign | A new banner, stamp or QR image |

## Fix 1: shrink the logo

A logo straight from a designer can be thousands of pixels wide. On paper it may be only 5 cm across.

Print needs about 300 pixels per inch to look sharp. A 5 cm logo is close to 2 inches, so **600 pixels wide is plenty**.

1. Open the original in any image editor and save a copy 600 pixels wide.
2. Save it as PNG if it has flat colours or a clear background. Use JPG if it’s a photo.
3. Upload the small copy in place of the big one.
4. Download the PDF and check that the edges still look clean.

Making the logo smaller in the template doesn’t help by itself. Setting its width to 150 pixels changes how it’s drawn, but the full file can still be inside. Do the same for a signature or stamp image. A scan of a signed page is often the biggest picture on the invoice.

## Fix 2: ask Shopify for smaller product photos

Product photos are taken to fill a screen. On an invoice they’re the size of a stamp. A 15 mm picture at print quality needs only about 180 pixels.

**First, ask if you need them at all.** Photos help a packer. A customer’s accountant doesn’t need them. If your template’s **Customize** panel has a setting for product images, turn it off on the invoice and leave it on for the packing slip.

**If you want to keep them,** ask Shopify for small copies. Shopify can resize an image as it hands it over, through the [`transform` options on an image’s `url`](https://shopify.dev/docs/api/admin-graphql/latest/objects/Image).

Editing the query is a code change, so printing the template needs Pixi’s **Plus** plan.

1. Open the template, click **Customize**, then **Code editor → Query**.
2. Find `image` inside the line items. It probably asks for `url` alone.
3. Change it to:

```graphql
image {
  url(transform: { maxWidth: 200, preferredContentType: JPG })
}
```

4. Check that the icon next to the **Query** tab turns green.
5. Download the PDF and compare the size.

`maxWidth` takes any number [from 1 to 5760](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/ImageTransformInput). `preferredContentType: JPG` turns a heavy PNG photo into a lighter JPG. Leave that part out if your photos have a clear background, because JPG can’t keep it.

Your template may get photos from another place, such as the product’s main image. Use the same `transform` wherever you see an image `url`.

Prefer not to edit code? On Plus, ask Pixi AI: “Request product images at a maximum width of 200 pixels, and keep them the same size on the page.”

**Using Shopify’s own invoice template?** It resizes photos with Liquid filters. Shopify lists `image_url` among them, and it [takes a width](https://shopify.dev/docs/api/liquid/filters/image_url), such as `image_url: width: 200`. Find the photo in your template and check which size it asks for.

## Fix 3: use fewer fonts

A font for English is small. A font for Japanese, Chinese or Korean holds thousands of characters, so its file is many times larger. Depending on how the PDF is made, some or all of it can end up inside.

- **Load only what you print.** If you added Noto Sans JP, KR and SC “just in case”, keep the one you use.
- **Load fewer weights.** Regular and bold are enough. Each extra weight is another file.
- **Use a separate template** for your Japanese or Korean customers, and keep the everyday invoice light.

Don’t remove a font your customers’ names need. A small PDF with [missing Japanese, Korean or Arabic text](/blog/invoice-pdf-missing-japanese-korean-arabic) is worse than a big one.

## Fix 4: send a link instead

Sometimes a big document is the right document, such as a 200-line wholesale order with photos. Send a link, and the size stops mattering to the mail system.

Pixi’s [Send via Shopify](https://pixi.rldocs.com/docs/shopify-email-1d773ac5-cde0-4979-900c-f1b09704fc14) option adds a link to the PDF in Shopify’s order confirmation email. It needs the Pro plan or above. The steps are in [adding an invoice link to the order confirmation](/blog/pixi-invoice-link-shopify-order-confirmation).

Send via Pixi, SMTP and the Flow action all attach the file, so they’re the ones that can hit a limit.

## Is it really the size?

A failed email isn’t always about the file. If small invoices fail too, the problem is probably the mail settings, and [our SMTP fixes](/blog/pixi-smtp-email-failing) will help more.

If you see a bounce message, read it. Size problems usually say so, with words such as “message too large” or “exceeds size limit”.

## How Nisha handles it now

Nisha saved a 600-pixel copy of the logo and changed the product photos to 200 pixels. Then she took photos off the customer’s invoice altogether, and kept them on Arjun’s packing slip, where they help. She downloaded the boutique’s 40-line invoice again, checked that the file was now well under 1 MB, and sent it.

She keeps that order as her test. Before any new picture goes into a template, she makes it the size it will be printed, and checks the PDF for the longest order she has.

## FAQ

### Why is my invoice PDF so large when it has only a few lines?

Look at the logo first, then fonts and any stamp or signature image. These are in every invoice, however short it is.

### Will a smaller logo look blurry in print?

Not if you match it to the printed size. For a logo 5 cm wide, 600 pixels gives about 300 pixels per inch.

### Can I compress the PDF after it’s made?

Yes, with a PDF editor, but you’d have to do it for every invoice. Fixing the template once helps every order after it.

### Do product photos make packing slips large too?

Yes, for the same reason. Packing slips are usually printed and not emailed, so it matters less. Use smaller photos there too if printing is slow.

### What size should product images on an invoice be?

About 200 pixels wide is enough for a small thumbnail. Go up to 400 if you print them larger, around 3 cm.

**Related:** [Japanese, Korean or Arabic Text Missing in an Invoice PDF](/blog/invoice-pdf-missing-japanese-korean-arabic) · [Pixi SMTP Email Failing? Gmail and Outlook Fixes](/blog/pixi-smtp-email-failing) · [Add an Invoice Link to Shopify Order Confirmation](/blog/pixi-invoice-link-shopify-order-confirmation) · [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates)
