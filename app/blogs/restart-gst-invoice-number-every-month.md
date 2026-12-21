---
title: "Can GST Invoice Numbers Restart Every Month?"
description: "Can a GST invoice number restart every month? Rule 46 allows several series if each number is unique for the year. See the format, trade-offs and GST Pro limits."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "GST Invoice", "Invoice Numbers", "GST Pro"]
keywords: ["gst invoice number restart every month", "monthly invoice number series gst", "gst invoice number format with month", "rule 46 invoice number"]
readingTime: "7 min read"
cover:
    url: "/blog/restart-gst-invoice-number-every-month.webp"
    alt: "Poster reading “Invoice 001 every month?” beside a checklist: April – 04-001; May – 05-001; same number – never twice; max length – 16 characters"
---

Yes, a GST invoice number can restart every month, as long as something in the number changes with the month, such as `SC/NOV26/0001`. The rule allows more than one series, but no number may repeat within a financial year. So a bare 001 in both April and May isn’t allowed.

You don’t have to restart, though. One series from April to March also meets the wording of the rule, and it’s less work.

**Steps checked against [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html), the [GST portal’s GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao of Saanjh Cotton Co., Bengaluru, hired a new bookkeeper in October. At his last job every month began at 001, and he liked seeing at a glance how many invoices a month had. He asked for the same here, starting in November.

Her series was already at SC/26-27/2450. She needed to know whether the change was allowed, and whether her invoice app could do it.

## Can a GST invoice number restart every month under Rule 46?

Rule 46(b) asks for a consecutive serial number that is:

- **16 characters or fewer**
- made of **letters, numbers, hyphens and slashes**
- “in one or multiple series”
- **unique for a financial year**

The rule doesn’t mention months at all. A new month prefix is one way to run multiple series. The numbers inside each series still have to be consecutive.

| Numbering | Unique for the year? |
| --- | --- |
| `001` in April, `001` again in May | No, the number repeats |
| `SC/0001` in April, `SC/0001` in May | No, the prefix didn’t change |
| `SC/APR26/0001`, then `SC/MAY26/0001` | Yes, each number is different |
| `SC/26-27/0001` running to March | Yes, one series for the year |

This is what the rule says, not a ruling on your setup. Show your CA two sample numbers before you start.

## A monthly format that fits 16 characters

Count everything, slashes included.

| Format | Characters | Fits? |
| --- | --- | --- |
| `SC/NOV26/0001` | 13 | Yes |
| `SC/1126/0001` | 12 | Yes |
| `SC/26-27/11/0001` | 16 | Yes, with nothing to spare |
| `SAANJH/NOV26/0001` | 17 | No |

- **Leave room for growth.** Four digits cover 9,999 invoices a month.
- **Use capital letters.** The e-invoice portal accepts [only capitals, digits, / and -](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1), and the number can’t start with 0, / or -.
- **Include the year.** It isn’t needed to stay unique within one financial year, but it stops this November looking like last November.

## What changes in GSTR-1

Table 13, **Documents Issued**, records your numbers for the period: how many were issued, how many were cancelled and the net figure. It’s mandatory once you’ve entered sales in the other tables.

- **Filing monthly:** each return covers one month’s series, so you still have one range for website invoices.
- **Filing quarterly:** you have three series in one return. The manual lets you add more rows for each type of document.
- **An extra series**, such as a shop counter, needs its own row each month too.

## Is a monthly restart worth it?

| For | Against |
| --- | --- |
| You can see the month from the number | Twelve series to set up and check each year |
| The last number tells you how many invoices went out | Buyers can see how many you issue each month |
| Easy to file paper copies by month | One forgotten prefix can repeat numbers |
| | An order near midnight on the last day can land in the wrong series |

Most of the benefits come from the invoice date, which is already on every invoice. If you want a monthly count, a report for the month gives you that without changing any numbers.

## Can GST Pro restart the number every month?

No. We’re a Shopify agency running stores for Indian brands, and [GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build and use across them. Its [invoice number settings](https://docs.gstproindia.com/docs/customize-invoice-numbers-37ed057c-5574-4a5a-952a-1099a7727795) work by financial year:

- Each format belongs to one year, April to March.
- The fields are **Prefix**, **Suffix**, **Minimum invoice digits**, **Start with custom number every financial year** and **First invoice number**.
- The documentation lists no month field for invoice numbers, and no monthly reset.

**Don’t change the prefix by hand on the 1st.** A format applies to the whole year, so November’s new prefix would also show on April’s invoices when you reprint them. Your customers and your filed returns would still have the old numbers.

**Don’t change the First invoice number each month either.** That [renumbers every order in the year](https://docs.gstproindia.com/docs/start-invoice-numbers-from-a-specific-order-03b6252c-704a-4aa7-9a81-e39be30ed2ac), including ones already printed.

## What to do instead

### Option 1: keep one series, and sort by month elsewhere

This suits most stores.

1. Go to **Settings → Invoice number & formatting** and choose **Custom invoice numbers**.
2. Use one format for the year, such as `SC/26-27/` with four digits.
3. Under **PDF file name**, add the date with `{{date}}`, for example `{{invoice_number}}-{{date}}-{{doc_type}}`. The [file name guide](https://docs.gstproindia.com/docs/set-pdf-file-names-f5448d6b-4eb4-44f5-b094-0ae314f58a54) shows the date as 12-11-2026.
4. For a monthly count, [generate a report](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0) for that month.

Setting up for the first time? Follow [customizing GST invoice numbers](/blog/gst-pro-invoice-numbers).

### Option 2: show the month without restarting

GST Pro can use Shopify’s order name as the invoice number, with **Same as order numbers**. Shopify lets you set a prefix under **Settings > General > Order ID format**. You could change that prefix on the 1st of each month, so #2450 is followed by `SC/1126/2451`.

The month shows, but the count carries on, because [Shopify doesn’t let you reset the order number](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings). There are three cautions:

- Customers see the prefix in their order number too.
- Someone has to change it on time, twelve times a year.
- Shopify’s page doesn’t say what a new prefix does to earlier orders. Change it once, then check an old order before relying on it.

If you use custom numbers now, switching method changes the numbers on this year’s earlier invoices. Leave it until April 1.

### Option 3: number invoices in your accounting software

If your CA insists on a monthly restart, check whether your accounting software supports one, and make it the only place invoices come from. Don’t send GST Pro’s invoice for the same orders. Two invoices for one sale is a bigger problem than a plain series.

## If you change over mid-year

A new series can start on any date, since the rule allows several. Plan it like this:

1. Ask your CA to agree the format and the first date in writing.
2. Finish the old series on the last day of a month.
3. Write down its last number.
4. Start the new prefix with the next invoice.
5. List both ranges in Table 13 if they fall in the same return.
6. Never reissue an old invoice under a new number.

Credit notes need consecutive, unique numbers too. See [credit note number series](/blog/credit-note-number-series-gst) before you copy the monthly idea there.

## How Ananya handles it now

She asked the bookkeeper what he needed the monthly numbers for. It was the count, so she showed him November’s report, and that settled it.

She kept SC/26-27/ until March 31 and added the date to her PDF names, which keeps each month’s files easy to find. Her CA confirmed that the single series was fine for their returns. In March she’ll add the 2027-28 format, following her [year-end checklist](/blog/march-31-april-1-orders-gst-year).

## FAQ

### Is it compulsory to restart invoice numbers every month or year?

Rule 46(b) asks for consecutive numbers that are unique for the financial year. It doesn’t ask for a restart in either case.

### Can I use 001 every month without a prefix?

No. The same number would appear up to twelve times in one financial year, and the rule needs each number to be unique.

### Can I have two invoice series in the same month?

Yes. The rule allows multiple series, such as one for your website and one for a shop. Give each its own prefix.

### Can GST Pro reset the invoice number each month?

No. Its number formats are set for a financial year, and its documentation has no monthly option.

### Can I start a monthly series in the middle of the year?

The rule doesn’t bar it, provided no number repeats. Agree the date with your CA and don’t renumber invoices you’ve already sent.

**Related:** [How to Customize GST Invoice Numbers in GST Pro](/blog/gst-pro-invoice-numbers) · [Invoice Still Shows the Shopify Order Number? Fix It](/blog/custom-invoice-number-not-showing) · [Skipped GST Invoice Numbers: Are Gaps a Problem?](/blog/skipped-gst-invoice-numbers)
