---
title: "Skipped GST Invoice Numbers: Are Gaps a Problem?"
description: "Missing invoice number in GST records? See why Shopify order numbers skip, what Rule 46 and GSTR-1 Table 13 ask for, and how to record each gap properly."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Invoice Numbers", "GSTR-1", "Shopify India", "GST Pro"]
keywords: ["missing invoice number gst", "skipped invoice number gst", "gstr-1 table 13 documents issued", "gst invoice serial number gap"]
readingTime: "7 min read"
cover:
    url: "/blog/skipped-gst-invoice-numbers.webp"
    alt: "Poster reading “Skipped invoice no.?” beside a checklist: INV/0041 – issued; INV/0042 – cancelled; INV/0043 – gap: note why; INV/0044 – issued"
---

A missing invoice number in GST records usually isn’t a problem if you can explain it. GST rules ask for a consecutive serial number, so a gap raises a fair question: was an invoice issued and left out? If you can show that no invoice went out under that number, or that it was cancelled, you have an answer.

On Shopify most gaps are harmless. An order was deleted, or an order was cancelled and someone filtered it out of the list.

**Rules checked against [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) and the [GST portal’s GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm), and steps against [Shopify’s help pages](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders) and the [GST Pro documentation](https://docs.gstproindia.com/), on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Saanjh Cotton Co. in Bengaluru issued invoices INV/26-27/0801 to 0860 in November. When Ananya Rao’s CA filled in Table 13, the sheet had 57 rows, not 60. Numbers 0812, 0833 and 0834 were missing. The CA asked a simple question: “Were these ever given to anyone?” Ananya didn’t know. She sells kurtas and bed linen through her website and a weekend pop-up counter, and three people can touch an order.

## What the rule says about gaps

Rule 46(b) asks for “a consecutive serial number not exceeding sixteen characters, in one or multiple series”, unique for a financial year. Three things follow:

- **Consecutive** means the numbers should run in order.
- **Multiple series** are allowed, so a website and a shop counter can each have their own.
- **Unique** means a number can’t be used twice in the same year.

The rule doesn’t say what to do when a number is missed. That’s why your own record matters.

## How GSTR-1 shows your numbers

Table 13 of GSTR-1 lists the documents you issued in the period: the first and last number, the total, how many were cancelled, and the net issued. The [GST Council’s GSTR-1 flyer](https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/51_GST_Flyer_Chapter33.pdf) says the number of invoices in Tables 4, 5 and 6 should match it.

You can’t skip it. A [GSTN advisory](https://tutorial.gst.gov.in/downloads/news/updated_advisory_hsn_table12_25042025.pdf) made Table 13 mandatory from the May 2025 return period.

Suppose a series runs from 0801 to 0860 and one invoice was cancelled:

| From | To | Total | Cancelled | Net issued |
| --- | --- | --- | --- | --- |
| INV/26-27/0801 | INV/26-27/0860 | 60 | 1 | 59 |

If two more numbers were never used, 60 is no longer the true count of documents. You can add more than one row for invoices, so one option is to split the range around the gap. Ask your CA how they want unused numbers shown, and do the same every month.

## Why Shopify order numbers skip

By default, a Shopify order number starts at 1001 and [goes up by 1 for each new order](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings). You can change the prefix and suffix, but not the starting number. If your invoice number follows the order number, anything that removes an order leaves a hole.

| Cause | Is the order still in Shopify? | What to do |
| --- | --- | --- |
| **Deleted order** | No. It’s gone from the admin and from reports | Record it as never issued, if that’s true |
| **Deleted test order** | No | Same. Note it as a test |
| **Cancelled order** | Yes | It keeps its number. Look for it with your filters off |
| **Order filtered out of a file** | Yes | Run the report or export again |

Shopify lets you delete only [some orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders): test orders, orders paid by a manual method, drafts marked as paid and orders imported through the API. Cash on delivery is a manual method, so a team can delete a COD order without thinking about the invoice number on it. The order must be cancelled or archived first.

Check your other channels too. If the website and the pop-up counter both create orders in one Shopify store, a file for the website alone will look full of holes. The missing numbers are at the counter.

## Does a cancelled order leave a gap?

No. Cancelling isn’t deleting. The order keeps its number, and in [GST Pro](https://apps.shopify.com/gst-invoice-pro), the GST invoice app we build, the invoice keeps its number too. A [credit note](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443) reverses a refunded or voided order, and both stay in your records.

That means “cancelled” in Table 13 isn’t always “cancelled” in Shopify. An invoice that was issued and later reversed by a credit note may still count as issued. Ask your CA how to count it.

## Do custom invoice numbers close the gaps?

Don’t count on it. With a custom series, GST Pro’s [numbering page](https://docs.gstproindia.com/docs/customize-invoice-numbers-37ed057c-5574-4a5a-952a-1099a7727795) says the count follows Shopify’s order sequence. The [worked example](https://docs.gstproindia.com/docs/start-invoice-numbers-from-a-specific-order-03b6252c-704a-4aa7-9a81-e39be30ed2ac) is based on the distance between order numbers: #1058 is seven after #1051, so its invoice number is seven higher. On that arithmetic, a deleted order number leaves a missing invoice number.

**Don’t try to close a gap by changing the starting number.** That changes the number on every order in the financial year, including invoices your customers already hold.

## How to find a missing invoice number in your GST list

1. Get a list for the month with the invoice number, order name, date and payment status. In GST Pro, a [custom report](/blog/gst-pro-custom-reports) can hold these columns.
2. Sort it by invoice number and remove duplicate rows, since an order with three items may take three rows.
3. In a new column, pull out the running number. For `INV/26-27/0812` in A2, use `=VALUE(MID(A2,11,10))`. The 11 is where the digits start, so change it to suit your prefix. If you have a suffix, remove that first.
4. In the next column, use `=IF(B3-B2>1,"Gap","")` and copy it down.
5. For each gap, search Shopify for the matching order number, with every filter off.
6. If it isn’t there, ask who deleted it. Then check your email and print folder for an invoice under that number.

If an invoice did go out, it isn’t a gap. It’s a sale missing from your records, and your CA needs it before filing.

## Keep a gap log

One small sheet is enough:

| Invoice no. | Order | Date | Reason | Was an invoice given out? | Noted by |
| --- | --- | --- | --- | --- | --- |
| INV/26-27/0812 | #1812 | Nov 9 | Test order, deleted | No | Store team |

Fill it in on the day.

## Stop new gaps

- **Cancel and archive. Don’t delete.** Shopify archives finished orders by default, which clears them from the open orders list and keeps the number.
- **Keep test orders** too, instead of deleting them.
- **Agree who may delete orders.** One person is enough.
- **Give each app its own series.** If a billing counter or marketplace uses a different tool, use a different prefix. See [switching GST invoice apps mid-year](/blog/switch-gst-invoice-app-shopify).
- **Check monthly,** before Table 13 is due, not at year end. GST Pro’s [GSTR-1 filing](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-1643baef-046b-4486-84d4-1839a7b5cebc) doesn’t fill in Table 13, so you or your CA add it on the portal.

## How Ananya handles it now

Number 0812 was a test order that a staff member had deleted. Numbers 0833 and 0834 weren’t gaps at all: they were pop-up sales, left out because the list was filtered to the online store. No customer had an invoice numbered 0812, so it went into the log as never issued, and her CA decided how to show it in Table 13.

Now nobody deletes an order without asking Ananya. In the first week of the month, her team sorts the list, runs the gap formula and sends the log along with the report.

If the gaps come from testing, see [test orders and GST invoice numbers](/blog/shopify-test-orders-gst-invoice-numbers).

Two numbers for one order? See [courier invoice or your GST invoice](/blog/shiprocket-invoice-vs-gst-invoice).

## FAQ

### Is it illegal to skip an invoice number under GST?

Rule 46(b) asks for consecutive numbers but doesn’t say what happens with a skipped one. Record the reason, show that no invoice was issued, and ask your CA to report it the same way each time.

### How do I show a cancelled invoice in GSTR-1?

Table 13 has a column for cancelled documents beside the total. The net issued figure is the total minus the cancelled ones.

### Can I reuse a skipped GST invoice number?

Avoid it. If the number was given to anyone, reusing it breaks the rule that numbers are unique for the year.

### Why did my Shopify order number jump?

Usually an order was deleted, or you’re looking at one channel or a filtered list. Clear the filters, then check for deleted test and COD orders.

**Related:** [How to Customize GST Invoice Numbers in GST Pro](/blog/gst-pro-invoice-numbers) · [Switching GST Invoice Apps on Shopify Mid-Year](/blog/switch-gst-invoice-app-shopify) · [Push GSTR-1 to the GST Portal from Shopify with GST Pro](/blog/gst-pro-push-gstr1-gst-portal) · [Invoice Still Shows the Shopify Order Number? Fix It](/blog/custom-invoice-number-not-showing)
