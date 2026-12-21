---
title: "Different Invoice Templates for Wholesale and Retail Orders"
description: "Use different invoice templates on Shopify for wholesale and retail orders: send the right one with a Shopify Flow condition, or use one template with rules."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Wholesale", "B2B", "Shopify Flow", "Invoices"]
keywords: ["different invoice templates shopify", "shopify wholesale invoice template", "shopify b2b invoice template", "multiple invoice templates shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/wholesale-retail-invoice-templates-shopify.webp"
    alt: "Poster reading “Wholesale or retail?” beside a checklist: wholesale – PO and terms; retail – short receipt; rule – order tag; test – both"
---

Yes, wholesale and retail orders can have their own invoice designs. Make two different invoice templates Shopify Flow can choose between, and it will check each order and send the right one. If you’d rather keep one design, a single template can show the wholesale details only when an order needs them.

Printing by hand is simpler still: you pick the template yourself.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/docs/flow-integration-e391f632-82ce-420c-9be5-b71795cd161c), the Shopify Help Center and shopify.dev on December 21, 2026.** We checked the field names against Shopify’s API reference, but haven’t run the workflow or code on a live store. Test both on one order of each kind first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha sells candles to shoppers and to gift shops. She had one invoice for both.

The gift shops’ accountants kept asking for a PO number, a company name and payment terms. She added all three. Now a shopper buying a single ₹600 candle got a page with “PO number:” and “Payment terms:” left blank, plus her bank details. One of them asked if they still had to pay.

## What each invoice needs

| Detail | Wholesale | Retail |
| --- | --- | --- |
| Company name | Yes | No |
| Buyer’s tax ID | If they need it | No |
| PO number | Yes | No |
| Payment terms and due date | Yes | No, it’s already paid |
| Bank details | Yes | No |
| Thank-you line and returns note | Short | Yes |
| Product photos | Rarely | Nice to have |
| Tax lines | As your tax rules require | As your tax rules require |

The last row matters. A friendlier design doesn’t change what a tax invoice must show, so check both templates with your accountant.

## Which route should you choose?

| | Two templates and Flow | One template with conditions |
| --- | --- | --- |
| Best when | The two designs look quite different | Only a few lines differ |
| Emailing | Flow picks the template | Any automation works |
| Order confirmation link | One template only | Works for both |
| Changes later | Update both | Update one |
| Needs code | No | Yes, on Pixi’s **Plus** plan |

## Before you start: mark your wholesale orders

Both routes need a reliable sign that an order is wholesale.

