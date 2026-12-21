---
title: "Invoice Still Shows the Shopify Order Number? Fix It"
description: "Custom invoice number not showing in GST Pro? Check the financial year, the custom number switch and the preview, then fix your GST series in a few minutes."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoice Numbers", "Troubleshooting", "Shopify India"]
keywords: ["custom invoice number not showing", "gst invoice shows shopify order number", "gst pro invoice number format", "gst invoice number new financial year"]
readingTime: "7 min read"
cover:
    url: "/blog/custom-invoice-number-not-showing.webp"
    alt: "Poster reading “Wrong invoice no.?” beside a checklist: method – custom; year – 2026-27; start number – on; preview – pick an order"
---

If your custom invoice number is not showing, the order’s financial year probably has no number format in GST Pro. A format covers one year only, and orders in any other year show the Shopify number. Add a format for that year, save it, and the custom number appears.

If the year is right but the number isn’t what you wanted, the usual cause is a switch called **Start with custom number every financial year**.

We’re a Shopify agency running stores for Indian brands, and [GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build and use across them.

**Steps checked against GST Pro’s pages on [customizing invoice numbers](https://docs.gstproindia.com/docs/customize-invoice-numbers-37ed057c-5574-4a5a-952a-1099a7727795) and [starting from a specific order](https://docs.gstproindia.com/docs/start-invoice-numbers-from-a-specific-order-03b6252c-704a-4aa7-9a81-e39be30ed2ac) on December 21, 2026.** For a first setup, use our guide to [customizing GST invoice numbers](/blog/gst-pro-invoice-numbers).

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao of Saanjh Cotton Co., Bengaluru, wanted invoices to read SCC/26-27/0001 instead of #2417. She added a prefix, saw a neat number in the preview and moved on. The next morning, the packing team printed a kurta order and the invoice still said #2419. Editing the prefix changed nothing. Her format had been saved for 2025-26, and it was already June 2026.

## Custom invoice number not showing: find your symptom

| What the invoice shows | Likely cause | Fix |
| --- | --- | --- |
| `#2419`, no prefix at all | No format for that order’s financial year, or **Same as order numbers** is selected | Checks 1 and 2 |
| `SCC/26-27/2419` | **Start with custom number** is off | Check 3 |
| `SCC/26-27/0347`, but you wanted 0001 | The count began with the first order in April | Check 4 |
| Right in the preview, wrong on paper | Changes weren’t saved, or it’s an old PDF | Check 5 |
| Rejected by the e-invoice portal | More than 16 characters, or a symbol such as `#` | Check 6 |

## Check 1: custom numbers are switched on

1. In GST Pro, go to **Settings → Invoice number & formatting**.
2. Under **Invoice number format**, select **Custom invoice numbers**.
3. Click **Save**.

If **Same as order numbers** is selected, every invoice uses the Shopify order name, such as #1450.

## Check 2: the order’s financial year has a format

Look at the list under **Custom format settings**. You need a row for the year in which the order was **placed**, running from April to March.

- An order placed on March 31, 2026 belongs to 2025-26, even if you pack it in April.
- An order placed on April 1, 2026 belongs to 2026-27.

If the year is missing, click **Add**, choose the **Financial year**, fill in the rest and click **Save changes**. If you chose the wrong year, as Ananya did, add the right one.

Don’t delete a format for a year you’ve already issued invoices in. GST Pro’s page says those invoices then fall back to the Shopify order number.

## Check 3: “Start with custom number” is on

This switch decides which number sits between your prefix and suffix. For order #1450 with a four-digit minimum:

| Switch | Result |
| --- | --- |
| **Off** | `INV/26-27/1450` – the Shopify number with your prefix |
| **On** | `INV/26-27/0001` for the first order of the year, then 0002, 0003 and so on |

To change it, click the edit icon on the year’s row, turn on **Start with custom number every financial year**, enter the **First invoice number** and click **Save changes**.

If invoices are already out this year, read the warning further down first.

## Check 4: the count starts from April, not from today

GST Pro gives your **First invoice number** to the first order of the financial year, then counts up. So if you turn it on in December, today’s order won’t be number 1. It might be 347.

To make a later order number 1, use the preview:

1. Edit the format, and in the **Preview** at the top of the dialog click **Select order**.
2. Pick the order you want to start from.
3. Lower the **First invoice number** until **Invoice no** shows 1. Negative numbers are allowed.
4. Check one or two later orders, then click **Save changes**.

If the preview shows 347 when the first number is 1, you need to go down by 346, to −345. Orders before your chosen one get zero or negative numbers, which is expected. Don’t issue GST Pro invoices for those if they were invoiced elsewhere.

## Check 5: the preview is a real order, and it’s saved

Until you pick an order, the preview uses a sample number, 11204. Click **Select order** and choose the order that printed wrongly. If **Invoice no** shows the plain Shopify number, that year has no format.

The picker changes only the preview, so you still need to click **Save changes** in the dialog, or **Save** on the main settings page.

Then open a fresh copy. A PDF you downloaded or emailed earlier is a file from that day, so it won’t update. Print the order again from GST Pro.

Look at the right line, too. A template can show both an invoice number and an order number, and you can [show, hide or rename each one](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa) under **Invoice Details**.

## Check 6: it’s 16 characters or fewer

[Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) allows up to 16 characters: letters, digits, hyphens and slashes. Count the whole number, prefix and suffix included.

- `SCC/26-27/0001` is 14. It fits.
- `SAANJH/2026-27/0001` is 19. It’s too long.

For e-invoices, GST Pro’s [setup page](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1) adds that the letters must be capitals and the number can’t start with 0, / or -. A plain `#1001` fails because of the `#`.

## Before you change a series that’s in use

Changing the starting number changes the invoice number of **every order in that financial year**, including ones already printed.

An e-invoice makes it stricter. The number you registered is on the government portal, and editing a setting in the app doesn’t change it there. So:

- **No invoices out yet this year:** fix the format freely.
- **Invoices already sent or e-invoices generated:** ask your CA before changing anything. You may prefer to set the new format for next April.

## Can the numbers restart every month?

No. A GST Pro format belongs to a financial year, and there’s no monthly setting. The series runs from April to March.

GST doesn’t ask for a monthly restart either. Rule 46 wants numbers that are consecutive and unique for the financial year. Don’t edit the prefix each month either: it applies to the whole year, so old invoices would change too.

## Set next year’s format now

Orders from April 1 use the new year’s format, and without one they show the Shopify number. Add it in March:

1. Under **Custom format settings**, click **Add**.
2. Choose the next financial year.
3. Update the year in the prefix, such as `SCC/27-28/`.
4. Turn on **Start with custom number every financial year** and enter 1.
5. Click **Save changes**, then check the first order on April 1.

## How Ananya handles it now

Ananya added a format for 2026-27 and left 2025-26 alone. Before saving, she used **Select order** on the kurta order that had printed wrongly. No other invoices had gone out that week, and her CA agreed to start the new series from the first order in April.

She has two habits now. She tests every change on a real order, never on the sample number. And a reminder on March 15 tells her to add the next year’s format, so April’s first order doesn’t print with a bare Shopify number.

Planning a monthly series? See [restarting GST invoice numbers every month](/blog/restart-gst-invoice-number-every-month).

## FAQ

### Why does my GST invoice show the Shopify order number?

Either **Same as order numbers** is selected, or there’s no custom format for the financial year in which the order was placed. Add one under **Settings → Invoice number & formatting**.

### Why doesn’t my series start at 1?

GST Pro counts from the first order in April. Use the order picker in the preview and lower the **First invoice number** until your chosen order shows 1.

### Will changing the format update invoices I’ve already sent?

The copy your customer has won’t change, but the number GST Pro shows for that order will. That mismatch is why you should set the format once and leave it.

### Can I use a different series for each month?

No. There’s one format per financial year. GST rules need the number to be unique for the year, so a monthly restart isn’t required.

**Related:** [How to Customize GST Invoice Numbers in GST Pro](/blog/gst-pro-invoice-numbers) · [Switching GST Invoice Apps on Shopify Mid-Year](/blog/switch-gst-invoice-app-shopify) · [Skipped GST Invoice Numbers: Are Gaps a Problem?](/blog/skipped-gst-invoice-numbers) · [GST Pro E-Invoice Errors: HSN Rejected and More](/blog/gst-pro-e-invoice-errors)
