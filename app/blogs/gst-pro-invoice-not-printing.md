---
title: "GST Pro Invoice Won’t Print, Preview or Download? Fix It"
description: "GST invoice not printing in Shopify? Match the message you see to its cause and fix: order limit, expired plan, failed previews, blocked pop-ups or downloads."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Printing", "Troubleshooting", "GST Invoice"]
keywords: ["gst invoice not printing shopify", "gst invoice preview not loading", "invoice pdf not downloading shopify", "print gst invoice missing shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-invoice-not-printing.webp"
    alt: "Poster reading “Won’t print?” beside a checklist: limit banner – upgrade; blank preview – Show details; nothing opens – allow pop-ups; cut off – A4, default scale"
---

If your GST invoice is not printing in Shopify, the message on the screen almost always tells you the cause: a plan limit, an expired subscription, a preview that failed to load, or a browser that blocked the print window or download. Find your message in the table below and apply the fix next to it. This guide covers [GST Pro](https://apps.shopify.com/gst-invoice-pro), and every fix comes from its own [printing troubleshooting page](https://docs.gstproindia.com/docs/invoices-will-not-print-preview-or-download-9376a6ac-4d72-4724-bacd-7575ca2418d6).

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 22, 2026.**

## A Monday print run that stalls

*Rekha is a fictional composite, not a real client: we made her up to show a printing problem many Shopify stores run into.*

Rekha sells handloom sarees from Nagpur. Every Monday she prints the weekend’s invoices before the courier pickup at noon. This Monday she ticked the orders, opened **Print GST Invoice**, and the preview showed a red banner. When she tried again on a new laptop, clicking **Print** did nothing at all.

Those were two separate problems, which is common. Work through them one at a time.

## GST invoice not printing in Shopify: symptom, cause, fix

| What you see | Cause | Fix |
| --- | --- | --- |
| **You’ve reached your order limit** or **Print limit reached** | This month’s plan allowance is used up | Upgrade under **Plans and Pricing** |
| Several orders selected, only the first prints | Free plan, or a paid plan that expired | Startup plan or above, or renew |
| **Your subscription is expired** | The paid plan lapsed | **Plans and Pricing → Renew** |
| Blank preview, or **N preview(s) failed to load** | One or more orders couldn’t render | **Show details**, then print the rest |
| **Connection lost. Please refresh and try again.** | The page dropped its connection while loading | **Retry**, or print in smaller batches |
| Preview won’t load in the Shopify mobile app | The app’s built-in browser | Tap **Open in browser** |
| Clicking **Print** does nothing | Pop-ups blocked, or an extension | Allow pop-ups for admin.shopify.com |
| The PDF never downloads | Downloads or pop-ups blocked | Allow both for admin.shopify.com, then **Retry** |
| **Print GST Invoice** isn’t in the menu | Wrong menu, staff access, or a fresh install | Check **More actions**, permissions, reload |
| Printout cut off or laid out wrong | Print dialog settings | A4, Default margins, Default scale |
| An order is missing from GST Pro’s **Orders** page | A filter, or search | Clear filters, or print from the Shopify order |

The sections below cover the ones that need more than a click.

## Limit and plan messages

**You’ve reached your order limit** and **Print limit reached** mean your store has used the month’s order allowance. Printing, downloads, invoice links and automatic emails pause for orders past the limit. Orders inside the limit, and orders from earlier months, still print. Upgrading under **Plans and Pricing** releases the paused orders straight away. How the count works, and what to do with the paused orders, is in [our order limit guide](/blog/gst-pro-monthly-order-limit).

If you select ten orders and only one invoice appears, [bulk printing](https://docs.gstproindia.com/docs/bulk-print-gst-invoices-5ae786a3-3e4b-4cbd-a265-9f81d2c8deae) needs the Startup plan or above. On the Free plan, or after a paid plan expires, the print page shows only the first order of the selection.

**Your subscription is expired** means the paid plan ended. Go to **Plans and Pricing**, click **Renew**, pick a plan and approve the charge in Shopify. Your settings and templates are kept.

## When the preview is blank or shows an error

Read the banner first, because it names the problem.

1. **Connection Error:** click **Retry** on the banner.
2. **N preview(s) failed to load:** click **Show details** to see which orders failed and why. The previews that loaded can still be printed.
3. Still blank? Refresh the page and try again.
4. Edited the template’s code recently? Open the template and look for an error message. The docs list **Reset** as a last resort: it returns the template to its original design, discards every customization on it, and can’t be undone. Copy your code somewhere first.
5. One order keeps failing? Use **Contact Support** on the banner and quote the reason from **Show details**.

When several previews fail in a large bulk print, try a smaller selection to find the order causing it. If **Connection lost** keeps appearing on a big batch, print in smaller batches or use a [bulk ZIP export](https://docs.gstproindia.com/docs/bulk-download-documents-as-a-zip-6567f8e2-560d-4625-afcf-4370a1e47926), which gives you one PDF per order by email.

That’s what got Rekha moving: **Show details** pointed at one order, she printed the other previews, and dealt with the odd one after pickup.

## When the print window or PDF doesn’t open

**The print dialog doesn’t open.** GST Pro’s docs list three things to try:

- Allow pop-ups for **admin.shopify.com** in your browser.
- Try another browser. The docs say Chrome gives the most reliable print output.
- Turn off extensions that block scripts or ads, then reload.

In Chrome, [Google’s pop-up help page](https://support.google.com/chrome/answer/95472) gives two ways to allow a site. On the page where the pop-up was blocked, click the **Pop-up blocked** icon in the address bar and choose **Always allow pop-ups and redirects** from that site, then **Done**. Or go to **Settings → Privacy and security → Site settings → Pop-ups and redirects** and add the site to the allowed list.

That was Rekha’s second problem: her new laptop had never allowed pop-ups from the Shopify admin.

**The PDF download doesn’t start.** Allow downloads and pop-ups for **admin.shopify.com**. On a phone, GST Pro opens the PDF in a new tab; if nothing happens, tap **Open PDF**. If the download fails, click **Retry**.

**On the Shopify mobile app**, previews sometimes don’t load because of the app’s built-in browser. Tap **Open in browser** on the banner, or copy the link into your phone’s browser. Our guide to [printing from your phone](/blog/print-shopify-invoice-from-phone) walks through the rest.

## When “Print GST Invoice” is missing

1. Look in the right place. On a single order it’s under **More actions**. In the order list, tick orders and open the **⋯** (More actions) button.
2. Check the staff account. A staff member needs access to GST Pro, which the store owner grants under **Settings → Users and permissions**.
3. Reload the Shopify admin. New actions can take a moment to appear after you install or update the app.

If a single order is missing from GST Pro’s own **Orders** page, clear the filters and search again. Failing that, open the order in Shopify under **Orders** and use **More actions → Print GST Invoice**.

## When it prints, but looks wrong

For a cut-off or odd layout, open **More settings** in the print dialog and set:

- **Paper size:** A4
- **Margins:** Default or Minimum
- **Scale:** Default or Fit to page
- **Background graphics:** on, if colours or shading are missing

If it spills onto a second page, see [fitting a GST invoice on one page](/blog/gst-invoice-two-pages-one-page). If it’s faint or tiny, see [faint, blurry or tiny invoices](/blog/invoice-print-faint-blurry-tiny). If your edits aren’t showing, see [the old template problem](/blog/gst-invoice-still-old-template). Label and thermal printers have their [own settings page](https://docs.gstproindia.com/docs/print-on-a-label-or-thermal-printer-1c8be79d-f161-48dd-9080-2b5fea25a05b).

## A pre-print check for busy mornings

Rekha now runs through this before her Monday batch:

- [ ] No order limit banner on GST Pro’s **Home**
- [ ] Pop-ups and downloads allowed for admin.shopify.com in this browser
- [ ] Ad and script blockers off for the Shopify admin
- [ ] Batch of 250 orders or fewer, the [bulk print](/blog/bulk-print-gst-invoices-shopify) maximum
- [ ] All previews loaded, or **Show details** checked before printing
- [ ] Print dialog on A4, Default margins, Default scale

Still stuck? Use the **Live Chat** card on GST Pro’s **Home** page, with the order number, what you clicked, the exact message and a screenshot.

## FAQ

### Will the failed orders print later?

Yes. The orders that failed to load are still there. Once you’ve fixed the cause from **Show details**, print them on their own.

### Does the order limit block invoices from last month?

No. Orders from earlier months, and orders inside this month’s limit, still print and download.

**Related:** [GST Pro Invoices Stopped? Check Your Monthly Order Limit](/blog/gst-pro-monthly-order-limit) · [How to Bulk Print GST Invoices on Shopify](/blog/bulk-print-gst-invoices-shopify) · [Bulk Download GST Invoices as a ZIP From Shopify](/blog/bulk-download-gst-invoices-zip) · [Print or Share a Shopify Invoice From Your Phone](/blog/print-shopify-invoice-from-phone)
