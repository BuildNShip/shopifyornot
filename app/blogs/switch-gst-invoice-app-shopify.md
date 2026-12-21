---
title: "Switching GST Invoice Apps on Shopify Mid-Year"
description: "How to move to a new GST invoice app on Shopify without breaking your invoice series: continue numbering, handle old invoices, refunds, and GSTR-1."
date: "2026-12-07"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["Invoice Numbers", "GST", "GST Pro", "Migration"]
keywords: ["GST Pro invoice migration", "switch Shopify invoice app", "Shopify GST invoice number continue"]
readingTime: "6 min read"
cover:
    url: "/blog/switch-gst-invoice-app-shopify.webp"
    alt: "Poster-style cover: an unbroken invoice number series when switching GST apps"
---

Switching GST invoice apps in the middle of a financial year worries merchants for one reason: invoice numbers. The old app issued invoices up to some number; the new one must carry on without gaps, repeats, or a second series nobody can explain.

We build GST Pro, so we see stores switching to it at every point in the year. This guide covers how to continue your series cleanly, and what happens to the invoices your old app already issued.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Checked December 10, 2026.** Part of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A store moves to GST Pro in October after six months on another invoice app. The old app has issued invoices up to a number in the 500s, with its own prefix. The worry is a second series appearing halfway through the year, or a gap the CA has to explain.

What we do in a case like this: note the last invoice number and the order it belonged to, copy the old prefix exactly, and work out the starting number with the formula below so the first GST Pro invoice is the next number in line. We keep the old app installed until refunds on its invoices are done, and give the CA both reports for the switching month.

## The rule you are protecting

[Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) needs invoice numbers that are consecutive and unique for the financial year, up to 16 characters.

You have two acceptable options when switching:

| Option | How it works | Good for |
| --- | --- | --- |
| **Continue the same series** | The new app picks up at the next number | A clean, single series |
| **Start a new series** | A new prefix, starting at 1 | When the old format cannot be matched |

Both are acceptable. What is not acceptable is a gap or a repeated number within one series.

## Before you switch

1. **Note the last invoice number** the old app issued, and the order it belonged to.
2. **Download all invoices** issued so far this year from the old app. Keep them; customers and auditors may ask.
3. **Export the old app’s GST reports** for every month already covered.
4. **Do not uninstall yet.** Keep the old app until refunds on its invoices are handled.

## Continue the series in GST Pro

1. In GST Pro, go to **Settings → Invoice number & formatting** and choose **Custom invoice numbers**.

   ![The Invoice number format setting in GST Pro with Custom Invoice Numbers selected and a table of financial years.](/blog/gst-pro/customize-invoice-number-1.webp)

2. Select the current financial year.
3. Set the **prefix** and **suffix** to match the old app’s format exactly.
4. Set the **first invoice number** so the first new order gets the next number in the series.

   ![The financial year dialog in GST Pro with prefix, suffix, and first invoice number fields.](/blog/gst-pro/how-to-customize-the-starting-invoice-number-for-a-specific-order-0.webp)

GST Pro always counts forward from the first order in April: the number you enter goes to that order, and each order after it gets the next number. So:

> **Starting number = next invoice number − (order position − 1)**

**Example.** The old app’s last invoice was 540. The first order GST Pro will invoice is the 600th of the year. You want it to be 541.

- Starting number = 541 − (600 − 1) = **−58**

Enter **−58**. Negative numbers are allowed for this.

Check by opening the invoice for that order. Then check the order after it gets the following number.

Because the count starts in April, orders from before the switch also get GST Pro numbers, here −58 to 540. Those numbers clash with the invoices your old app already issued. Do not print, download or send GST Pro invoices for orders the old app has already invoiced.

More on the settings: [customizing GST invoice numbers](/blog/gst-pro-invoice-numbers).

## Starting a new series instead

If the old format cannot be matched, start a new series with a different prefix, such as `GP/26-27/1`. Your GSTR-1 lists the documents issued each period in Table 13, and two series in one period is normal there; report each series with its range.

## Old invoices and refunds

- **Old invoices stay valid.** You do not reissue them in the new app.
- **Refunds on old orders.** The credit note must refer to the original invoice. GST Pro prepares a credit note for every order refunded, partially refunded or voided in Shopify, including orders your old app invoiced. If the old app also issues one, you have two credit notes for the same refund. Issue and send it from one app only, and tell your CA so the refund is reported once. See [credit notes in GST Pro](/blog/gst-pro-credit-notes-refunds).
- **Credit note deadline.** November 30 after the financial year ends, or the annual return date if earlier, under [section 34](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html).

## Reports for the switching month

In the month you switch, part of your invoices are in each app. For that month:

1. Export the old app’s report up to the switch date.
2. Generate [GST Pro’s GSTR-1 report](/blog/gst-pro-gstr1-reports) from the switch date.
3. Give both to your CA, and check the invoice ranges join up.

Do not use GST Pro’s [Automatic Filing](/blog/gst-pro-push-gstr1-gst-portal) for the switching month. It builds the GSTR-1 for the whole month from all your Shopify orders, including those the old app invoiced, so its numbers would not match the invoices customers actually received.

From the next month, GST Pro covers everything. Watch for refunds on old-app orders in later months, which GST Pro reports as credit notes in the month of the refund.

Found a gap in the numbers after switching? See [whether skipped GST invoice numbers are a problem](/blog/skipped-gst-invoice-numbers).

After you uninstall the old app, [check your theme for leftover code](/blog/uninstall-shopify-app-leftover-code).

## FAQ

### Can I change GST invoice apps in the middle of the year?

Yes, as long as your invoice series stays consecutive and unique, either by continuing it or by starting a new series.

### How do I continue invoice numbers from my old app?

Set the same prefix and suffix in GST Pro, and a starting number of: next number − (order position − 1).

### Do I need to reissue old invoices?

No. Invoices issued by the old app stay valid.

### Can I have two invoice series in one year?

Yes. Report each series and its range in GSTR-1 Table 13.

**Back to:** [Customize GST invoice numbers](/blog/gst-pro-invoice-numbers).
