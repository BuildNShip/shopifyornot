---
title: "Send Shopify Invoices in Your Customer’s Language"
description: "Shopify invoice translation with one template per language: a Shopify Flow workflow that checks the customer’s language or country and emails the right PDF."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Shopify Flow", "Translations", "Invoices", "International"]
keywords: ["shopify invoice translation", "invoice in customer’s language shopify", "shopify flow customer locale", "multi language invoice shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-invoice-translation-by-country.webp"
    alt: "Poster reading “Invoices in their language” beside a checklist: Germany – Rechnung; France – facture; Italy – fattura; rest – invoice"
---

You can send Shopify invoices in your customer’s language by making one invoice template per language and letting Shopify Flow choose which one to email. The workflow checks the language the customer ordered in, or the country the order ships to.

This kind of Shopify invoice translation takes some copying at the start. After that, each order picks its own template.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/docs/flow-integration-e391f632-82ce-420c-9be5-b71795cd161c), the Shopify Help Center and shopify.dev on December 21, 2026.** We checked the field names against Shopify’s API reference but haven’t run this exact workflow on a live store, so test it first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha’s candles began selling in France and Germany. She published both languages on her store and translated her order emails.

Then a customer in Lyon replied to an invoice asking what “Amount due” meant. The email was in French and the PDF was in English. Nisha had one invoice template, and every order got it.

## What Shopify translates by itself

