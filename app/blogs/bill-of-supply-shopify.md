---
title: "Bill of Supply on Shopify: Format and Setup"
description: "Bill of supply on Shopify: who issues one, the Rule 49 format, the composition declaration, and how to set up 0% GST, the title and the columns in GST Pro."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST", "Bill of Supply", "Composition Scheme", "GST Pro", "Shopify India"]
keywords: ["bill of supply shopify", "bill of supply format", "rule 49 bill of supply", "composition bill of supply"]
readingTime: "7 min read"
cover:
    url: "/blog/bill-of-supply-shopify.webp"
    alt: "Poster reading “Bill of supply” beside a checklist: title – bill of supply; GST – not charged; HSN – still shown; declaration – if composition"
---

You issue a bill of supply on Shopify instead of a tax invoice when you sell GST-exempt goods or you’re registered under the composition scheme. It shows the value of the sale and no GST. Shopify doesn’t create one, so you stop charging GST at checkout and then adapt an invoice template, which is what this guide does with [GST Pro](https://apps.shopify.com/gst-invoice-pro).

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. It’s built around tax invoices and has no separate “Bill of Supply” document, so this is an adapted invoice template. Have your CA approve a sample before you use it.

**Rules checked against CBIC sources, and steps against the [GST Pro documentation](https://docs.gstproindia.com/) and Shopify’s help pages, on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao sells kurtas, T-shirts and bed linen through Saanjh Cotton Co. in Bengaluru, all of it taxable. For Raksha Bandhan she adds cotton rakhis made by a neighborhood workshop. Her CA tells her that rakhis are exempt from GST, and that a rakhi-only order needs a bill of supply, not a tax invoice.

Her first test order printed a “Tax Invoice” with 18% GST on a rakhi. She needs to fix the tax and the document.

## Who issues a bill of supply?

[Section 31(3)(c) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) names two groups of registered sellers:

| Seller | Document | Extra wording |
| --- | --- | --- |
| Sells exempt goods or services | Bill of supply | None under Rule 49 |
| On the composition scheme (Section 10) | Bill of supply for every sale | Declaration at the top |
| Regular scheme, taxable goods | Tax invoice | Not applicable |
| Taxable and exempt goods in one order, unregistered buyer | May issue one “invoice-cum-bill of supply” | Fields of both documents |

The last row is [Rule 46A](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46a_v1.00.html). It covers unregistered buyers only. For a mixed order from a buyer with a GSTIN, ask your CA how to split it.

**What counts as exempt?** The list for goods is [Notification 10/2025–Central Tax (Rate)](https://egazette.gov.in/WriteReadData/2025/266210.pdf), in the Gazette. Its schedule includes rakhis, other than those made of goods in Chapter 71, which covers precious metals and stones. Check your exact product, because the wording matters.

**Small sales.** Under Section 31(3)(c), you may skip the bill of supply when the value is under ₹200. By way of Rule 46’s proviso, that applies when the buyer is unregistered and doesn’t ask for one, and you issue a single consolidated document for those sales at the end of the day.

## Bill of supply format under Rule 49

[Rule 49 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule49_v1.00.html) lists the contents. There’s no official layout to copy.

- Your name, address and GSTIN
- A consecutive serial number of up to 16 characters, unique for the financial year
- The date of issue
- The buyer’s name, address and GSTIN or UIN, if they’re registered
- The HSN code
- A description of the goods or services
- The value, after any discount
- A signature or digital signature, which isn’t required on an electronic bill of supply issued under the Information Technology Act, 2000

Unlike a [tax invoice](/blog/gst-invoice-format), it lists no tax rate or amount.

**The composition declaration.** [Rule 5(1)(f)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter2/rule5_v1.00.html) requires these words at the top of the bill: “composition taxable person, not eligible to collect tax on supplies”. A seller of exempt goods on the regular scheme doesn’t add this.

Composition sellers also can’t sell to other States, which rules out most online stores. See [the composition scheme for online sellers](/blog/gst-composition-scheme-online-sellers).

## How to set up a bill of supply on Shopify

Do the tax first and the template second. GST Pro works out GST from its own HSN rates and doesn’t copy Shopify’s checkout tax, so both need to be at zero.

### Step 1: Stop charging GST at checkout

**If only some products are exempt:**

1. In your Shopify admin, go to **Products** and open the exempt product.
2. In the **Price** section, turn off **Charge tax**.
3. Click **Save**.

**If everything you sell is exempt, or you’re on composition,** you can set the India rates to 0% instead:

1. Go to **Settings → Taxes and duties**.
2. Under **Tax regions**, click India.
3. Under **Base taxes**, set the country and state rates to 0%, and click **Save**.

These steps are from Shopify’s pages on [tax exemptions](https://help.shopify.com/en/manual/taxes/tax-overrides) and [manual tax rates](https://help.shopify.com/en/manual/taxes/manual-tax-settings). Place a test order afterwards and confirm there’s no tax line.

### Step 2: Set 0% in GST Pro

1. Go to **Products & HSN → All HSN’s** and click **Add HSN**.
2. Find the product’s HSN and set **GST Rate** to 0%. For goods the tariff lists under “Any Chapter”, as it does rakhis, search for and select **Any Chapter**. GST Pro sets that to 0%.
3. Click **Save Changes**, then assign the code to the products with a collection rule.
4. If everything you sell is at 0%, also set this code under **Apply Default HSN** on the **Collection Rules** tab.

Don’t skip the last step for an all-exempt or composition store. A product or custom item with no HSN falls back to 18%, which is what happened to Ananya’s rakhi.

In **Settings → Taxes**, check **Shipping GST** too. If it’s a fixed rate, it applies whatever is in the order. Ask your CA how delivery charges should be treated on exempt sales.

### Step 3: Change the template

1. Go to **Templates → Invoice** and click **Customize**. Keep your normal design as it is and use **Preview & Personalize** on a second one if you also issue tax invoices.
2. Under **Overview**, change **Invoice title** to “Bill of Supply”.
3. Under **Line Items → Line Items Order**, click the eye icon to hide the GST and tax split columns. Keep the description, HS code, quantity and total.
4. Under **Order Totals → Totals Order**, hide the tax lines, such as total tax and shipping tax.
5. **Composition sellers:** add the declaration at the top. The custom note and footer print lower down, so ask [GST Pro AI](/blog/gst-pro-ai-invoice-template) (paid plans) to add the line under the title, or add it in the **Code Editor**.
6. Click **Save** and print a test order.

### If you sell both taxable and exempt goods

Printing from **Orders** uses one active invoice template for every order. That leaves three kinds of order to handle: taxable only, exempt only and mixed.

- **Few exempt orders:** select the Bill of Supply template, print those orders, then select your tax invoice again. Automatic emails use whichever template is active, so switch back straight away.
- **Many exempt orders:** a title that changes with the order’s tax needs custom code. GST Pro templates are written in Liquid and can read the order’s tax breakdown. Ask GST Pro AI for it and preview all three kinds of order before saving.

Don’t hide the tax columns on a template that also prints taxable sales.

## What about returns?

GST Pro’s GSTR-1 push doesn’t create the entries for [nil-rated and exempt supplies](/blog/gst-pro-push-gstr1-gst-portal), so a regular-scheme seller adds those on the portal. Composition sellers file CMP-08 and GSTR-4 instead of GSTR-1.

## How Ananya handles it now

She turned off **Charge tax** on the rakhis, added the **Any Chapter** code at 0% and put the rakhis in their own collection with a rule. The 18% disappeared.

She then customized a second template titled “Bill of Supply”, with no tax columns and no composition declaration, since she’s on the regular scheme. Rakhi-only orders are printed in one sitting each evening, and then she selects the tax invoice again. For a kurta and rakhi bought together by a shopper without a GSTIN, her CA approved one document titled “Invoice-cum-Bill of Supply” with the kurta’s tax shown.

Next season, she’ll ask about the GST rate before listing a new product line.

For the product set-up, see [selling nil-rated products on Shopify](/blog/nil-rated-exempt-products-shopify).

## FAQ

### Can I charge GST on a bill of supply?

No. It’s for sales where no tax is charged to the buyer. A composition seller can’t collect GST from customers at all.

### Do I need a separate number series?

No. Rule 49 allows one or more series. Each number must be unique for the financial year.

### Can a Shopify store that ships across India use the composition scheme?

No. The scheme bars inter-State sales of goods. An exempt-goods seller on the regular scheme doesn’t face that bar.

### Can my business customer claim credit from a bill of supply?

There’s no GST on it, so there’s nothing to claim.

**Related:** [GST Composition Scheme for Online Sellers](/blog/gst-composition-scheme-online-sellers) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [How to Add HSN Codes and GST Rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates) · [GST Invoice Still Using the Old Template?](/blog/gst-invoice-still-old-template)
