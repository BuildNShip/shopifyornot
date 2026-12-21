---
title: "FSSAI Number on Invoice: Rules and Shopify Setup"
description: "Selling food online? The FSSAI number on invoice rule covers every food business. See what the order says, what your website must show and how to set it up."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["FSSAI", "GST Invoice", "Food Business", "Shopify India", "GST Pro"]
keywords: ["fssai number on invoice", "fssai license number on bill", "fssai registration number invoice", "fssai rules for online sellers"]
readingTime: "7 min read"
cover:
    url: "/blog/fssai-number-on-invoice.webp"
    alt: "Poster reading “FSSAI on invoices” beside a checklist: licence – 14 digits; food sellers – add it; template – header; then – test print"
---

Yes, if you sell food you need your FSSAI number on invoice and bill copies. FSSAI made its 14-digit licence or registration number mandatory on receipts, invoices, cash memos and bills for all food businesses from January 1, 2022. Shopify and most invoice templates won’t add it for you, so you put it in once and check that it prints.

This applies to a snack brand, and also to a clothing store that adds one box of cookies to a hamper.

**Rules checked against [FSSAI’s order](https://fssai.gov.in/upload/advisories/2021/10/6156936ac80bbOrder_License_Number_Print_01_10_2021.pdf) and steps against the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao sells kurtas, T-shirts and bed linen at Saanjh Cotton Co. in Bengaluru. For the new year she planned a hamper: a table runner, two napkins and a tin of cookies from a local bakery. The baker mentioned that his FSSAI number was printed on the tin. Then he asked whether hers would be on the bill. She didn’t have one. Her store had never sold food.

## The FSSAI number on invoice rule

The rule comes from an FSSAI order dated June 8, 2021. A [second order](https://fssai.gov.in/upload/advisories/2021/10/6156936ac80bbOrder_License_Number_Print_01_10_2021.pdf), dated September 30, 2021, moved the start date to January 1, 2022, and has the first one attached. Together they say:

- **What:** the 14-digit FSSAI licence or registration number.
- **Where:** cash receipts, purchase invoices, cash memos, bills and similar documents.
- **Who:** all food businesses.
- **Two documents:** if you issue two for one transaction, such as a transport challan and an invoice, the number goes on both.
- **The only exemption:** the GST e-way bill and other government documents that are system generated.

The order adds that a missing number will be taken to indicate non-compliance, or that the business isn’t registered or licensed. It also says you don’t need any new document. The number goes on the bill you already issue.

[FSSAI’s licensing FAQ](https://fssai.gov.in/upload/uploadfiles/files/FAQs_Licensing_Registration_21_12_2022.pdf) repeats the rule in question 112. GST law is separate: [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) doesn’t ask for an FSSAI number, so an invoice can be fine for GST and still miss this.

## Whose number goes on it?

Yours, as the business selling the food and issuing the invoice. The order points out that packaged food already shows the manufacturer’s number, and that the invoice is there to trace the path from the manufacturer to the customer. The baker’s number on the tin doesn’t replace the seller’s number on the bill.

Section 31 of the Food Safety and Standards Act, as the order cites it, requires every food business operator to get a licence or registration **before** starting. Which one depends on turnover. These are the [limits from April 1, 2026](https://www.fssai.gov.in/upload/advisories/2026/03/69b4054bb6cd6Order%20dated%2013thMarch2026_Revised%20Turnover%20threshold.pdf):

| Type | Turnover |
| --- | --- |
| Registration | Up to ₹1.5 crore |
| State licence | Above ₹1.5 crore, up to ₹50 crore |
| Central licence | Above ₹50 crore |

Turnover isn’t the only thing to check. The licensing FAQ, last updated in 2022, also says businesses selling food through their own e-commerce platform need a licence in the e-commerce category (question 80). If food is a small part of your store, ask FSSAI or a food licensing consultant which category fits before your first sale.

## What your website should show

Labels and listings have their own rules.

- **Label details before the sale.** Under regulation 4(2) of the [Labelling and Display Regulations](https://fssai.gov.in/upload/uploadfiles/files/Comp_Labelling%20Display_Version%20VII_03042025.pdf), when food is sold through e-commerce, the mandatory label details must reach the customer before the sale. Batch number, best before, expiry and manufacturing dates are left out of that. The FSSAI logo and licence number are among the label details.
- **On marketplaces.** A [December 2024 advisory](https://www.fssai.gov.in/upload/advisories/2024/12/674efa161d756Adobe%20Scan%203%20Dec%202024.pdf) says e-commerce food businesses mustn’t list a seller without showing their valid licence or registration.
- **Shelf life.** The same advisory asks for at least 30% of the shelf life, or 45 days, to be left at delivery.

On a Shopify product page, the simple way is a photo of the back label plus the same details in the description: ingredients, allergens, net quantity, and the FSSAI number. Your own number can also go in the store footer.

## Add the number to your Shopify invoice

Shopify [doesn’t create a GST-compliant bill](https://help.shopify.com/en/manual/taxes/india-gst), so Indian stores use an invoicing app or accounting software. Whichever you use, look for a custom note, footer or header field.

We’re a Shopify agency, and [GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build and use across our Indian stores. It has no ready-made FSSAI field. There are three ways to add the number, all described in its [template guide](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa).

### Option 1: At the bottom, without code

1. Go to **Templates** and open the **Invoice** tab.
2. Click **Customize** on the active template.
3. Open **Notes → Notes** and type the line in **Custom Note**, for example “FSSAI Lic. No. 12345678901234”. The footer note works too.
4. Check the preview, then click **Save**.

### Option 2: In the header, with GST Pro AI

This is on paid plans.

1. On the same screen, turn on **Code Editor** and open the **AI** tab.
2. Ask: “Add ‘FSSAI Lic. No. 12345678901234’ below the email address in the header.”
3. Check the preview and click **Save**.

Leave **Code Editor** on afterwards. While it’s off, documents print from the original design and the line disappears.

### Option 3: In the code

If you know Liquid, add the line yourself in the **Code Editor** tab.

Two notes for all three. If you hold a registration and not a licence, write “FSSAI Reg. No.” instead. And repeat the change on any other document you hand over: packing slips and credit notes have separate templates.

### Only some orders have food?

The order applies when food is sold. A fixed line prints on every invoice, including kurta-only ones. We found nothing in the order against that, and it’s easier than remembering. If you’d rather show it only on food orders, ask GST Pro AI for a condition, such as a product tag, and test one order of each kind.

## Test it before the first sale

1. Place a test order with the food item.
2. Print the invoice and count the digits. There should be 14.
3. Compare them with your certificate, digit by digit.
4. Open the PDF your customers get by email, because that’s the copy most of them see.
5. Check the product page for the label details.

A hamper with food also raises a tax question, since items at different rates sold for one price can be taxed at the highest of them. See [GST on bundles and gift hampers](/blog/gst-bundles-gift-hampers-shopify).

## How Ananya handles it now

She held the hamper back until her FSSAI paperwork came through, and launched with the textile items only. Once she had her number, she added it with GST Pro AI below the email address on her invoice, and did the same on the packing slip. She left it on for every order.

Her hamper page now has a photo of the cookie tin’s label and the ingredients in text. Before she adds any new product type, she asks one question first: does it need a licence I don’t have?

## FAQ

### Is it mandatory to print the FSSAI number on a bill?

Yes, for food businesses. FSSAI’s order covers cash receipts, invoices, cash memos and bills from January 1, 2022.

### Do I need the FSSAI number on an e-way bill?

No. The order exempts the GST e-way bill and other system-generated government documents. Your own invoice still needs it.

### I only resell packaged food. Does the rule apply to me?

The order covers all food businesses, not only manufacturers, and it specifically mentions pre-packaged food. Your number goes on your invoice.

### Can I put the manufacturer’s FSSAI number on my invoice?

It isn’t a substitute for yours. The manufacturer’s number belongs on the pack.

### Does an FSSAI number expire?

Under FSSAI’s [March 2026 changes](https://fssai.gov.in/upload/uploadfiles/files/Press%20Release_FSSAI%20Reforms_130326.pdf), licences and registrations have perpetual validity. They can still be suspended or cancelled, so check yours is active.

**Related:** [GST on Bundles and Gift Hampers on Shopify](/blog/gst-bundles-gift-hampers-shopify) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [How to Edit Your GST Invoice Template with GST Pro AI](/blog/gst-pro-ai-invoice-template)
