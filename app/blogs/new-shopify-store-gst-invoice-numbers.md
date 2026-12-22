---
title: "Moving to a New Shopify Store: GST Invoice Numbers"
description: "New Shopify store, same GSTIN? Your GST invoice numbers must not repeat this financial year. Continue the old series or start a new prefix, and keep the old records."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Invoice Numbers", "Migration", "Shopify India", "GST Pro"]
keywords: ["new shopify store gst invoice numbers", "continue invoice series new store", "shopify order number prefix", "gst invoice number unique financial year"]
readingTime: "6 min read"
cover:
    url: "/blog/new-shopify-store-gst-invoice-numbers.webp"
    alt: "Poster reading “New store, same GSTIN” beside a checklist: old store – #1412-#2287; new store – starts #1001; new prefix – N1001; or continue – 2288"
---

Your GST invoice series belongs to your GSTIN, not to your Shopify store, so a new store must not reissue any invoice number the old store already used this financial year. A new Shopify store starts its orders at #1001 again, so if your invoices follow order numbers, give the new store its own prefix or carry on from the old store’s last invoice number.

This guide covers the new store’s numbering, the old store’s records, and the apps that don’t come across on their own.

**Rules checked against [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html), [Section 36 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section36_v1.00.html), [Shopify’s Help Center](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 22, 2026.**

## Why order #1001 can clash with an invoice you already issued

*Neha is a fictional composite, not a real client: we made her up to show what happens to invoice numbers when a store is rebuilt on a new Shopify account.*

Neha sells organic snacks from Indore. She opened her first Shopify store in 2025, and in December 2026 rebuilt it on a new Shopify account with a new theme. The GSTIN stayed the same. Her invoices used the Shopify order number.

Between April 1 and the switch, the old store issued invoices #1412 to #2287. The new store’s first order was #1001.

[Rule 46(b)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for “a consecutive serial number not exceeding sixteen characters, in one or multiple series”, “unique for a financial year”. Two problems follow:

- **Repeats.** Once the new store reaches #1412, every invoice repeats a number already issued this year, by the same GSTIN.
- **A series that runs backwards.** Even before that, #1001 after #2287 under the same format doesn’t read as one consecutive series to anyone checking your records.

Numbers from earlier financial years don’t count against uniqueness. The rule is per year.

## Can you change the Shopify order number?

Only around the edges. Shopify’s [business settings help](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings) says the first order is #1001 and you can’t change that number, but you can add a prefix or suffix:

1. In the new store, go to **Settings > General**.
2. In **Order ID format**, replace the `#` in **Prefix** with letters, such as `N`.
3. Optionally add a **Suffix**, up to 20 characters.
4. Click **Save**.

New orders then read N1001, N1002 and so on. That helps staff and customers tell new orders from old ones. It also keeps invoice numbers unique if your invoices copy the order name, since N1412 isn’t #1412. Check the full number still fits within 16 characters.

## Three ways to set GST invoice numbers in a new Shopify store

| Option | First new invoice | Good for | Watch for |
| --- | --- | --- | --- |
| Continue the old series | 2288 (old last + 1) | One unbroken series for the year | You need the old store’s exact last number |
| New series, new prefix | NS/26-27/0001 | A clean break your CA can see | Two series in one year: note where each starts |
| Order number with a new Shopify prefix | N1001 | Least setup | Invoice numbers follow orders, so test orders take numbers |

Rule 46(b) allows one or multiple series, so all three can work. Pick one with your CA before the first real order, because changing a format later can renumber invoices already printed.

## Set it up in GST Pro on the new store

[GST Pro](https://apps.shopify.com/gst-invoice-pro) isn’t carried over with your theme or products. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. Install it on the new store, then follow its [invoice number doc](https://docs.gstproindia.com/docs/customize-invoice-numbers-37ed057c-5574-4a5a-952a-1099a7727795):

1. Go to **Settings → Invoice number & formatting**.
2. Under **Invoice number format**, choose **Custom invoice numbers**.
3. Under **Custom format settings**, click **Add** and choose the **Financial year**, here 2026-27.
4. To continue, enter a **Prefix** that matches the old store’s invoices. For a new series, enter a new one, such as `NS/26-27/`.
5. Turn on **Start with custom number every financial year**.
6. Enter the **First invoice number**: 2288 to continue Neha’s series, or 1 for a new one.
7. In the **Preview**, click **Select order** and check a real order’s number, then click **Save changes**.

GST Pro gives the First invoice number to the first order placed in that financial year and counts up from there. In a new store, that first order is the store’s very first order, test orders included. If you placed test orders before launch, either delete the ones Shopify lets you delete, or move the starting number so your first real sale gets the number you want. GST Pro’s [doc on starting from a specific order](https://docs.gstproindia.com/docs/start-invoice-numbers-from-a-specific-order-03b6252c-704a-4aa7-9a81-e39be30ed2ac) shows how, and our guide to [test orders and invoice numbers](/blog/shopify-test-orders-gst-invoice-numbers) covers the clean-up.

Add the 2027-28 format before April 1. A year without a format falls back to the Shopify order number.

If you import old orders into the new store, they can change that count, and they were invoiced already. Import first, then set the series. See [importing old orders](/blog/import-old-orders-shopify).

## Keep the old store’s invoices and records

The old store’s invoices don’t move to the new store, and you still need them. [Section 36](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section36_v1.00.html) asks you to keep accounts and records until 72 months from the due date of the annual return for that year, and longer if an appeal or investigation is open.

Before you close or stop paying for the old store:

1. **Note the last invoice number** and the last credit note number for this financial year.
2. **Export orders.** In **Orders**, click **Export**. Shopify’s [export help](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) says more than 50 orders, or orders by date, arrive as a CSV by email. Export transaction histories too.
3. **Download every invoice and credit note PDF.** In GST Pro, **Orders → Bulk download as ZIP** takes up to 2,000 orders per export, and its [download links expire after 3 days](https://docs.gstproindia.com/docs/bulk-download-documents-as-a-zip-6567f8e2-560d-4625-afcf-4370a1e47926). Split the year month by month.
4. **Download this year’s GST reports** for the months already filed and the switch month.
5. **Only then uninstall apps.** Shopify’s [uninstall help](https://help.shopify.com/en/manual/apps/uninstalling-apps) warns that some apps store data you can’t recover after uninstalling, and to export what you need first.

Store the files in two places. Our guide to [backing up Shopify invoices](/blog/back-up-shopify-invoices) has a full list.

**Returns on old orders.** A refund belongs to the original order, which lives in the old store. Agree with your CA how you’ll issue credit notes for old orders once the old store is closed, and keep the old store’s credit note numbering in your records.

## The switch month’s GSTR-1

One GSTIN files one GSTR-1, so the switch month holds invoices from both stores. Combine both stores’ reports, check no number appears twice, and check the old series ends where the new one picks up. Our guide to [two stores on one GSTIN](/blog/two-shopify-stores-one-gstin) shows how to combine reports.

## Questions to ask your CA

1. Should the new store continue the old series or start a new one this year?
2. Where should we record which series covers which dates?
3. How do we issue credit notes for returns on orders from the old store?
4. Which reports do you need from the old store before we close it?

**Related:** [How to Customize GST Invoice Numbers in GST Pro](/blog/gst-pro-invoice-numbers) · [Importing Old Orders to Shopify: What It Changes](/blog/import-old-orders-shopify) · [Switching GST Invoice Apps on Shopify Mid-Year](/blog/switch-gst-invoice-app-shopify) · [Test Orders and GST Invoice Numbers: Clean Up Before Launch](/blog/shopify-test-orders-gst-invoice-numbers)