Shopify’s emails follow the customer. If you’ve added translations for a notification, customers get it [in the language they placed their order in](https://help.shopify.com/en/manual/international/languages/checkout-and-notifications). You add them under **Settings → Notifications → Localize**, using the Translate & Adapt app.

That covers the words in the email. A PDF made by an app is a separate document, and it needs its own translation.

If a translated order confirmation is all your customers want, stop there. You need the rest only if you also send an invoice.

## Language or country: which should decide?

| Check | Field on the order | Good for | Watch out for |
| --- | --- | --- | --- |
| **Language** | [`customerLocale`](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order) | Stores that publish several languages | Values can include a region, such as `fr-CA` |
| **Country** | [`shippingAddress.countryCodeV2`](https://shopify.dev/docs/api/admin-graphql/latest/objects/MailingAddress) | Stores in one language, or country-specific documents | Belgium, Canada and Switzerland have more than one language. Digital orders may have no shipping address |

Language is the better choice if your store is translated, because the customer picked it. `customerLocale` holds the customer’s language and region at the time of purchase, such as `en` or `es-MX`.

If your store is only in English, every order may carry an English locale. Use the country instead.

## Step 1: make one template per language

1. In Pixi, open **Templates** and click **Create Template**.
2. Choose **Final Order**, pick the same invoice design you use now, and click **Proceed with Selected**.
3. Click **Customize** and change the wording in the **Customize template** panel. Which text you can edit depends on the design.
4. Give each template a clear name, such as “Invoice – French”.
5. Click **More Action → Copy template ID** and paste the ID somewhere safe. [Each template has its own ID](https://pixi.rldocs.com/docs/get-template-id-8e27a708-f1cb-418d-8d5b-16e10cd7d58a).
6. Repeat for each language.

If a label can’t be changed in the panel, you’ll need [Pixi AI](/blog/pixi-ai-template-editor) or the code editor. Both count as code changes, so printing that template needs the **Plus** plan. Trying another design first may save you the upgrade.

### What to translate, and what to leave

- **Translate:** the title, Bill to, Ship to, Item, Quantity, Subtotal, Shipping, Tax, Total, and your payment or returns note.
- **Leave alone:** the order number, your registered business name and address, tax numbers and prices.
- **Product names:** these come from the order, not from your template. Look at a test order to see which language they print in.

Ask a native speaker to check the tax and payment words. Changing the language doesn’t change the currency format either. That’s [a separate setting](/blog/pixi-currency-format-international-orders).

## Step 2: build the Shopify invoice translation workflow

1. In Shopify Flow, click **Create workflow** and choose **Order created**. Choose **Order paid** if you send invoices only after payment.
2. Add a condition: `order / customerLocale` **starts with** `fr`. This catches both `fr` and `fr-CA`.
3. When it’s true, add Pixi Order Printer’s **Send document** action with the French Template ID.
4. When it’s false, add the next condition: `customerLocale` starts with `de`, then **Send document** with the German Template ID.
5. When that’s false too, add **Send document** with your English template. This is your fallback, so nobody is left without an invoice.

To go by country, use `order / shippingAddress / countryCodeV2` **equal to** `FR` in the condition instead. [Flow’s conditions](https://help.shopify.com/en/manual/shopify-flow/reference/conditions) support both “starts with” and “equal to”.

Fill in each **Send document** action like this:

| Field | French example |
| --- | --- |
| **Send to email** | `{{order.email}}` |
| **Email subject** | `Votre facture pour la commande {{order.name}}` |
| **Email message** | A short message in French |
| **Template ID** | The French template’s ID |
| **PDF attachment filename** | `Facture {{order.name}}` |
| **Sent via SMTP** | Tick to send from your own address |

Sending with **Sent via SMTP** needs Pixi’s **Pro** plan or above. Sending from Pixi’s own address needs **Plus**.

**Turn off the old automation.** If Pixi already emails every customer the English invoice, they’d now get two. Pause it when you turn the workflow on.

## Can the order confirmation link do this?

Not by itself. Pixi can add a download link to Shopify’s order confirmation email, but you [choose one order template](https://pixi.rldocs.com/docs/shopify-email-1d773ac5-cde0-4979-900c-f1b09704fc14) when you create the link. Everyone who gets that email opens the same document.

You could use a two-language template for the link, with labels such as “Total / Gesamt”. With two languages, that’s often easier than running a workflow. With four, it gets crowded.

## Do the rules require a translated invoice?

For many sellers it’s a courtesy, but check the country you sell in.

- **UK:** HMRC says you [may write invoices in a language other than English](https://www.gov.uk/guidance/vat-guide-notice-700), but must be able to give English translations of specific invoices within 30 days if a visiting officer asks.
- **EU:** Article 248a of the [VAT Directive](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02006L0112-20250101) lets countries require a translation for certain businesses or certain cases, for control purposes. It doesn’t let them require it for every invoice.

National law can add language rules of its own, so ask an accountant in that country. Keeping the same layout in every language helps, because you can compare the two versions field by field.

If you sell in India with GST Pro, use its label translations: see [translating a GST invoice](/blog/translate-gst-invoice-shopify).

## Test every branch

1. Place a test order in each language, using your own email address.
2. In Flow, click **Test your workflow** and pick each order. Check which branch it takes. A [workflow test doesn’t send anything](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow).
3. Turn the workflow on and place one more order in each language.
4. Open each PDF. Look for accents that don’t print and long words that break the columns.
5. Place an order in a language you don’t cover. It should get the English invoice.

If Japanese, Korean or Arabic text is missing from the PDF, the problem is usually the font. See [missing text in an invoice PDF](/blog/invoice-pdf-missing-japanese-korean-arabic).

## How Nisha handles it now

Nisha has three templates: English, French and German. Her workflow checks for French, then German, then falls back to English. The customer in Lyon got a new French copy, sent by hand.

She keeps a short list of labels in all three languages. When she changes a line on one invoice, she updates the other two the same day.

## FAQ

### Can one Pixi template switch language by itself?

Pixi’s docs don’t describe automatic switching by customer language. A developer could write it in Liquid on the Plus plan. Separate templates are easier to check and edit.

### Which field holds the customer’s language in Shopify Flow?

`customerLocale` on the order. It’s the customer’s language and region preference at the time of purchase.

### What if a customer in France orders in English?

With the language check, they get English. With the country check, they get French. Choose one rule and keep to it.

### Can I resend an invoice in another language?

Yes. Set up a manual automation in Pixi with that language’s template, then use [quick send](/blog/pixi-quick-send-invoice-shopify-admin) on the order.

### Do I need a separate workflow for each language?

No. One workflow with a condition per language is enough, and it’s easier to see that every order gets exactly one invoice.

**Related:** [Email Invoices with Shopify Flow and Pixi](/blog/pixi-shopify-flow-send-document) · [Send Shopify Emails in Your Customer’s Language](/blog/shopify-email-customer-language) · [Currency Formats for International Shopify Orders](/blog/pixi-currency-format-international-orders) · [Japanese, Korean or Arabic Text Missing in an Invoice PDF](/blog/invoice-pdf-missing-japanese-korean-arabic)
