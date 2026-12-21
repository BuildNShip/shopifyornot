---
title: "Logo or Signature Not Showing on Your GST Invoice"
description: "Logo not showing on GST invoice PDFs, or signature missing? Check the file, the template switch, the Code Editor and old PDFs, then fix blur and white boxes."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoice Template", "Logo", "Signature", "Troubleshooting"]
keywords: ["logo not showing on gst invoice", "signature not showing on invoice", "add logo to gst invoice", "blurry logo on invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-logo-not-showing.webp"
    alt: "Poster reading “Logo not showing?” beside a checklist: file – JPG or PNG; size – under 1 MB; show logo – on; signature – turn on"
---

A logo not showing on GST invoice PDFs usually has a simple cause. Check three things: the image is uploaded in your store details, **Show Logo** is on in the template you actually use, and you’re looking at a fresh copy and not an old PDF. A missing signature is usually simpler. Its switch, **Show Signature**, is off until you turn it on.

The steps below are for [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao of Saanjh Cotton Co., Bengaluru, got a new logo from her designer: white lettering on a transparent background, made for the dark header of her website. She uploaded it for her invoices, along with a photo of her signature.

The next invoice had a blank space at the top and no signature. Her designer said the file was fine. It was, just not for white paper.

## Logo not showing on GST invoice: find your cause

| What you see | Likely cause | Fix |
| --- | --- | --- |
| No logo, no gap | Not uploaded, or **Show Logo** is off | Upload it, then check the template |
| A gap where the logo should be | A white logo on white paper | Use a dark version |
| **Upload logo** can’t be clicked | A logo is already there | Remove it with the red bin button first |
| The old logo still prints | A different logo was added to that template | Check **Add Logo** in the template |
| Logo on invoices, not on credit notes | Each document has its own template | Check the **Refund** tab |
| Logo in the preview, not in a customer’s PDF | The PDF was made earlier | Send a new copy |
| Signature missing | **Show Signature** is off | Turn it on in the template |

## Fix a missing logo

1. **Prepare the file.** GST Pro takes a [JPG or PNG under 1 MB](https://docs.gstproindia.com/docs/store-details-logo-and-signature-e3fe451b-34d7-49ec-ae3e-b83e11e40c38). If you have an SVG, PDF or phone photo in another format, export it as PNG.
2. In GST Pro, go to **Settings → General**.
3. If there’s a logo already, click the red bin button next to it. The upload button stays disabled until you do.
4. Click **Upload logo** and choose the file.
5. Go to **Templates → Invoice** and click **Customize** on the template marked **Selected**.
6. Open **Overview → Logo**. Check that **Show Logo** is on, and set **Logo Width**.
7. Click **Save**, then print or download one order.

**Show Logo** is on by default in every template, so most stores only need the upload. If you can’t find it, type “logo” into **Search settings**. Section names differ a little between designs.

### The wrong logo keeps coming back

A template can carry its own logo. **Add Logo**, in the same **Overview → Logo** section, prints a different image on that one template. If someone used it, changing the logo under **Settings** may not change what prints there. Replace it in the template as well.

### You edited the template with AI or code

Look at the **Code Editor** switch. While it’s off, documents print from the original design, so a logo added by AI or in code won’t appear. Turning it on takes effect at once.

If the code was changed and the logo has gone, ask GST Pro AI: “Show the store logo at the top left again, 45 mm wide.” Avoid **Reset** unless you’re happy to lose every change on that template. It can’t be undone.

If your whole invoice looks out of date, not only the logo, see [why invoices still use the old template](/blog/gst-invoice-still-old-template).

## Fix a missing signature

1. In **Settings → General**, find **Signature Image**. Remove the old one if there is one, then click **Upload Image**. The same limits apply: JPG or PNG, under 1 MB.
2. In your invoice template, go to **Customize → Order Totals → Signature**.
3. Turn on **Show Signature** and click **Save**.

Once a signature shows, the “computer generated invoice” line in the footer is [hidden automatically](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa). That’s expected, not a second problem.

A picture of a signature isn’t a digital signature. [Does a GST invoice need a signature?](/blog/signature-on-gst-invoice) explains when you need one and what an image counts for.

## It shows, but it looks bad

### Blurry logo

The file has too few pixels for the size it’s printed at. For print, 300 dots per inch is a common target. The sum is: width in mm ÷ 25.4 × 300.

| Printed width | Pixels needed at 300 dpi |
| --- | --- |
| 30 mm | About 354 |
| 40 mm | About 472 |
| 60 mm | About 709 |

So a 150-pixel logo saved from a website header will look soft at 40 mm. Ask your designer for a larger PNG. Enlarging the small one won’t add detail. A PNG about 1,000 pixels wide covers all three sizes. If it comes out over 1 MB, reduce the dimensions a little.

### White box around the logo

A JPG can’t have a transparent background, so its white rectangle shows on a colored header. Use a PNG with transparency.

On a Mac, open the image in Preview and click [**Remove Background**](https://support.apple.com/guide/preview/remove-a-background-or-extract-an-image-prvw15636/mac). It saves the result as a PNG, so duplicate the original first.

For a signature, sign in black or blue ink on plain white paper, photograph it in good light and crop close. A gray shadow in the photo prints as a gray box.

### Tiny logo

Raise **Logo Width**. If the logo itself is small inside a large empty image, crop the empty space first. The width setting counts the whole picture, blank edges included.

### Fine on screen, poor on paper

- **Black-and-white printer:** pale yellow or light pink turns to faint gray. Keep a solid black version.
- **Thermal label printer:** GST Pro’s docs say these can’t print color or fine gradients, so use simple black artwork or turn the logo off.
- **Colored header missing:** the browser may have left backgrounds out. Turn on **Background graphics** in the print dialog. A white logo that relies on that band disappears with it.

For pale text as well, see [fixing faint or blurry invoices](/blog/invoice-print-faint-blurry-tiny).

## Printed, downloaded and emailed copies

All three use the same active template, so a saved fix reaches each of them the next time the document is created. PDFs you’ve already downloaded or emailed don’t change.

To compare properly, download a new PDF of one order, not last week’s attachment. There’s no need to resend invoices just because of a logo.

## Does a GST invoice need a logo?

No. Rule 46 doesn’t list a logo. It does ask for your name, address and GSTIN, and for a signature or digital signature, with an exception for electronic invoices.

If the logo is your only business name on the page, fix that first. A picture of a brand name isn’t the same as your registered name in text. See [company name or GSTIN missing](/blog/company-name-gstin-missing-invoice).

## How Ananya handles it now

She asked for a second file: the same logo in dark green on a transparent background, 1,000 pixels wide. She removed the white version, uploaded the new one and set the width in the template. Then she turned on **Show Signature**, which had never been switched on.

Her credit note and packing slip use the same logo, so she checked those two tabs the same day. She now keeps an “invoice logo” folder with a dark PNG and a black one, separate from the website files. After any change, she downloads one new invoice and prints it before calling it done.

## FAQ

### What size should a logo be for an invoice?

About 472 pixels wide for a logo printed at 40 mm. A 1,000-pixel PNG under 1 MB suits most invoices.

### Why can’t I upload a new logo in GST Pro?

There’s already one in place. Click the red bin button next to it, then upload the new file.

### Can I use a different logo for one document?

Yes. Use **Add Logo** under **Overview → Logo** in that template.

### Is an invoice without a logo valid?

A logo isn’t among the details Rule 46 lists. Check that the listed details are there, and ask your CA if you’re unsure.

**Related:** [Does a GST Invoice Need a Signature?](/blog/signature-on-gst-invoice) · [GST Invoice Still Using the Old Template?](/blog/gst-invoice-still-old-template) · [How to Customize Your GST Invoice Template in GST Pro](/blog/gst-pro-customize-invoice-template) · [Invoice Printing Faint, Blurry or Tiny? How to Fix It](/blog/invoice-print-faint-blurry-tiny)
