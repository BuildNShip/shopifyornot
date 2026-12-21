---
title: "Net 30 Invoices on Shopify: Due Dates and Deposits"
description: "Set up a Shopify net 30 invoice: add payment terms to a draft order or company, take a deposit, send reminders, find overdue orders and print the due date."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "B2B", "Payment Terms", "Draft Orders"]
keywords: ["shopify net 30 invoice", "shopify payment terms", "shopify draft order deposit", "invoice due date shopify", "shopify overdue orders"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-net-30-invoice.webp"
    alt: "Poster reading “Net 30 invoices” beside a checklist: order – 1 June; terms – net 30; due – 1 July; print – the due date"
---

To send a Shopify net 30 invoice, create a draft order, turn on **Payment due later** and choose the net 30 terms. Shopify works out the due date, marks the order as due when the time comes, and can email reminders. Printing that due date on your own PDF invoice is a separate step, covered below.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post uses for the printed invoice. The payment part is all Shopify.

**Steps checked against the Shopify Help Center, shopify.dev and the [Pixi documentation](https://pixi.rldocs.com/) on December 21, 2026.** We checked each field name in the code against Shopify’s API reference, but haven’t run it on a live store. Test it on your own order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A gift shop wants 60 candles from Nisha, and pays all its suppliers 30 days after ordering. Nisha says yes, creates the order and marks it as paid so that it ships.

Five weeks later she can’t remember whether the money came in. Shopify says paid. Her bank says otherwise. And the invoice she sent has no due date on it, so the shop’s accountant hasn’t scheduled the payment.

## Don’t mark an unpaid order as paid

That’s where Nisha’s trouble started. **Mark as paid** is for money you already have. For money you’re owed, use payment terms, so that Shopify keeps the order open and knows when it’s due.

| Term | When payment is due |
| --- | --- |
| **Due on receipt** | The day you send the invoice |
| **Net 7, 15, 30, 45, 60 or 90** | That many days after the order is issued |
| **Due on fulfillment** | When every item has been fulfilled |
| **Fixed date** | A date you choose |

These are the [terms on Shopify’s draft orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft). They need a [plan that includes Shopify B2B](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-payment-reminder): Basic, Grow, Advanced or Plus.

## Set up a Shopify net 30 invoice

### On a single order

1. In Shopify admin, go to **Orders → Drafts** and click **Create order**.
2. Add the products and the customer, including their email.
3. In the **Payment** section, turn on **Payment due later**.
4. Choose the net 30 option from **Payment terms**.
5. Click **Create order** to start the 30 days, or **Send invoice** to email the customer a payment link.

Already have an order that’s **Payment pending**? Open it, use the menu in the payment section and click **Add payment terms**.

### For a company that always gets net 30

If the buyer is set up as a company in Shopify B2B, save the terms once.

1. Go to **Customers → Companies** and open the company.
2. In **Payment terms**, choose net 30 and save.

You can set it for the whole company or for one location. Orders they place in your online store then [carry those terms](https://help.shopify.com/en/manual/b2b/checkout-and-orders/payment-terms).

### Asking for a deposit first

You can ask for part of the money up front, such as 20%, with the rest on net 30. Click **+ Require deposit** under the payment terms and enter a percentage. The catch: **deposits need the Shopify Plus plan.**

After the deposit is paid, the order shows **Partially paid**. If it’s paid by bank transfer, the order stays **Payment pending** until you record the payment yourself.

Not on Plus? A common workaround is two orders, one for the deposit and one for the balance. It muddies your reports and tax records, so ask your accountant first.

## Collect the money later

Net 30 doesn’t charge anyone automatically. Shopify says payments [aren’t captured when the terms expire](https://help.shopify.com/en/manual/b2b/checkout-and-orders/payment-terms), even if a card is saved.

- **Send the payment link.** Open the order and click **Collect payment → Send invoice**. The email links to a checkout page where the customer can pay.
- **Let them pay from their account.** Company buyers can sign in, open the order and click **Pay now**.
- **Record a bank transfer.** Click **Collect payment → Mark as paid** once the money is in your account.

### Turn on payment reminders

1. Go to **Settings → Notifications → Customer notifications**.
2. Under **Payments**, click **Payment reminder**, then **Manage payment reminders**.
3. Click **Add payment reminder** and choose the due date, or a number of days after it.
4. Click **Turn on**.

You can set [up to five reminders](https://help.shopify.com/en/manual/fulfillment/managing-orders/payments/deferred-payments), up to 30 days after the due date. There’s no option for a reminder before the due date, which is one more reason to print the date on the invoice.

### See who owes you

On the **Orders** page, filter **Payment status** by **Due**. It shows orders due today and [orders already overdue](https://help.shopify.com/en/manual/fulfillment/managing-orders/order-status). To see everything that’s still open, including orders not due yet, filter by **Unpaid**. That list also includes other pending orders, such as cash on delivery. Save each as a view so it’s one click next time.

If a customer has several open invoices and wants one statement, Pixi doesn’t make a combined one. Filter their orders by **Unpaid** and send a list from there.

## Print the due date on your invoice

Shopify’s invoice email is a payment link. Many buyers also want a PDF for their accounts team, with a due date and the amount still owed.

**The no-code way.** If every customer has the same terms, type “Payment due within 30 days of the order date” into a note or footer setting in the **Customize template** panel, if your template has one. It works on any plan, but it prints on every invoice that uses the template. Make a copy for wholesale orders.

**The exact date.** This edits the template’s query and Liquid, so printing it needs Pixi’s **Plus** plan.

1. In Pixi, open the template, click **Customize**, then **Code editor → Query**.
2. Inside the `order { ... }` part, add:

```graphql
totalOutstandingSet {
  presentmentMoney {
    amount
    currencyCode
  }
}
paymentTerms {
  paymentTermsName
  overdue
  paymentSchedules(first: 5) {
    nodes {
      dueAt
    }
  }
}
```

3. Check that the icon next to **Query** turns green.
4. In the **Liquid** tab, add this near the totals:

```liquid
{% if order.paymentTerms %}
  <p><strong>Terms:</strong> {{ order.paymentTerms.paymentTermsName }}</p>
  {% for schedule in order.paymentTerms.paymentSchedules.nodes %}
    {% if schedule.dueAt %}
      <p><strong>Due date:</strong> {{ schedule.dueAt | date: "%d %B %Y", "Asia/Kolkata" }}</p>
    {% endif %}
  {% endfor %}
  <p><strong>Amount due:</strong> {{ order.totalOutstandingSet.presentmentMoney.amount }} {{ order.totalOutstandingSet.presentmentMoney.currencyCode }}</p>
{% endif %}
```

5. Preview an order that has net 30 terms, and one that doesn’t. The second should print nothing extra.

What each part does:

- **[`paymentTerms`](https://shopify.dev/docs/api/admin-graphql/latest/objects/PaymentTerms)** is empty when an order has no terms, so the `if` hides the block on retail orders.
- **[`dueAt`](https://shopify.dev/docs/api/admin-graphql/latest/objects/PaymentSchedule)** can be empty too, so the date gets its own check.
- **`totalOutstandingSet`** is what hasn’t been paid yet, so it falls after a deposit is recorded.

If the terms print nothing on an order that has them, contact Pixi support. Shopify gives apps separate permission to read payment terms, and Pixi’s docs don’t say how that’s handled.

### Watch the time zone

Shopify sends dates in UTC. Without a time zone, an order due late at night can print with the wrong day. The `"Asia/Kolkata"` part fixes that using [Liquid’s date filter](https://liquidjs.com/filters/date.html). Replace it with your store’s own time zone name, such as `"America/New_York"`, and compare the printed date with the one in Shopify.

### Reprint after a payment

A PDF shows the balance on the day it was made. After a deposit or part payment, send a fresh copy. Recording part payments in Shopify [also needs Plus](https://help.shopify.com/en/manual/payments/partial-payments), so on other plans track them in a [statement of account](/blog/shopify-customer-statement-of-account).

## How Nisha handles it now

Nisha saved net 30 on the gift shop’s company profile. Its next order came in as **Payment pending**, with a due date she didn’t have to work out. Her wholesale invoice prints the terms, the date and the amount due, and goes to the shop’s accounts contact.

She turned on two reminders: one on the due date and one seven days later. Each Monday she opens her saved **Due** view. She only clicks **Mark as paid** with her bank app open beside it.

For part paid now, see [showing paid and balance due](/blog/shopify-deposit-balance-due-invoice).

To tell buyers where to pay, [add bank transfer details](/blog/bank-transfer-details-shopify-invoice).

## FAQ

### Can Shopify do net 30 without Plus?

Yes. Payment terms on draft orders and B2B companies don’t need Plus. Asking for a deposit as part of the terms does.

### Does Shopify charge the customer automatically after 30 days?

No. The order becomes due, and you or the customer still have to make the payment. Reminders can go out automatically.

### When do the 30 days start?

From the day the order is placed, not the day you ship it. The order in Shopify shows the exact due date. For payment after shipping, choose **Due on fulfillment**.

### Why does my customer’s invoice have no due date?

Your PDF template probably doesn’t print payment terms. Add the text or the fields above, then check the order itself has terms.

### Can I add net 30 to an order that already exists?

Yes, if it’s **Payment pending**. Open the order and choose **Add payment terms** in the payment section.

**Related:** [Send Quotes from Shopify Draft Orders with Pixi](/blog/pixi-draft-order-estimates) · [Email B2B Invoices to Every Company Contact on Shopify](/blog/pixi-email-invoice-b2b-company-contacts) · [Add a PO Number to a Shopify B2B Invoice](/blog/po-number-on-shopify-invoice) · [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates)
