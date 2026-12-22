---
title: "Set Up Shopify Taxes for India: Rates and Overrides"
description: "Shopify tax settings for India: replace the default 18% rates, add collection overrides for other rates, set shipping tax, and see what Shopify can’t do with slabs."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Tax Settings", "GST Rates"]
keywords: ["shopify tax settings india", "shopify tax override collection", "shopify gst rate india", "charge tax on shipping shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-tax-settings-india.webp"
    alt: "Poster reading “Shopify taxes for India” beside a checklist: default – 18% on all; base rate – your main rate; overrides – one per rate; test – 2 checkouts"
---

Shopify’s tax settings for India start with a default of 18% on everything, so goods taxed at 5% are overcharged until you change the base rate or add a collection override. Set your home State and base rate, decide whether prices include tax, add one override for each other rate, and then check shipping. This guide covers checkout only; the GST invoice is a separate record.

**Steps checked against [Shopify’s GST in India help](https://help.shopify.com/en/manual/taxes/india-gst), [tax overrides](https://help.shopify.com/en/manual/taxes/tax-overrides), [tax-inclusive prices](https://help.shopify.com/en/manual/taxes/include-exclude-taxes), [shipping tax](https://help.shopify.com/en/manual/taxes/shipping-tax) and [Notification 9/2025-Central Tax (Rate)](https://taxinformation.cbic.gov.in/view-pdf/1010436/ENG/Notifications) on December 22, 2026.**

## A Coimbatore store charging 18% on 5% goods

*Lakshmi is a fictional composite, not a real client: we made her up to show a setup mistake many Indian Shopify stores make in their first month.*

Lakshmi sells cotton bedsheets and ceramic dinnerware from Coimbatore. Her prices include GST. A customer in Chennai bought a ₹1,800 dinner set, and the Shopify order showed ₹274.58 of tax: 18%. Her GST invoice for the same order showed ₹85.71: 5%. She had never added an override, so Shopify charged its default on everything, and its tax report disagreed with her invoices on every order.

## Which GST rates apply to these products?

Rates come from [Notification 9/2025-Central Tax (Rate)](https://taxinformation.cbic.gov.in/view-pdf/1010436/ENG/Notifications), in force from September 22, 2025. It lists central tax; the total GST is double that.

| Product | Heading | Rate in the notification | Total GST |
| --- | --- | --- | --- |
| Ceramic tableware (porcelain, china or other ceramic) | 6911, 6912 | 2.5% (Schedule I) | 5% |
| Made-up textile articles, such as bedsheets, sale value up to ₹2,500 per piece | 63 | 2.5% (Schedule I) | 5% |
| The same, sale value above ₹2,500 per piece | 63 | 9% (Schedule II) | 18% |

So most of Lakshmi’s catalogue is 5%, but her ₹3,200 bedsheet sets are 18%. Confirm the heading for each of your products with your CA before you build overrides around it.

## Step 1: Fix the default Shopify tax settings for India

Shopify’s [India help](https://help.shopify.com/en/manual/taxes/india-gst) sets these defaults and calls them a starting point to review, not settings to use as they are:

| Shopify tax | Default |
| --- | --- |
| Country tax | CGST 9% |
| Every State except Karnataka | IGST 18%, instead of the federal tax |
| Karnataka | SGST 9%, added to the federal tax |

The defaults assume a Karnataka seller. Lakshmi is in Tamil Nadu, so her home State needs SGST added to the federal tax, and Karnataka needs IGST instead of it. Shopify also can’t show CGST and SGST as two lines; it charges the combined rate. Our guide to [IGST instead of CGST and SGST](/blog/igst-instead-of-cgst-sgst-shopify) walks through the region settings.

Set the base rates to your most common rate and override the rest. Most of Lakshmi’s products are 5%, so 5% became her base and the 18% sets got an override.

## Step 2: Decide whether prices include tax

Go to **Settings > Taxes and duties** and tick **Include sales tax in product price and shipping rate** if your listed prices already include GST, as many Indian stores do. Shopify then works tax out of the price with this formula from its [help page](https://help.shopify.com/en/manual/taxes/include-exclude-taxes):

Tax = (Tax rate × Price) / (1 + Tax rate)

Here’s what the setting does to Lakshmi’s ₹1,800 dinner set:

| Setting | Rate Shopify uses | Customer pays | Tax on the order |
| --- | --- | --- | --- |
| Prices include tax | 18% (default) | ₹1,800 | ₹274.58 |
| Prices include tax | 5% (correct rate) | ₹1,800 | ₹85.71 |
| Prices exclude tax | 18% (default) | ₹2,124 | ₹324 |
| Prices exclude tax | 5% (correct rate) | ₹1,890 | ₹90 |

With prices including tax, the wrong rate only puts the wrong tax in Shopify’s reports. With prices excluding tax, it overcharges the customer.

## Step 3: Add a collection override for each other rate

Shopify has no GST rate field on a product. Its India help suggests a hidden collection for each tax category, with an override on each collection. Following Shopify’s [tax overrides steps](https://help.shopify.com/en/manual/taxes/tax-overrides):

1. Go to **Products > Collections** and click **Add collection**.
2. Title it for the rate, such as “GST 5%”. Shopify calls these hidden collections, so leave it out of your store’s menus.
3. Under **Products**, click **Add products**, select every product at that rate, click **Add**, then **Save**.
4. Go to **Settings > Taxes and duties** and click **India**.
5. In **Product overrides**, click **Add override**.
6. Choose the collection and the region, enter the **Tax rate**, and click **Add override**.

Two rules from Shopify’s help catch people out:

- **Add products by hand.** Shopify says you can’t apply tax overrides to products added to a collection automatically by conditions. A smart collection such as “Type is Dinnerware” won’t work.
- **Enter the rate to collect.** The number is the tax charged, not the amount taken off.

Shopify’s help doesn’t spell out how an India override combines with the regional “added to” and “instead of” rates. So after saving, place two test checkouts: one to an address in your own State and one to another State. Put a 5% product and an 18% product in each cart, and check each line’s tax matches its rate both times. Do this before you trust the reports.

## Step 4: Check the tax on shipping

Shipping is taxed separately from products. In **Settings > Taxes and duties**, under **Global settings**, **Charge tax on shipping rates** turns tax on shipping on or off. Shopify’s [shipping tax help](https://help.shopify.com/en/manual/taxes/shipping-tax) says product overrides don’t change the shipping tax, and shipping overrides don’t change product tax.

To set a different rate on delivery fees, use **Shipping overrides** on the India page: click **Add override**, choose the region, enter the **Tax rate** and click **Add override**.

Which rate shipping should carry is a GST question, and an order can hold items at two rates. See [GST on shipping charges](/blog/gst-on-shipping-charges-shopify) and agree a rule with your CA.

## Why Shopify says 18% and the invoice says 5%

Shopify charged its default because Lakshmi hadn’t changed the base rate or added an override; Lakshmi’s invoice app took the rate from the HSN code saved in the app. Fix the rates, and new orders match. Orders already placed keep Shopify’s original tax line. If prices included tax, the customer paid the right total and the invoice is the record your CA files from. If prices excluded tax, the customer was overcharged, so ask your CA how to correct it. Our guide to an [invoice that doesn’t match the order](/blog/gst-invoice-not-matching-shopify-order) covers the invoice side.

## What Shopify can’t do

Know these limits before you rely on checkout tax alone:

| Need | Shopify | Workaround |
| --- | --- | --- |
| Rate that changes with price, like the ₹2,500 textile line | No price-based override for India in the help center | Keep products above and below the line in separate collections, and move a product when its price crosses |
| Rate from the HSN code | The **HS tariff code** field holds the code, but the help doesn’t describe it setting a rate | Collection overrides |
| A GST-compliant invoice | Shopify says it doesn’t create one | An invoice app or billing software |

The first limit hits sales hardest. If a ₹2,800 bedsheet set in the 18% collection is discounted to ₹2,400, Shopify still charges 18%. Whether the discount moves it to 5% is a GST question; see [the ₹2,500 clothing slab and discounts](/blog/gst-2500-clothing-slab-discount). Keep a list of price-band products and check it before every sale.

If you need a GST invoice with HSN codes and per-item slabs, [GST Pro](https://apps.shopify.com/gst-invoice-pro) does that part. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. Its [setup guide](/blog/gst-pro-setup-guide-shopify) starts where this post ends.

## A checklist you can copy

1. List every product with its HSN code and GST rate, confirmed with your CA.
2. Set your home State to SGST added to the federal tax; every other State to IGST instead of it.
3. Choose whether prices include tax.
4. Create one hand-picked, hidden collection per rate, and one per price band for goods with a ₹2,500 line.
5. Add a product override for each collection.
6. Decide the shipping rate and add a shipping override if it differs from the base.
7. Place two test checkouts, in-State and out-of-State, and compare the tax with your invoice. Repeat after new products, price changes across ₹2,500 and sales.

**Related:** [IGST Instead of CGST and SGST on Shopify? Fix It](/blog/igst-instead-of-cgst-sgst-shopify) · [GST Invoice Total Not Matching the Shopify Order?](/blog/gst-invoice-not-matching-shopify-order) · [GST on Shipping Charges for Shopify Stores in India](/blog/gst-on-shipping-charges-shopify) · [GST 2.0 Rate Changes: Updating Your Shopify Store](/blog/gst-rate-changes-2025-shopify)
