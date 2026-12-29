---
title: "Show Paid, Partly Paid or COD on a GST Invoice"
description: "Show payment status on invoice PDFs from GST Pro: a PAID watermark, the payment method, and a balance line for COD and part-paid orders, with code you can paste."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoice Template", "COD", "Shopify India"]
keywords: ["payment status on invoice", "paid stamp on gst invoice", "cod amount on invoice", "partly paid invoice shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/payment-status-on-gst-invoice.webp"
    alt: "Poster reading “Paid or COD?” beside a checklist: prepaid – paid; part paid – show the rest; COD – to collect; after payment – send again"
---

You can show the payment status on invoice PDFs in GST Pro with three settings: a **PAID** watermark for fully paid orders, the **payment gateway** line, and the **total outstanding** line for what’s still owed. For a clear “Collect ₹950” box on COD parcels, add a few lines of code or ask GST Pro AI. GST law doesn’t require any of it, but it stops arguments at the door.

We’re a Shopify agency running stores for Indian brands, and [GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build and use across them.

**Steps checked against GST Pro’s [template guide](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa) and [Liquid reference](https://docs.gstproindia.com/docs/liquid-template-reference-f4546b07-4390-46e1-aa3e-1ea0402009fb) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao of Saanjh Cotton Co., Bengaluru, puts a printed GST invoice in every parcel. A customer had paid ₹100 online and owed ₹950 on a ₹1,050 kurta. The invoice said ₹1,050 and nothing else. The customer refused to pay until he was sure the ₹100 had been counted. The same week, a prepaid customer called to ask why her invoice “was asking for money”.

## Does a GST invoice have to show payment status?

No. [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists what a tax invoice must contain, and whether it has been paid isn’t on the list. You can add it, as long as everything the rule does ask for stays.

One thing to protect: the invoice must still show the full value and the GST on it. A ₹100 advance doesn’t turn a ₹1,050 sale into a ₹950 one. Show the balance as an extra line, never in place of the total.

## Three settings that need no code

Open the editor first: go to **Templates**, open the **Invoice** tab and click **Customize** on the active template.

| You want to show | Where to find it |
| --- | --- |
| A PAID mark on fully paid orders | **Overview → Status Watermark** |
| How the customer paid | **Overview → Invoice Details**, then show **payment gateway** |
| What’s still owed | **Order Totals → Totals Order**, then show **total outstanding** |

These names are from the default **Bold** template. Others have similar settings, and you can type a word such as “watermark” into **Search settings**.

Then:

1. Turn on the lines you want.
2. Use the order picker above the preview to check a prepaid order, a COD order and a part-paid one.
3. Click **Save**.

For many stores this is enough. The payment gateway line tells your packer whether it’s COD, and the outstanding line tells the customer what’s due. You can [rename that line](https://docs.gstproindia.com/docs/translate-invoice-labels-01d12710-f42b-4005-94d3-c47c04a89699) in the same **Totals Order** list. “Balance to pay” is clearer to a customer than “Total outstanding”.

## Add a “collect this amount” box

A line in the totals table is easy to miss on a parcel. To print a box when money is due, add this block to the template.

1. In the editor, turn on **Code Editor** at the top and leave it on. While it’s off, your code doesn’t print.
2. Open the **Code Editor** tab and stay on **Liquid**.
3. Paste the block where you want it, such as just after the totals table.

```liquid
{% if tax.totals.totalOutstanding > 0 %}
  <div style="border: 2px solid #000; padding: 8px; margin-top: 12px; text-align: center;">
    {% if tax.totals.totalOutstanding < tax.totals.totalPrice %}
      <strong>PART PAID</strong><br>
    {% endif %}
    <strong>Amount to collect: {{ tax.totals.totalOutstanding | money }}</strong>
  </div>
{% endif %}
```

4. Check the preview with several orders, then click **Save**.

It uses two values and a filter from GST Pro’s docs:

- `tax.totals.totalOutstanding` is what Shopify shows as still owed.
- `tax.totals.totalPrice` is the order’s current total.
- `money` prints the amount in your currency format.

So the block gives you this:

| Order | What prints |
| --- | --- |
| Prepaid, nothing owed | No box. The watermark says PAID |
| Full COD, ₹1,050 owed | Amount to collect: ₹1,050 |
| ₹100 paid, ₹950 owed | PART PAID, Amount to collect: ₹950 |

We haven’t run this on your template, so **test it on one order of each type first**. Include a cancelled order and a refunded one, and check what the watermark and the box do there.

### Why the block doesn’t print “PAID”

An order that owes nothing isn’t always a paid one. A cancelled or fully refunded order may owe nothing too. The built-in watermark is made for fully paid orders, so leave that job to it.

### Or ask GST Pro AI

On a paid plan, open the **AI** tab in the editor and describe what you want:

> If the order has an outstanding balance, add a bordered box under the totals that says “Amount to collect” with the balance. If part of it is already paid, add “PART PAID” above. Print nothing when the balance is zero.

Check the preview, then click **Save**. AI changes aren’t saved on their own. See [editing your template with GST Pro AI](/blog/gst-pro-ai-invoice-template).

## Gift card plus COD

When a customer pays part of a COD order with a gift card, the invoice total is still the full order value. That’s correct: a gift card is a way of paying, not a discount, so GST is on the full value (see [GST on gift cards](/blog/gst-on-gift-cards-vouchers-shopify)). The trouble is the delivery agent, who sees the full total and asks for all of it.

Turn on **Balance Amount** in the template’s **Customize** panel. It shows only what’s left to collect after the gift card, so a ₹1,200 order with ₹500 on a gift card shows ₹700 to collect. Check it on one such order in the preview, then click **Save**.

## Partial COD: check that Shopify knows about the advance

GST Pro reads the balance from Shopify. If your checkout app takes ₹100 but doesn’t record it as a payment on the order, Shopify still shows ₹1,050 due, and so will the invoice.

Open one partial COD order in Shopify before you rely on the box:

- **Partially paid, with ₹950 left:** the box will be right.
- **Payment pending, with ₹1,050 left:** ask the checkout app how it records the advance. Until that’s fixed, the box would tell the courier to collect too much.

If the advance itself looks wrong, such as ₹105 on a ₹100 advance, see [partial COD adding GST to the advance](/blog/partial-cod-gst-added-to-advance).

**The box doesn’t instruct the courier.** The amount the driver collects comes from the shipping label or the courier’s system. Make sure both show the same figure.

## The PDF is a snapshot

An invoice you printed or emailed yesterday won’t change when the customer pays today. A COD invoice will say “Amount to collect” for as long as that copy exists.

Once the money is in:

1. Mark the order as paid in Shopify. A COD order stays unpaid until you do.
2. In GST Pro, go to **Orders**, click the **⋮** menu on the order and choose **Preview & send**.
3. Pick **Invoice** and click **Send mail**.

It’s the same invoice, with the same number, showing a newer payment status. It isn’t a second sale. Emailing needs the **Startup** plan or above. On any plan, you can download the PDF and send it yourself.

If you’d rather not re-send, use a link in your email instead of an attachment. GST Pro’s docs say `{{link}}` always opens the latest version.

For retail COD orders, you may not need to do any of this. Re-send when someone asks, or for business buyers whose accounts team files the invoice.

## Help them pay the balance

For a B2B order on credit, a balance line works better with a way to pay. GST Pro’s [UPI QR guide](https://docs.gstproindia.com/docs/add-a-upi-payment-qr-code-to-invoices-91456a51-abc5-4cd1-bdac-31bcd9d081eb) has a version that asks only for the balance and disappears once nothing is owed. Our [UPI QR guide](/blog/upi-qr-code-gst-invoice-shopify) covers the setup.

## How Ananya handles it now

She turned on the watermark and renamed the outstanding line “Balance to pay”. Then she added the box and tested four orders: prepaid, COD, part-paid and cancelled. The part-paid one showed ₹950, matching the courier’s label.

Prepaid invoices now carry the word PAID, so nobody reads the total as a bill. When the courier’s money arrives each week, her team marks those orders as paid. Only her boutique buyers get a fresh copy by email.

## FAQ

### How do I add a PAID stamp to my GST invoice?

In GST Pro, open **Templates → Invoice → Customize** and turn on **Status Watermark** under **Overview**. It shows on fully paid orders.

### Can the invoice show COD as the payment method?

Yes. Show the **payment gateway** line under **Overview → Invoice Details**. It prints the payment method recorded on the Shopify order, so the wording comes from there.

### Should the invoice total be reduced by the advance?

No. The invoice shows the full value of the goods and the GST on it. The advance only reduces what’s left to pay.

### Why does a paid order still say Amount to collect?

That copy was made before the payment was recorded. Mark the order as paid in Shopify, then print or send it again.

### Do I need a separate receipt for the advance?

[Section 31(3)(d)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) has a “receipt voucher” for advance payments. Ask your CA whether you need one for partial COD, and what it should show.

**Related:** [Partial COD Adding GST to the Advance? Why and How to Fix](/blog/partial-cod-gst-added-to-advance) · [How to Customize Your GST Invoice Template in GST Pro](/blog/gst-pro-customize-invoice-template) · [GST Pro Liquid Cheat Sheet: Objects and Filters](/blog/gst-pro-liquid-cheat-sheet) · [How to Edit Your GST Invoice Template with GST Pro AI](/blog/gst-pro-ai-invoice-template)
