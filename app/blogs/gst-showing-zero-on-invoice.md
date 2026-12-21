---
title: "GST Showing Zero on Your Invoice? Fix It"
description: "GST showing zero on your invoice? Check Shopify’s Charge tax box, the taxing option, a 0% HSN rate, export orders and voided orders, then reprint it correctly."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GST", "Troubleshooting", "Shopify India"]
keywords: ["gst showing zero on invoice", "invoice shows 0 gst", "charge tax on this product shopify", "tax only taxable products"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-showing-zero-on-invoice.webp"
    alt: "Poster reading “GST shows zero?” beside a checklist: tax setting – all products; charge tax – ticked?; GST rate – missing?; exports – 0% on purpose"
---

GST showing zero on an invoice usually means the product has **Charge tax** turned off in Shopify while your invoice app is set to tax only taxable products. Turn the box on, or switch the app to tax every product, then print the invoice again. If that isn’t it, the cause is a 0% rate on the HSN code, an order shipped abroad, or a line that is meant to be zero.

The steps below use [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao of Saanjh Cotton Co. in Bengaluru added six cotton towels to her store before a weekend sale. On Monday she printed the invoices. The kurtas had GST. The towels, on the same invoices, said 0%.

She had already given the towels an HSN code with the right rate, so she assumed the app was broken. Because only some lines were zero, the answer was in the products.

## Is every line zero, or only some?

This narrows it down fastest.

| What you see | Likely cause |
| --- | --- |
| Some products are 0%, others are fine | **Charge tax** is off on those products, or their HSN has a 0% rate |
| Every line is 0% on an order going abroad | Zero GST for exports is on. This is expected |
| Every product is 0% on Indian orders | All your products are untaxed in Shopify, and the app follows that setting |
| CGST and SGST are zero, but IGST has an amount | Not an error. It’s an inter-state sale |
| Only shipping is 0% | The shipping GST setting |
| A cancelled order shows zero amounts | A voided order on the earlier version of GST Pro |

## Fix 1: Check “Charge tax” and your taxing option

GST Pro’s **Taxing options** setting has [two choices](https://docs.gstproindia.com/docs/tax-all-products-or-only-taxable-products-2d404c51-b470-4586-9370-731412625373):

- **Tax all Products** applies GST to every item and ignores Shopify’s tax checkbox.
- **Tax only “Taxable” Products** applies GST only where the checkbox is on in Shopify. Everything else shows 0%.

**If everything you sell carries GST:**

1. In GST Pro, go to **Settings → Taxes**.
2. Under **Taxing options**, choose **Tax all Products**.
3. Click **Save** and print the invoice again.

**If you sell a mix of taxable and exempt items,** keep **Tax only “Taxable” Products** and fix the product:

1. In your Shopify admin, go to **Products** and open the product.
2. In the **Price** section, turn on **Charge tax**. Some screens call it **Charge tax on this product**.
3. Click **Save**, then print the invoice again.

Fix the product even if you choose **Tax all Products**. The checkbox also controls Shopify’s own checkout: with it off, [Shopify charges no tax on that product](https://help.shopify.com/en/manual/taxes/india-gst). If your prices exclude tax, customers won’t be charged the GST you still have to pay.

## Fix 2: Look for a 0% rate on the HSN code

1. Go to **Products & HSN → All HSN’s**.
2. Find the product’s code and check its **GST Rate**.
3. If it’s 0 and shouldn’t be, edit it and save.

Check the period too. Each code stores one rate for orders from 22 September 2025 and another for orders before that date.

**A missing rate isn’t the usual cause of zero.** A product with no HSN normally falls back to 18% in GST Pro, not 0%. If that’s what you’re seeing, use our guide to [invoices showing 18%](/blog/gst-invoice-wrong-gst-rate).

## Fix 3: Is it an international order?

With **International / Export orders should have zero GST** on, orders delivered outside India get [0% on products and shipping](https://docs.gstproindia.com/docs/zero-gst-on-international-orders-12ec8488-6f98-42c3-8ac0-4f212458b722). That’s on purpose: exports are zero-rated under [section 16 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chaptervii/section16_v1.00.html).

If you export with payment of IGST instead, turn the setting off under **Settings → Taxes**. Our [export orders guide](/blog/zero-gst-export-orders-shopify) compares the two routes.

If an Indian order is treated as an export, look at the address the app uses to split tax. That’s the shipping address, unless you changed **Tax Split Method** to the billing address.

## Fix 4: Shipping shows no GST

Shipping has its own setting. Under **Settings → Taxes → Shipping Taxes**, either turn on **Automatic Shipping GST**, which uses the highest rate among the order’s items, or turn it off and enter a rate in **Shipping GST**. The fixed rate starts at 0, so switching automatic off without entering a number gives you zero. More in [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).

## When zero GST is correct

- **Exempt products.** Give them an HSN code with a 0% rate, since reports still need a code.
- **Gift cards.** Shopify doesn’t tax them, so with **Tax only “Taxable” Products** they show 0%.
- **A free item.** GST Pro works out tax on the price after discounts, so an item discounted to ₹0 has no GST amount. Whether a free gift affects your credit is a separate question: see [GST on discounts and free gifts](/blog/gst-on-discounts-free-gifts-shopify).
- **IGST orders.** GST is charged as IGST, or as CGST plus SGST, never all three. A zero in the other columns is normal.

## Why does a cancelled order show zero?

On the earlier version of GST Pro, **Settings → Taxes** has an option called **Include voided order amounts**. When it’s off, voided orders show zero on invoices and reports. Turn it on to see the original amounts.

On the current version, the invoice keeps its amounts after a cancellation and a [separate credit note reverses them](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443). So there, a zero on a cancelled order has one of the other causes above.

## Reprint, and check what you’ve already filed

GST Pro works out the tax each time you print, download or send an invoice, so the corrected GST appears on the next copy. Three things need a closer look:

1. **PDFs you already sent.** They don’t change. Send the customer a fresh copy.
2. **E-invoices already on the government portal.** They keep the values you submitted. You can [cancel within 24 hours](/blog/gst-pro-e-invoice-errors); after that, it takes a credit note.
3. **Returns you already filed.** If taxable sales were reported at 0%, your accountant needs the order list to correct them.

The order total stays the same, because GST Pro splits the amount the customer paid into taxable value and tax. A ₹1,180 item at 18% becomes ₹1,000 plus ₹180 GST.

## How Ananya handles it now

Her store was set to **Tax only “Taxable” Products**, and the six towels had been saved with **Charge tax** off. She turned it on for each towel and reprinted the weekend’s invoices. The order totals matched and the GST lines filled in, so she sent customers the corrected copies. She hadn’t filed for the month yet, so there was nothing to amend.

Everything she sells carries GST, so she also switched to **Tax all Products**. She still checks the tax box when she adds a product, because Shopify’s checkout depends on it. Then she places one test order before a launch and reads the GST column first.

If the product really is tax-free, see [nil-rated products: GST and HSN setup](/blog/nil-rated-exempt-products-shopify).

## FAQ

### Why is my invoice showing 0% GST on one product only?

That product probably has **Charge tax** off in Shopify while GST Pro is set to **Tax only “Taxable” Products**. If the box is on, check the rate on its HSN code.

### Should I choose Tax all Products or Tax only “Taxable” Products?

Choose Tax all Products if everything you sell carries GST. Choose the other if you also sell exempt items, and keep the checkbox correct on each product.

### Is 0% GST correct on international orders?

Usually. Exports are zero-rated, and many stores export under a Letter of Undertaking without charging IGST. Ask your CA which route you use.

### Will the customer have to pay more if I fix the GST?

Not because of the invoice. GST Pro splits the amount already paid, so the total stays the same and the taxable value gets smaller.

### Do I need to cancel the old invoice?

There’s nothing to regenerate in GST Pro; print or send it again. If an e-invoice was registered or the return is filed, speak to your accountant first.

**Related:** [GST Invoice Showing 18%? Fix the Wrong GST Rate](/blog/gst-invoice-wrong-gst-rate) · [Zero GST on Shopify Export Orders: A Setup Guide](/blog/zero-gst-export-orders-shopify) · [IGST Instead of CGST and SGST on Shopify? Fix It](/blog/igst-instead-of-cgst-sgst-shopify) · [Cancelled COD Orders Still in Your GST Report?](/blog/gst-pro-cancelled-cod-orders-report)