- **A customer tag**, such as `wholesale`. It’s already there when the order arrives, so it’s the safest check for Flow.
- **An order tag.** Shopify has a ready-made Flow template, [**Tag B2B orders**](https://help.shopify.com/en/manual/b2b/reports-and-automations/automations), for orders placed for a company. If one workflow adds the tag and another checks it, the tag may arrive too late.
- **A PO number.** Useful, but buyers can leave it blank.

Pick one and spell it the same way everywhere.

## Route 1: different invoice templates sent by Shopify Flow

### Make the two templates

1. In Pixi, open **Templates** and click **Create Template**.
2. Choose **Final Order**, pick a design and click **Proceed with Selected**.
3. Click **Customize**, set up the wholesale version and save. Name it “Invoice – Wholesale”.
4. Repeat for “Invoice – Retail”.
5. For each one, click [**More Action → Copy template ID**](https://pixi.rldocs.com/docs/get-template-id-8e27a708-f1cb-418d-8d5b-16e10cd7d58a) and save the ID in a note.

### Build the workflow

1. In Shopify Flow, click **Create workflow** and choose **Order created**.
2. Add a condition: **At least one of** `order / customer / tags` is **equal to** `wholesale`.
3. When it’s true, add Pixi Order Printer’s **Send document** action with the wholesale template’s ID.
4. When it’s false, add another **Send document** action with the retail template’s ID.
5. In both, enter `{{order.email}}` in **Send to email** and write a subject and message.
6. Tick **Sent via SMTP** to send from your own address.
7. Test it, then click **Turn on workflow**.

Sending through **Sent via SMTP** needs Pixi’s **Pro** plan or above. Sending from Pixi’s own address needs **Plus**.

Put the wholesale check first and let everything else go to retail. Shopify says **At least one of** [is false for an empty list](https://help.shopify.com/en/manual/shopify-flow/reference/conditions), so a shopper with no tags still gets the retail invoice.

### Other conditions you can use

| You want to split by | Condition in Flow | Watch out for |
| --- | --- | --- |
| Order tag | **At least one of** `order / tags` equal to `wholesale` | The tag must exist before the check |
| PO number | `order / poNumber` **not empty and exists** | Wholesale orders without one |
| In-person sales | `order / sourceName` equal to `pos` | No email means nothing to send |
| Country | `order / shippingAddress / countryCodeV2` equal to `GB` | Digital orders may have no address |

These are fields on Shopify’s [Order object](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order), which Flow can read. To split by language, see [invoices in your customer’s language](/blog/shopify-invoice-translation-by-country).

### Turn off the old email

If Pixi already emails an invoice for every order, pause that automation when the workflow goes live. Otherwise each customer gets two.

Check your order confirmation email as well. A [Pixi download link](https://pixi.rldocs.com/docs/shopify-email-1d773ac5-cde0-4979-900c-f1b09704fc14) there opens one chosen template for everyone. Link the retail version, remove the link, or use Route 2.

## Route 2: one template that changes by order

This is a code change, so printing the template needs Pixi’s **Plus** plan.

**With Pixi AI**, open **Customize → Modify with AI** and ask: *“When the order has the tag wholesale, show the billing company, PO number, payment terms and bank details. On all other orders, hide those and show ‘Thank you for your order’ instead.”*

**By hand**, add these to the order’s fields in **Code editor → Query**, skipping any you already have:

```graphql
tags
poNumber
billingAddress {
  company
}
paymentTerms {
  paymentTermsName
}
```

Then wrap the wholesale parts in the **Liquid** tab:

```liquid
{% if order.tags contains "wholesale" %}
  {% if order.billingAddress.company != blank %}
    <p><strong>{{ order.billingAddress.company | escape }}</strong></p>
  {% endif %}
  {% if order.poNumber != blank %}
    <p>PO number: {{ order.poNumber | escape }}</p>
  {% endif %}
  {% if order.paymentTerms %}
    <p>Payment terms: {{ order.paymentTerms.paymentTermsName }}</p>
  {% endif %}
{% else %}
  <p>Thank you for your order!</p>
{% endif %}
```

This checks the **order’s** tags, not the customer’s. Capital letters count here, so `Wholesale` won’t match `wholesale`. In Flow’s conditions they don’t.

For the due date itself, use the code in [net 30 invoices on Shopify](/blog/shopify-net-30-invoice). For PO numbers on quotes, see [adding a PO number](/blog/po-number-on-shopify-invoice).

### Company name and tax ID from Shopify B2B

If your buyers are set up as companies, the name and tax ID can come from there:

```graphql
purchasingEntity {
  ... on PurchasingCompany {
    company { name }
    location {
      name
      taxSettings { taxRegistrationId }
    }
  }
}
```

Print them with `{{ order.purchasingEntity.company.name }}` and `{{ order.purchasingEntity.location.taxSettings.taxRegistrationId }}`. Shopify gives apps [separate permission](https://shopify.dev/docs/api/admin-graphql/latest/objects/CompanyLocationTaxSettings) for company tax settings. If the query shows an error or the ID prints blank, remove `taxSettings` and use an order metafield for the tax ID.

## Printing or sending by hand

**In Pixi**, make two email automations, one per template, and choose **I’ll send manually** in each. Name them clearly. When you [quick send](https://pixi.rldocs.com/docs/email-quick-send-9ea4e759-8205-4802-abd9-627cc92ae2d6) from an order, you pick which one to use. In Shopify admin the email goes out as soon as you pick, so read the name twice.

**In Shopify itself**, you can also save more than one invoice template under **Settings → Shipping and delivery → Documents**. Then choose the one you want with [**Print multiple documents**](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents). If you only print and never email, that may be all you need.

## Test both kinds of order

1. Place one order as a tagged wholesale customer and one as a new shopper.
2. In Flow, click **Test your workflow** and check which branch each order takes. [A test doesn’t send anything](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow).
3. Turn it on, place both orders again with your own email, and open the PDFs.
4. Check that the totals and tax match the order page on both.
5. Look for empty labels on the retail one.

## How Nisha handles it now

Nisha uses two templates and one workflow. Gift shops carry the `wholesale` customer tag, so their orders get the version with the company, PO number, terms and bank details. Everyone else gets a one-page thank-you invoice.

When she signs up a new shop, adding the tag comes before the first order. And when her address changes, she updates both templates the same day.

## FAQ

### Can Pixi choose the template by itself?

Pixi’s docs don’t describe automatic switching by order type. Shopify Flow makes the choice, or your template does with Liquid conditions.

### Do I need Shopify B2B for this?

No. A customer tag is enough. Shopify B2B adds company profiles, payment terms and PO numbers at checkout.

### Will wholesale and retail invoices share one number series?

Pixi uses the Shopify order number as the invoice number, so both templates follow the same sequence.

### Can I send wholesale invoices to the accounts team too?

Yes. Use **CC recipients** in the wholesale **Send document** action. See [emailing every company contact](/blog/pixi-email-invoice-b2b-company-contacts).

**Related:** [Email Invoices with Shopify Flow and Pixi](/blog/pixi-shopify-flow-send-document) · [Email B2B Invoices to Every Company Contact on Shopify](/blog/pixi-email-invoice-b2b-company-contacts) · [Add a PO Number to a Shopify B2B Invoice](/blog/po-number-on-shopify-invoice) · [Send Shopify Invoices in Your Customer’s Language](/blog/shopify-invoice-translation-by-country)
