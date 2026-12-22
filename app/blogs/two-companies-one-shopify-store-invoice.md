---
title: "One Shopify Store, Two Companies: Seller on Each Invoice"
description: "Show a different seller on Shopify invoices by country: one Pixi template that prints your UK or EU company’s name, VAT number and bank details from the address."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "VAT", "Invoice Template", "Shopify Markets", "EU"]
keywords: ["shopify invoice different seller by country", "two companies one shopify store", "shopify business entities", "invoice by shipping country shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/two-companies-one-shopify-store-invoice.webp"
    alt: "Poster reading “One store, two companies” beside a checklist: Ireland – Irish company; rest of EU – Irish company; UK – UK company; elsewhere – UK company"
---

Yes, a Shopify invoice can show a different seller by country, even from one store. In Pixi, a short Liquid condition on the order’s shipping country picks which company’s legal name, VAT number and bank details go in the header.

What the template can’t do is decide which company legally made the sale. That depends on how your store takes payment and how each company is registered, so read the Shopify section below before you change any invoices.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and shopify.dev on December 22, 2026.** We checked each field name against Shopify’s API reference, but haven’t run this code on a live store. Test it on one order first.

## A Belfast seller with a second company in Ireland

*Ciara is a fictional composite, not a real client: we made her up to show a setup many UK stores selling into the EU run into.*

Ciara sells from Belfast through a UK company. For EU customers she set up an Irish company, with its own VAT number and euro bank account. Both sell through one Shopify store.

Her invoices all show the UK company. An accountant for a shop in Lyon asked why an invoice for an EU order carried a UK VAT number and a sterling sort code.

## What Shopify itself supports

Shopify can link markets to separate legal entities, but only on its top plans.

- **Business entities.** Shopify describes a [business entity](https://help.shopify.com/en/manual/markets/customizations/business-entities) as the legal entity that processes payments for orders in a market. They’re available only on Shopify Plus and Shopify Enterprise Commerce.
- **One Shopify Payments account per entity.** With [multiple entities](https://help.shopify.com/en/manual/payments/shopify-payments/onboarding/selling-with-multiple-entities), each entity’s payouts go to its own bank account, with its own payout currency and schedule.
- **Set by market, not address.** Shopify says entity assignment comes from the market setup, not the shipping address, and a change affects only new orders.
- **Expansion stores.** The [Shopify Plus plan](https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/plans-features/shopify-plus-plan) includes 9 expansion stores, so each company could run its own store instead.

On other plans, every order’s money goes into one payments account. A different name at the top of the invoice doesn’t change who was paid.

| Your setup | Who takes the money | Matching the invoice |
| --- | --- | --- |
| Plus, with business entities | The entity assigned to the market | Make the template follow the same countries as your markets |
| Plus, with an expansion store per company | Each store’s own account | Each store has its own template; no condition needed |
| Any other plan, one store | One account | Ask your accountant before showing a second company at all |

## Who should be the seller? Ask first

Which company makes each sale is a tax and legal question. It affects VAT registration, where the sale is reported and which bank account the money must reach. Shopify’s pages we read don’t cover invoices or VAT registrations for entities.

Take these questions to your accountant:

1. Which company sells to EU customers, and which to Northern Ireland and Great Britain?
2. Does the money for each sale have to land in that company’s account?
3. Can both companies share one run of Shopify order numbers as invoice numbers?
4. Which company issues refunds and credit notes for each order?

Question 3 matters because Pixi prints the Shopify order number, and the store counts once across both companies. The UK company’s invoices might read 1041, 1043, 1046, with the gaps belonging to the Irish company. The [order ID prefix](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings) is one setting for the whole store, so it can’t tell them apart. Options for a separate series are in [invoice number vs order number](/blog/shopify-invoice-number-vs-order-number).

What each company’s VAT invoice must show is covered in [Shopify VAT invoice requirements](/blog/vat-invoice-shopify-pixi).

## Decide the rule in a table first

Write the rule down before you write any code. Ciara’s accountant agreed this one:

| Shipping country | Code | Seller on the invoice |
| --- | --- | --- |
| Ireland | `IE` | Irish company |
| France, Germany and other EU countries | `FR`, `DE`… | Irish company |
| Northern Ireland, Great Britain | `GB` | UK company |
| Switzerland, United States, anywhere else | `CH`, `US`… | UK company |
| No shipping address (a gift card) | billing country | Same rule as above |

Shopify uses `GB` for the whole United Kingdom, so Northern Ireland can’t be split from Great Britain with this field. On Plus with entities, copy your markets’ country lists exactly.

## Shopify invoice with a different seller by country, in Pixi

This is a code change, so printing the template needs Pixi’s **Plus** plan.

**With Pixi AI**, open the template and click **Customize → Modify with AI**, then ask: *“If the shipping country (or billing country when there’s no shipping address) is in the EU, show the Irish company’s name, address, VAT number and IBAN in the header. Otherwise show the UK company’s.”* Then check the result against the code below.

**By hand:**

1. Open the template, click **Customize**, then **Code editor → Query**. Copy the query somewhere safe.
2. Add the country codes inside the order, skipping any address fields that are already there:

```graphql
shippingAddress {
  countryCodeV2
}
billingAddress {
  countryCodeV2
}
```

3. Check that the icon next to the **Query** tab turns green.
4. In the **Liquid** tab, replace your seller block with this, and fill in your own details:

```liquid
{%- comment -%} The 27 EU member states, as two-letter codes {%- endcomment -%}
{%- assign eu = "AT,BE,BG,HR,CY,CZ,DK,EE,FI,FR,DE,GR,HU,IE,IT,LV,LT,LU,MT,NL,PL,PT,RO,SK,SI,ES,SE" | split: "," -%}

{%- comment -%} Use the shipping country; fall back to billing for orders with no shipping {%- endcomment -%}
{%- assign country = order.shippingAddress.countryCodeV2 | default: order.billingAddress.countryCodeV2 -%}

{%- if eu contains country -%}
  <p><strong>Example Trading Ireland Ltd</strong></p>
  <p>1 Example Street, Dublin, Ireland</p>
  <p>VAT No: IE0000000X</p>
  <p>Bank: IBAN IE00 0000 0000 0000 0000 00</p>
{%- else -%}
  <p><strong>Example Trading UK Ltd</strong></p>
  <p>1 Example Street, Belfast, United Kingdom</p>
  <p>VAT No: GB000000000</p>
  <p>Bank: sort code 00-00-00, account 00000000</p>
{%- endif -%}
```

5. Preview, then save.

`countryCodeV2` is the [two-letter country code](https://shopify.dev/docs/api/admin-graphql/latest/objects/MailingAddress) on a Shopify address. If both addresses are missing, `country` is empty and the UK company prints, which matches the rule table.

Want staff to edit the details without touching code? A developer can move them into text settings in the template’s [schema](https://pixi.rldocs.com/docs/schema-config-reference-e601f4c8-8512-4e01-9d37-407044a69ecd). See [custom Pixi templates](/blog/pixi-liquid-schema-custom-templates).

### Without code: two templates

Make one template per company, with the details typed into each. Then send the right one from Shopify Flow with a condition on `order / shippingAddress / countryCodeV2`, as in [different templates for wholesale and retail](/blog/wholesale-retail-invoice-templates-shopify). With 27 EU codes, that’s a long list of OR conditions, so the single template is often easier to maintain.

When you print by hand, you pick the template yourself, so keep the names obvious: “Invoice – Ireland” and “Invoice – UK”.

## Test five orders before you switch

1. Shipping to Dublin: Irish company
2. Shipping to Paris: Irish company
3. Shipping to Belfast: UK company
4. Shipping to Zurich: UK company
5. A gift card bought with a billing address in Cork: Irish company

Also check bank details match the currency the order was paid in. An EU order showing a sterling account will confuse the buyer’s accounts team.

## What changed on Ciara’s invoices

She ran the five test orders, then turned the template on. The Lyon shop got a new invoice from the Irish company, sent as a replacement for the first one, as her accountant advised.

Her accountant also asked her to look at Shopify Plus business entities, so the euro payments land in the Irish account and not only on the paperwork.

**Related:** [Shopify VAT Invoice: VAT Number, EORI and VAT Lines](/blog/vat-invoice-shopify-pixi) · [Shopify Invoice Number vs Order Number: Can They Differ?](/blog/shopify-invoice-number-vs-order-number) · [Shopify Credit Note for a Refund: UK and EU Stores](/blog/shopify-credit-note-refund-vat) · [How to Create an Invoice Template in Pixi](/blog/pixi-create-invoice-template)
