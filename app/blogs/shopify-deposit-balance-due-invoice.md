---
title: "Deposit Invoice on Shopify: Show Paid and Balance Due"
description: "Taking 50% now and the rest later? How to make a Shopify deposit invoice that shows total, paid, balance due and due date, with options with and without Plus."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Deposits", "Payment Terms", "Invoices", "Draft Orders"]
keywords: ["shopify deposit invoice", "shopify balance due invoice", "shopify partial payment invoice", "shopify draft order deposit"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-deposit-balance-due-invoice.webp"
    alt: "Poster reading “Deposit paid balance due” beside a checklist: total – $600; deposit – $300; balance – $300; due date – show it"
---

A Shopify deposit invoice should show four things: the order total, what’s been paid, the balance due and the date it’s due. Shopify can track all four on one order if you’re on **Plus**, because deposits and partial payments need that plan. On other plans, you take the deposit yourself and add the amounts to the invoice.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and shopify.dev on December 21, 2026.** We checked each field name against Shopify’s references, but haven’t run this code on a live store. Test it on one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A wedding planner ordered 80 candles from Nisha with custom labels, ₹24,000 in all. They agreed on half now and half before delivery.

The planner paid ₹12,000 by bank transfer and asked for an invoice. The one Nisha sent said “Total: ₹24,000” and nothing about the transfer. The couple’s family paid the full amount against it, and she had to send ₹12,000 back.

## What Shopify offers for deposits

| Way to take the deposit | Plan | What the order knows |
| --- | --- | --- |
| **Require deposit** on a draft order’s payment terms | [Plus only](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft) | Total, paid, balance and due date |
| **Record payment** for part of an order | [Plus only](https://help.shopify.com/en/manual/payments/partial-payments) | Total, paid and balance |
| Payment terms with no deposit | Not limited to Plus | Total and due date, but not your bank transfer |
| A pre-order app | [Depends on the app](https://help.shopify.com/en/manual/products/purchase-options/pre-orders/setup) | Depends on the app |

For ordinary products sold ahead of stock, a pre-order app may suit you better. See [pre-order deposits and partial payments](/blog/shopify-preorder-partial-payment). This post is about custom work you bill by hand.

## On Plus: set the deposit on the order

1. Go to **Orders → Drafts** and click **Create order**. Add the customer and items.
2. In the **Payment** section, turn on **Payment due later**.
3. Choose the terms for the balance, such as net 30 or a fixed date.
4. Click **+ Require deposit** and enter the percentage, such as 50%.
5. Click **Save**, then **Send invoice** so the customer can pay the deposit.

Check the deposit amount before you send it. Shopify’s B2B guide says the percentage [applies to the subtotal only](https://help.shopify.com/en/manual/b2b/checkout-and-orders/draft-orders), not to tax or shipping. So 50% can come out lower than half of the final total.

Paid by bank transfer instead? Open the order, click **Collect payment → Record payment**, enter the amount and click **Record payment**. The balance isn’t taken automatically on the due date. You still have to [collect it](https://help.shopify.com/en/manual/b2b/checkout-and-orders/payment-terms).

## Not on Plus: keep one order, print the amounts

Don’t click **Mark as paid** when only the deposit has arrived. That tells Shopify you have all the money.

1. Create the order with **Payment due later** and a fixed date for the balance.
2. Take the deposit by bank transfer, or however you normally do.
3. In **Settings → Metafields and metaobjects**, add two text fields for orders: “Deposit received” and “Balance due”.
4. Open the order and fill them in, for example “₹12,000 on 3 December” and “₹12,000 by 10 January”.
5. In Pixi, open your invoice template, click **Customize**, find **Order Metafields** and click **Add Metafield**. Pick both fields.
6. Preview the order and send the invoice.

Most Pixi templates have that setting, and it isn’t a code change. The downside is that you type the numbers, so update both fields when more money arrives.

Some stores use two orders instead, one for the deposit and one for the balance. It works, but it splits one sale in two in your reports. Ask your accountant before you choose it.

## Build the Shopify deposit invoice with live amounts

If payments are recorded in Shopify, let the invoice read them.

### Shopify’s own invoice template

Shopify has [printable invoice templates](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates) under **Settings → Shipping and delivery → Documents**. Its [variable list](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/liquid-variables-and-filters-reference) includes the amounts you need:

```liquid
<p>Total: {{ order.total_price | money }}</p>
<p>Paid: {{ order.net_payment | money }}</p>
<p><strong>Balance due: {{ order.total_outstanding | money }}</strong></p>
```

Click **Preview**, pick a part-paid order and compare the three numbers with the order page. The list doesn’t include payment terms, so type the due date rule in as text. If you print from the admin, this may be all you need.

### A Pixi template

Use Pixi for your own design, a PDF by email, or an exact due date. Both options below are code changes, so printing the template needs Pixi’s **Plus** plan. That’s Pixi’s plan, not Shopify’s.

**Ask Pixi AI.** Open the template, click **Customize → Modify with AI** and ask: *“Under the total, add Paid using netPaymentSet and Balance due using totalOutstandingSet. If the order has payment terms, show the due date from paymentSchedules. Show the title ‘Deposit invoice’ only when something is paid and a balance is still due.”*

**Or edit it yourself.** In **Code editor → Query**, add these to the order’s fields, if they aren’t there already:

```graphql
currentTotalPriceSet { presentmentMoney { amount currencyCode } }
netPaymentSet { presentmentMoney { amount } }
totalOutstandingSet { presentmentMoney { amount } }
paymentTerms {
  paymentSchedules(first: 5) {
    nodes { dueAt }
  }
}
```

Check that the icon next to **Query** turns green. Then add this near the totals in the **Liquid** tab:

```liquid
{% assign cur = order.currentTotalPriceSet.presentmentMoney.currencyCode %}
{% assign paid = order.netPaymentSet.presentmentMoney.amount | plus: 0 %}
{% assign balance = order.totalOutstandingSet.presentmentMoney.amount | plus: 0 %}

<p>Total: {{ order.currentTotalPriceSet.presentmentMoney.amount }} {{ cur }}</p>
{% if paid > 0 %}
  <p>Paid: {{ paid }} {{ cur }}</p>
{% endif %}
{% if balance > 0 %}
  <p><strong>Balance due: {{ balance }} {{ cur }}</strong></p>
  {% for schedule in order.paymentTerms.paymentSchedules.nodes %}
    {% if schedule.dueAt %}
      <p>Due date: {{ schedule.dueAt | date: "%d %B %Y", "Asia/Kolkata" }}</p>
    {% endif %}
  {% endfor %}
{% endif %}
```

Replace `Asia/Kolkata` with your own time zone, and add the money formatting your template already uses. If the due date stays blank on an order that has one, contact Pixi support. Shopify gives apps [separate permission](https://shopify.dev/docs/api/admin-graphql/latest/objects/PaymentTerms) to read payment terms.

### Which amount is which

| Field on the [order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order) | What it means |
| --- | --- |
| `totalPriceSet` | Total before returns |
| `currentTotalPriceSet` | Total after returns |
| `totalReceivedSet` | Everything received, before refunds |
| `netPaymentSet` | Received minus refunded |
| `totalOutstandingSet` | Not yet paid. Below zero means you owe the customer |

Print `netPaymentSet` as “Paid”. If you refund part of a deposit, `totalReceivedSet` would still show the full amount.

## Asking for the deposit before anything is paid

A draft order has no paid amount yet. It does have two useful fields: [`amountDueNowSet`](https://shopify.dev/docs/api/admin-graphql/latest/objects/DraftOrder), the deposit, and `amountDueLaterSet`, the rest. Without a deposit setting on the draft, the first one is zero when there are payment terms.

So use two documents:

1. **Before the deposit:** an estimate from a Pixi **Draft Order** template, showing the deposit due now and the rest later. Printing it needs Pixi’s **Plus** plan. See [quotes from draft orders](/blog/pixi-draft-order-estimates).
2. **After the deposit:** the invoice from the order, showing paid and balance due.

## Check four orders before you send one

| Test order | Should print |
| --- | --- |
| Unpaid with terms | Total, balance equal to the total, due date |
| ₹12,000 of ₹24,000 paid | Paid ₹12,000, balance ₹12,000 |
| Fully paid | Paid equals the total, no balance line |
| Normal retail order | Total and paid, with no due date |

A PDF is fixed on the day you make it. Send a new copy after every payment.

## Is tax due on the deposit?

It depends on your country. In the UK, HMRC says the VAT date for a deposit is when you [issue a VAT invoice for it or receive it](https://www.gov.uk/guidance/vat-instalments-deposits-credit-sales), whichever comes first. The balance gets its own date. So a UK seller may need the deposit’s VAT shown separately, and the layout above doesn’t do that.

In India, the rules differ for goods and services, and an advance has its own paperwork. See [GST on pre-orders and advance payments](/blog/gst-pre-orders-advance-payment-shopify). Ask your accountant whether the document for the deposit should be a tax invoice at all.

## How Nisha handles it now

Nisha isn’t on Shopify Plus, so she uses the two order metafields. The planner’s new invoice reads “Deposit received: ₹12,000 on 3 December” and “Balance due: ₹12,000 by 10 January”.

When the balance arrives, she checks her bank, updates both fields, clicks **Mark as paid** and sends the final copy. Production starts only after the deposit is in the account.

If the balance comes by transfer, [print your bank details](/blog/bank-transfer-details-shopify-invoice) on the invoice.

## FAQ

### Can I take a deposit on Shopify without Plus?

Not with Shopify’s own **Require deposit** setting. You can take it outside Shopify and note it on the order, or use a pre-order app that supports partial payments.

### Why does my invoice show the full amount after a deposit?

Either the template doesn’t print the paid amount, or the deposit was never recorded in Shopify. Check the order page first.

### Is a deposit invoice the same as an estimate?

No. An estimate shows what the work will cost. A deposit invoice asks for, or confirms, part of the money.

### Will Shopify charge the balance automatically?

No, not for payment terms. Send the invoice link again, charge a saved card if you can, or record the payment when it arrives.

**Related:** [Net 30 Invoices on Shopify: Due Dates and Deposits](/blog/shopify-net-30-invoice) · [Send Quotes from Shopify Draft Orders with Pixi](/blog/pixi-draft-order-estimates) · [Pre-Order Deposits and Partial Payments on Shopify](/blog/shopify-preorder-partial-payment) · [GST on Pre-Orders and Advance Payments](/blog/gst-pre-orders-advance-payment-shopify)
