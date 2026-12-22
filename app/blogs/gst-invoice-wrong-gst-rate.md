---
title: "GST Invoice Showing 18%? Fix the Wrong GST Rate"
description: "GST invoice showing 18% when your product is 5%? Work through the usual causes in GST Pro, from missing HSN rates to taxing options, and fix each one in minutes."
date: "2026-12-11"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GST", "HSN Codes", "Troubleshooting"]
keywords: ["gst invoice showing 18%", "wrong gst rate on invoice shopify", "gst pro 18 percent", "invoice gst rate not updating"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-invoice-wrong-gst-rate.webp"
    alt: "Poster-style cover: “18% on the invoice?” beside a kurta that should be 5% but shows 18%, with checks for the product’s GST rate, the default for new items and the price slab rule"
---

Your product is taxed at 5% in Shopify, the customer paid the right amount, and the invoice still says 18%. Or you changed a rate last week and the invoice still shows the old one. Both have a short list of causes, and most stores hit the first one. This checklist goes through them in order of likelihood: what causes it, how to check, and how to fix it in [GST Pro](https://apps.shopify.com/gst-invoice-pro).

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 22, 2026.**

## Why does the invoice show 18% when Shopify charged 5%?

GST Pro doesn’t copy the tax rate Shopify applied at checkout. Its [documentation on the 18% rate](https://docs.gstproindia.com/docs/why-gst-pro-shows-18-gst-instead-of-the-shopify-tax-rate-c63f2a30-0971-46de-9228-c6e6061e16a9) explains that it works out GST on each invoice line from the HSN code and GST rate saved for that product **in GST Pro**. Shopify’s tax lines aren’t used to pick the rate, even if you changed the rate by hand on the order.

When a product has no HSN in GST Pro, and no default HSN catches it, the app falls back to 18%. Custom items added to an order get the fallback too, unless a default HSN is set. So a product you set to 5% in Shopify, but never in GST Pro, prints at 18%.

The order total doesn’t change. GST Pro treats what the customer paid as the final value and splits it into taxable value and GST.

Example: a ₹1,926 order.

| Rate on the invoice | Taxable value | GST | Total |
| --- | --- | --- | --- |
| 18% (fallback) | ₹1,632.20 | ₹293.80 | ₹1,926 |
| 5% (correct rate set) | ₹1,834.29 | ₹91.71 | ₹1,926 |

Only the split moves, so a wrong rate is easy to miss on the total.

## 1. The product has no GST rate or HSN code in GST Pro

**Check:** on GST Pro 2.0, where the menu on the left shows **Products & HSN**, the GST rate belongs to the HSN code. Open the **Products** tab and use the **With Missing HSN’s** view. It lists products whose **Source** is **Missing**, which fall back to 18%. For one order, click **Edit HSN & GST** on its print page to see which HSN each line is using.

**Fix:**

1. Go to **Products & HSN** and open the **All HSN’s** tab.
2. Click **Add HSN**, enter the HSN code and check its **GST Rate**, then click **Save Changes**.
3. On the **Products** tab, click **⋯** on the product’s row, turn on **Manually override**, pick the HSN and click **Save changes**. For several products, tick them and use **Edit HSN Manually...**.

For a big catalogue, use **Apply HSN manually → Bulk edit as CSV** on the Products tab, or the **Collection Rules** tab to assign an HSN to every product in a collection. If the HSN is right but its rate is wrong, edit the rate on **All HSN’s**; every product using that code follows. GST Pro’s [wrong GST troubleshooting page](https://docs.gstproindia.com/docs/an-invoice-shows-the-wrong-gst-or-a-missing-hsn-305d1ca2-e210-4cad-8f44-3405bb2984ae) covers the other causes.

**On the earlier version (V1)**, where the menu shows **Products**, use the **Missing HSN and GST** filter on the Products page, then change rates one by one or with **Bulk Edit as CSV**, as the [V1 docs](https://docs.gstproindia.com/docs/update-gst-and-hsn-for-products-v1-a7cc9c42-43bf-4ca1-905c-c901e9621c28) describe.

Our guides to [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates) and [bulk updating HSN codes by CSV](/blog/bulk-update-hsn-codes-csv-shopify) walk through each route.

## 2. The product was added after you set up GST Pro

You set every rate on day one. Then you added a new collection last month, and those products print at 18%.

**Check:** look at the With Missing HSN’s view again (step 1). New products and custom items added to orders are the usual gaps.

**Fix:** set a default HSN so new items stop falling back to 18%. Open **Products & HSN → Collection Rules**, turn on **Apply Default HSN**, click **Pick default HSN**, choose your most common code and click **Save**. It’s used whenever a product has no rule, override or HSN of its own, and for custom items, per the docs on the [default HSN](https://docs.gstproindia.com/docs/default-hsn-and-custom-items-18e579d4-185a-45b7-91ec-248fee02ad7b). A collection rule also covers new products in that collection automatically.

**On the earlier version (V1):** go to **Settings → Taxes → Default GST Rate**, enter your rate and save. It applies to new products and custom items; existing products keep their rate. See the [V1 default rate docs](https://docs.gstproindia.com/docs/set-default-gst-rate-for-new-custom-products-v1-2c3c7e21-1e01-444d-9934-ad55b55c9afe).

## 3. The invoice shows 0%, not 18%

**Check:** go to **Settings → Taxes** and look at **Taxing options**.

- **Tax all Products** applies GST to every product and ignores Shopify’s **Charge tax on this product** checkbox.
- **Tax only “Taxable” products** applies GST only to products with that checkbox on in Shopify. Products without it get no GST.

**Fix:** if you don’t use Shopify’s taxable checkbox, switch to Tax all Products. If you do, open the product in Shopify, find the Price section and turn on **Charge tax on this product**. The [taxing options page](https://docs.gstproindia.com/docs/tax-all-products-or-only-taxable-products-2d404c51-b470-4586-9370-731412625373) covers both.

International orders also get 0% when zero GST for export orders is turned on. That’s expected.

## 4. The rate is right on cheap items and wrong on expensive ones

Clothing and footwear are taxed at a lower rate below a selling-price threshold. On GST Pro 2.0 this sits on the HSN code: with **GST rate varies with selling price** turned on, the HSN has a **Selling price threshold** and a **GST Rate upto threshold**. The app compares the threshold with the selling price of one unit after discounts, per the docs on [rates that vary with selling price](https://docs.gstproindia.com/docs/gst-rates-that-vary-with-selling-price-b418887f-f588-45af-b954-dba279734032).

**Check:** if a kurta at one price shows the higher rate, look at its unit price after the discount, not the list price. Then open the product’s HSN on the **All HSN’s** tab and check the threshold and both rates. On the earlier version (V1), the product has **GST** and **Min GST** fields instead.

**Fix:** our guide to [clothing and footwear GST slabs](/blog/gst-pro-clothing-footwear-gst-slabs) covers the full setup.

## 5. Discounted orders and shipping lines

- **GST lower than expected on a discounted order:** GST is worked out on the price after discounts, so this is usually correct. See [GST on discounts and free gifts](/blog/gst-on-discounts-free-gifts-shopify).
- **Shipping at a different rate:** shipping has its own setting under **Settings → Taxes**. **Automatic Shipping GST** uses the highest product rate in the order; turn it off to use the fixed rate in **Shipping GST**. See [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).

## I fixed the rate. Will old invoices update?

Yes, for most invoices. GST Pro’s docs say there’s nothing to regenerate. It builds the invoice fresh every time you print, download or send it, so the corrected rate appears the next time you open it, including on older orders.

Two things don’t update on their own:

- **A PDF you already downloaded or sent.** Download or send the invoice again.
- **An e-invoice already submitted to the IRP.** It keeps the submitted values. Cancel it within 24 hours or issue a credit note. See [e-invoicing in GST Pro](/blog/gst-pro-e-invoice-setup).

One more case: orders placed before 22 September 2025 use the rate saved for that earlier period, so they can show the old rate on purpose.

## Can the invoice just follow Shopify’s tax?

Stores whose **Settings → Taxes** page has a **Tax Behaviour** option can switch to **Invoice only mode**, which uses Shopify’s order data. The docs recommend **Default Mode** and say Invoice only mode has no reports and limited GST settings, and that it can cause differences in reports. Read [Default Mode vs Invoice Only Mode](https://docs.gstproindia.com/docs/default-mode-vs-invoice-only-mode-5bcc1511-639a-4d62-beb8-376140fddf31) before switching.

## Check it with a test order

After any fix, place a test order with one product from each rate you sell, plus a custom item and a shipping charge. Open the invoice and check each line’s rate, the shipping rate and the total. If a line still shows 18%, go back to step 1 for that product. New to the app? Start with our [GST Pro setup guide](/blog/gst-pro-setup-guide-shopify).

Seeing 0% instead? See [why GST shows zero on an invoice](/blog/gst-showing-zero-on-invoice).

## FAQ

### Why is my invoice showing 18% when my product is 5%?

GST Pro takes the rate from the HSN assigned to the product under Products & HSN, not from Shopify’s checkout tax. If the product has no HSN in GST Pro and no default HSN is set, it falls back to 18%.

### I set the GST rate but the invoice still shows the old rate. Why?

You may be looking at a PDF downloaded before the change; open or download the invoice again. Orders placed before 22 September 2025 keep the rate for that period, and e-invoices already sent to the IRP keep their submitted values.

### Do I need to regenerate old invoices after changing the rate?

No. GST Pro builds the invoice fresh each time you print, download or send it, so older orders show the new rate.

### Why does my invoice show 0% GST?

Check **Taxing options** in **Settings → Taxes**. With Tax only “Taxable” products, products without Shopify’s **Charge tax on this product** checkbox get no GST.

### Will fixing the rate change my order total?

No. GST Pro splits the amount the customer paid into taxable value and GST, so only the split changes.
