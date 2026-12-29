---
title: "Shopify VAT Invoice: VAT Number, EORI and VAT Lines"
description: "VAT not shown separately, no space for the client’s VAT number, EORI missing? What EU and UK rules ask for, and how to add each one to your Shopify invoice in Pixi."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "VAT", "Invoices", "EU", "UK"]
keywords: ["shopify vat invoice", "add customer vat number to invoice", "vat not shown separately", "eori on invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/vat-invoice-shopify-pixi.webp"
    alt: "Poster-style cover: “A proper VAT invoice” beside a checklist: your VAT number, the customer’s VAT number in Bill to, VAT rate and amount, and EORI when needed"
---

A business customer asks for a proper VAT invoice. VAT isn’t shown separately, there’s nowhere to add the client’s VAT number to the bill to section, your EORI number didn’t print, and the company address is just your Shopify store info.

Here’s what EU and UK rules ask for, where each detail lives in Shopify, and how to show it in [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer).

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), [EU VAT Directive Article 226](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02006L0112-20250101), [HMRC VAT Notice 700](https://www.gov.uk/guidance/vat-guide-notice-700), [GOV.UK EORI guidance](https://www.gov.uk/eori) and the [Shopify Help Center](https://help.shopify.com/en/manual/taxes/shopify-tax/vat-validate) on December 11, 2026.**

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha landed her first stockist abroad, a gift shop. A week later their bookkeeper emailed: the invoice didn’t show VAT separately or the shop’s VAT number. Could she correct it?

Then the courier asked for her EORI number, which wasn’t on her invoice either.

## What a VAT invoice has to show

Rules differ by country, so check yours with an accountant before you change your template.

**EU:** Article 226 of the VAT Directive lists the details required on a full invoice, including:

- the date of issue and a unique sequential number
- your VAT identification number
- the customer’s VAT number, where the customer is liable for the VAT (reverse charge) or receives an intra-EU supply of goods
- your and your customer’s full name and address
- quantity and nature of the goods
- the taxable amount per rate, the unit price excluding VAT, and discounts not already in the unit price
- the VAT rate and the VAT amount payable
- “Reverse charge” where the customer pays the VAT

Article 227 lets EU countries require the customer’s VAT number in more cases.

**UK:** HMRC’s VAT Notice 700 says you must give a VAT invoice when you make standard or reduced-rated supplies to another VAT-registered person. A full VAT invoice shows:

- a unique sequential number, the time of supply, and the date of issue if different
- your name, address and VAT registration number
- your customer’s name and address
- a description, and for each item the quantity, VAT rate and amount excluding VAT
- the total excluding VAT, the rate of any cash discount, and the total VAT in sterling
- the unit price

For supplies of £250 or less, and if your customer agrees, you can issue a simplified invoice instead. You don’t need to issue VAT invoices to customers who aren’t VAT registered.

## “VAT not shown separately”

Shopify keeps the tax on each order: in the GraphQL Admin API, `Order.taxLines` lists the tax lines applied to line items, and `Order.taxesIncluded` says whether prices included tax. Pixi templates are built on a GraphQL query that can pull any order data Shopify exposes ([Welcome to Pixi](https://pixi.rldocs.com/docs/welcome-to-pixi-ea83d6f6-401e-440c-91d7-a67a4efeac44)).

**First try the Totals settings.** Renaming **Subtotal** to “excluding VAT” doesn’t take the VAT out of it, so the label ends up wrong. Instead, in the template’s **Customize** panel, open **Totals**:

1. Turn on **Total Without Tax** and label it as your net amount, for example “Total excl. VAT”.
2. Turn off **Subtotal**, or relabel it so it doesn’t claim to exclude VAT.
3. Keep **Tax** (relabelled “VAT” if you like) and **Total** turned on.

That gives you net, VAT and gross at the bottom of the invoice without touching code.

For VAT per line or per rate, the fix is in the template code. With [Pixi AI](/blog/pixi-ai-template-editor), open the template, click **Customize**, then **Modify with AI** ([How to access the AI template editor](https://pixi.rldocs.com/docs/how-to-access-the-ai-template-editor-6032d4be-45d9-4287-be62-0c4ad962cc52)), and try a prompt like:

> Show the VAT rate and VAT amount on each line item. Below the items, show the subtotal excluding VAT, the VAT total per rate, and the total including VAT.

Check the preview with a real order, then save. Pixi AI needs the Plus plan, and AI changes count as code changes, so printing that template needs Plus too ([AI Template Customizer](https://pixi.rldocs.com/docs/ai-template-customizer-0b92040f-b1e7-4716-a4ac-a6d264e984bf)).

## Add the client’s VAT number to the bill to section

First, the number has to exist in Shopify. There are two documented ways to collect it.

**At checkout:** Shopify can add a **Company VAT number** field to checkout. In the checkout form options, under **Customer information**, set it to **Optional**. This needs Shopify Tax for the EU or UK. Shopify checks the number with VIES, and a valid number on an eligible cross-border order removes VAT so the customer accounts for it. The number is saved to the customer’s profile ([VAT validation](https://help.shopify.com/en/manual/taxes/shopify-tax/vat-validate)).

**For B2B companies:** Add it to the company location in **Customers → Companies**: select the location, open the menu, choose **Edit tax ID**, and save. With Shopify Tax and a UK or EU shipping address, the field is labelled **VAT number** ([B2B tax settings](https://help.shopify.com/en/manual/b2b/companies-and-customers/creating-companies)).

Then put it on the invoice:

- **If you keep the VAT number in an order metafield,** use **Add Metafield** under **Order Metafields** in the Customize panel. No code needed. See [Show Shopify Metafields on Invoices](/blog/pixi-show-metafields-on-invoice).
- **Otherwise,** ask Pixi AI: “In the bill to section, show the customer’s VAT number under their address, only when one exists.” The Pixi docs don’t list this field by name, so test with an order that has a VAT number. If it doesn’t appear, contact Pixi support.

## “Company address is the Shopify store info”

Your customer-facing address in Shopify is under **Settings → General → Store contact details → Store address**, where you can also enter a company name ([business settings](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings)). Your legal business name is a separate setting.

The Pixi docs don’t say which Shopify field each template reads for your address. If your template shows the wrong name or address, look in its **Customize** panel first. If it isn’t there, add the registered name and address as fixed text with Pixi AI. HMRC allows a trading name on the invoice as long as the name and address you’re VAT-registered under appear somewhere.

## Your VAT number and EORI: “inserted this and it has not worked”

Your own VAT number and EORI never change, so add them as fixed text. Ask Pixi AI:

> In the header, under our address, add “VAT No: [your number]” and “EORI: [your number]”.

To edit them later without code, a developer can add text settings to the template’s schema ([Schema Config Reference](https://pixi.rldocs.com/docs/schema-config-reference-e601f4c8-8512-4e01-9d37-407044a69ecd)). See [Custom Pixi Templates With Liquid and Schema](/blog/pixi-liquid-schema-custom-templates).

**What EORI is for:** GOV.UK describes it as the Economic Operators Registration and Identification number. You may need one to move goods between Great Britain and other countries, including the EU. It’s used for customs declarations and customs systems. It isn’t on HMRC’s list for a VAT invoice. But if you make an origin declaration on your invoice under a trade agreement that doesn’t mention approved exporter status, GOV.UK says you must include your EORI in it ([proof of origin](https://www.gov.uk/guidance/get-proof-of-origin-for-your-goods)).

## Shopify’s own VAT invoices

Shopify can also make VAT invoices for eligible orders shipped to the EU or UK: open **Settings → Taxes and duties**, select the European Union or United Kingdom, and turn them on under **VAT Invoices**. They show on the order status page but aren’t emailed automatically ([VAT invoices](https://help.shopify.com/en/manual/taxes/shopify-tax/vat-invoices)). For your own design, extra fields or emails, use Pixi.

## How Nisha uses it now

Nisha asked Pixi AI to split VAT per line and per rate, and to add her VAT number and EORI under her address in the header. She turned on the Company VAT number field at checkout, and set up her stockist as a B2B company with its VAT number. A test order showed the stockist’s number in the bill to section, and the bookkeeper got a corrected invoice that day.

For structured e-invoices to EU businesses, see [Peppol e-invoicing for Shopify](/blog/peppol-e-invoicing-shopify).

Refunding a business customer? See [Shopify credit notes for UK and EU stores](/blog/shopify-credit-note-refund-vat).

Shipping outside your VAT area? See [commercial invoices for customs](/blog/shopify-commercial-invoice-customs).

Selling through two companies from one store? See [showing the right seller on each invoice](/blog/two-companies-one-shopify-store-invoice).

## FAQ

### How do I add the customer’s VAT number to a Shopify invoice?

Collect it with Shopify’s Company VAT number checkout field or a B2B company tax ID, then add it with Pixi AI, or Add Metafield if it’s in an order metafield.

### Why is VAT not shown separately on my invoice?

Your template shows totals only, and a renamed Subtotal still includes VAT. Turn on **Total Without Tax** under **Totals** in the template’s Customize panel for net, VAT and gross. For the VAT rate and amount per line, ask Pixi AI.

### Does an EORI number have to be on an invoice?

It isn’t on HMRC’s VAT invoice list. You need it for customs declarations, and in an origin declaration made on an invoice where the trade agreement doesn’t mention approved exporter status.

### Where does the company address on my invoice come from?

Shopify’s customer-facing address is in Settings → General → Store contact details. If your template shows the wrong one, add your registered name and address as fixed text.

### Do I need the Plus plan for this?

Pixi AI, code edits and printing a template with code changes need Plus. Add Metafield is a no-code setting.
