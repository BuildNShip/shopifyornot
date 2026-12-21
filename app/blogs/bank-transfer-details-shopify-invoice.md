---
title: "Put Bank Transfer Details on Your Shopify Invoice"
description: "How to print bank details on a Shopify invoice only while the order is unpaid: payment instructions, reference and due date, with and without template code."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Bank Transfer", "Invoices", "Manual Payments"]
keywords: ["bank details on shopify invoice", "shopify bank transfer invoice", "shopify bank deposit payment instructions", "shopify manual payment invoice"]
readingTime: "8 min read"
cover:
    url: "/blog/bank-transfer-details-shopify-invoice.webp"
    alt: "Poster reading “Pay by bank transfer” beside a checklist: account – show it; reference – order no.; unpaid – show; paid – hide"
---

To print bank details on Shopify invoice PDFs, add your account details, the order number as the payment reference and a pay-by date to the invoice template. Wrap that block in a condition, so it prints only while the order is unpaid.

If you’d rather not touch code, keep two templates: one with bank details for unpaid orders, and one without.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app covered in the second half of this post.

**Steps checked against the Shopify Help Center, shopify.dev and the [Pixi documentation](https://pixi.rldocs.com/docs/schema-config-reference-e601f4c8-8512-4e01-9d37-407044a69ecd) on December 21, 2026.** We haven’t run the code on a live store, so test it on one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A yoga studio chose bank deposit at Nisha’s checkout for a ₹9,600 candle order. The payment instructions appeared once, on the page after checkout. The person who ordered closed it and sent the invoice to the owner to pay.

The invoice had no account number. When the owner finally paid, the reference said “candles”, and two other customers had paid the same week. Nisha’s quick fix, bank details in the footer of every invoice, made a customer who had paid by card ask if they still owed money.

## Turn on bank transfer in Shopify first

Shopify calls this a [manual payment method](https://help.shopify.com/en/manual/payments/manual-payments).

1. In your Shopify admin, go to **Settings → Payments**.
2. Find the manual payment methods and choose the bank deposit option.
3. In **Additional details**, write what buyers should see at checkout, such as “We’ll ship once your transfer arrives”.
4. In **Payment instructions**, enter your account details and what to use as the reference.
5. Activate the payment method.

**Additional details** shows beside the method in checkout. **Payment instructions** shows on the order confirmation page, after the order is placed. That’s why the invoice needs the details too: it’s the page people forward and keep.

**In the US?** Shopify says stores whose US sales tax is managed by Shopify can’t accept manual payments. You’d have to switch that tax setting to self-directed first, so speak to your accountant before you change it.

## What to print

| Line | Why it’s there |
| --- | --- |
| Account name | The buyer’s bank may check it against the number |
| Account number and bank code | The code depends on the country: IFSC, sort code, routing number, or IBAN and BIC |
| Payment reference | The order number, such as #1042, so you can match the money |
| Amount due | What’s still unpaid, not always the order total |
| Pay-by date | A manual payment order has no due date of its own |
| A fraud warning | See below |

Ask your bank which details a buyer abroad needs. They’re often different from the ones for a local transfer.

## Bank details on a Shopify invoice without an app

Shopify has its own [invoice template](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates) that you print from the admin.

1. Go to **Settings → Shipping and delivery**.
2. In **Documents**, click **Create document → Invoice**, or open the invoice you use.
3. Paste this below the totals and replace the sample details with yours:

```liquid
{% if order.financial_status == "pending" or order.financial_status == "partially_paid" %}
  {% unless order.cancelled %}
  <div style="border: 1px solid #000; padding: 10px;">
    <p><strong>Pay by bank transfer</strong></p>
    <p>Account name: YOUR ACCOUNT NAME<br>
    Account number: YOUR ACCOUNT NUMBER<br>
    Bank code: YOUR BANK CODE</p>
    <p>Payment reference: <strong>{{ order.name }}</strong></p>
    <p>Amount due: <strong>{{ order.total_outstanding | money }}</strong></p>
    <p>Please pay within 7 days of the order date.</p>
  </div>
  {% endunless %}
{% endif %}
```

4. Click **Preview** and choose an unpaid order. The block should appear.
5. Preview a paid order. The block should be gone.
6. Click **Save**.

The variable names come from [Shopify’s template reference](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/liquid-variables-and-filters-reference). Change “7 days” to your own rule. For real payment terms and exact dates, see [net 30 invoices](/blog/shopify-net-30-invoice).

This version prints for every pending order, and cash on delivery orders are pending too. If you offer COD, print the bank version only for transfer orders, or use the condition in the Pixi section below.

## In Pixi without code: two templates

1. In Pixi, open **Templates**, click **Create Template** and choose **Final Order**. Pick the same invoice design you use now.
2. Name it so nobody mixes it up, such as “Invoice – bank transfer”.
3. Click **Customize** and type your bank details into a notes or footer setting, if the design has one.
4. Leave your normal invoice without bank details.

Send the first one to buyers who still owe you, and the second one after payment. Settings changed in the **Customize template** panel aren’t code changes.

To send it on its own, build a Shopify Flow workflow: **Order created**, a condition that the payment status is pending, then Pixi’s [**Send document** action](https://pixi.rldocs.com/docs/flow-integration-e391f632-82ce-420c-9be5-b71795cd161c) with the bank template’s ID. A second workflow on **Order paid** can send the normal invoice. Sending from your own address needs Pixi’s **Pro** plan, and from Pixi’s address, **Plus**. The full steps are in [Email Invoices with Shopify Flow and Pixi](/blog/pixi-shopify-flow-send-document).

## In Pixi with one template: a condition

This edits code, so printing the template needs Pixi’s **Plus** plan. Work on a copy.

**1. Add a setting for the details.** In **Customize → Code editor → Schema**, add this to the list of sections. You can then change the account later without opening the code.

```json
{
  "id": "bank",
  "name": "Bank transfer",
  "settings": [
    { "type": "textarea", "id": "details", "label": "Bank details", "default": "Account name, number and bank code" },
    { "type": "number", "id": "days", "label": "Days to pay", "default": 7 }
  ]
}
```

**2. Ask for the payment status.** In the **Query** tab, add these to the order’s fields if they’re missing:

```graphql
displayFinancialStatus
paymentGatewayNames
cancelledAt
totalOutstandingSet { presentmentMoney { amount currencyCode } }
```

**3. Print the block.** In the **Liquid** tab, add this near the totals:

```liquid
{% assign status = order.displayFinancialStatus %}
{% assign gateways = order.paymentGatewayNames | join: ", " %}
{% if status == "PENDING" or status == "PARTIALLY_PAID" %}
  {% unless order.cancelledAt or gateways contains "Cash on Delivery" %}
    <p><strong>Pay by bank transfer</strong></p>
    <p>{{ config.bank.details | escape | newline_to_br }}</p>
    <p>Payment reference: <strong>{{ order.name }}</strong></p>
    <p>Amount due: {{ order.totalOutstandingSet.presentmentMoney.amount }} {{ order.totalOutstandingSet.presentmentMoney.currencyCode }}</p>
    <p>Please pay within {{ config.bank.days }} days of the order date.</p>
  {% endunless %}
{% endif %}
```

Shopify’s [status list](https://shopify.dev/docs/api/admin-graphql/latest/enums/OrderDisplayFinancialStatus) says `PENDING` covers manual payments and also payments a provider is still processing. The [gateway names](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order) let you leave out COD. If you offer other slow payment methods, check what name each one shows and add it.

Test four orders: a bank deposit order, a COD order, a card order and a cancelled one. Only the first should show bank details.

## Protect buyers from fake bank details

An invoice with account details is what a scammer copies. They send the buyer a similar email with a different account number.

- **Print a warning:** “Our bank details haven’t changed. If you get an email with a different account, call us on the number on our website before you pay.”
- **Tell regular buyers by phone** if you really do change banks.
- **Limit who can edit the template.** After any change, read the account number aloud against your bank app.

## When the money arrives

1. Check your bank account, not a screenshot from the buyer.
2. Match the reference to the order number, and the amount to the balance. Banks can take fees from transfers sent abroad.
3. Open the order in Shopify and mark it as paid.
4. Send the invoice again. The new copy has no bank block, while the old PDF still does.

Only part of it came? Don’t mark the order as paid. See [showing paid and balance due](/blog/shopify-deposit-balance-due-invoice).

## How Nisha handles it now

Nisha uses the two templates. A bank deposit order gets the bank version by email within minutes, with the order number as the reference and seven days to pay. Card customers never see an account number.

Every morning she filters **Orders** by **Unpaid**, opens her bank app beside it, and matches references. When she marks an order as paid, the clean invoice goes out and the candles get packed.

## FAQ

### Where do customers see my Shopify bank deposit instructions?

On the order confirmation page after they place the order. The text in **Additional details** shows earlier, beside the payment method at checkout.

### Should bank details be on every invoice?

No. Printed on a paid invoice, they make people wonder if they still owe you, and some may pay twice.

### What should the payment reference be?

The order number exactly as Shopify shows it, such as #1042. If a bank form refuses the # sign, tell buyers to type only the number.

### Does Shopify mark a bank transfer order as paid by itself?

No. For manual payments, Shopify says you mark the order as paid after you receive the money.

### Can I put bank details on a quote?

Yes, with a draft order template, but many stores wait until the buyer agrees. See [quotes from draft orders](/blog/pixi-draft-order-estimates).

**Related:** [Net 30 Invoices on Shopify: Due Dates and Deposits](/blog/shopify-net-30-invoice) · [Deposit Invoice on Shopify: Show Paid and Balance Due](/blog/shopify-deposit-balance-due-invoice) · [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates) · [Send Quotes from Shopify Draft Orders with Pixi](/blog/pixi-draft-order-estimates)
