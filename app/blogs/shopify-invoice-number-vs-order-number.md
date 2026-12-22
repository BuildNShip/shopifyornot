---
title: "Shopify Invoice Number vs Order Number: Can They Differ?"
description: "Shopify gives you order numbers, not a separate Shopify invoice number. What you can change, what UK and EU VAT rules ask for, and when you need another tool."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoice Number", "Order Number", "VAT", "Invoices"]
keywords: ["shopify invoice number", "shopify order number vs invoice number", "change shopify order number", "shopify order id prefix"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-invoice-number-vs-order-number.webp"
    alt: "Poster reading “Invoice no. vs order no.” beside a checklist: order – #1042; prefix – you can set; sequence – Shopify sets; tax rules – check yours"
---

Shopify numbers your orders, and there’s no separate Shopify invoice number to set. On most invoices the two are the same: order #1052 becomes invoice #1052. They can differ only if another tool, such as your accounting software, gives the invoice its own number.

For many stores, using the order number is fine. The question is whether the tax rules where you’re registered want something stricter.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center, shopify.dev and HMRC’s VAT pages on December 21, 2026.** This is general information, not tax advice.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha started sending invoices from her new store. The first said #1001, and a stockist asked if she really had a thousand customers before them.

Then her accountant asked two harder questions. Why did the invoices jump from #1016 to #1019? And could the numbers start again at 1 in the new financial year? She looked for an invoice number setting in Shopify and couldn’t find one.

## What Shopify gives you

By default, your first order is #1001, and each new order goes up by one. Shopify says [you can’t change the number your orders begin at](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings). You can change what goes before and after it.

| What you want | Possible in Shopify? |
| --- | --- |
| Add letters before the number, such as SHOP-1052 | Yes, with a prefix |
| Add something after it, such as 1052-IN | Yes, with a suffix |
| Remove the # | Yes, clear it from the prefix |
| Start at 1, or at 5000 | No |
| Start again each year | No setting for it |
| A separate number for invoices | No setting for it |

### Change the prefix or suffix

1. In Shopify admin, go to **Settings → General**.
2. Find the **Order ID format** section.
3. Edit the **Prefix** or **Suffix**. You can use letters A–Z, numbers and symbols.
4. Click **Save**.

Shopify’s page doesn’t say what happens to orders you already have, so check an old order after you save. Avoid changing the format in the middle of an accounting period.

A year in the prefix, such as `26-`, looks like a yearly series. It isn’t one. The number after it keeps counting from where it was.

## Which number does Pixi print?

Pixi prints the **Shopify order number**. It has no separate invoice numbering of its own, so if you add a prefix in Shopify, that’s the number on the invoice.

It’s the simplest setup. The invoice, the order page, the customer’s emails and your order search all show one number. When a customer quotes it, you find the order straight away.

It also means Pixi isn’t the right tool if your accountant needs a separate invoice series. We’d rather you knew that before you set it up.

## Will the numbers have gaps?

They can. Shopify’s API reference says the order number [isn’t guaranteed to follow a consecutive sequence](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order), so don’t promise your accountant an unbroken run.

One reason you may see a gap is a deleted order. Shopify lets you [delete certain orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders), including test orders and some that were paid manually. If you use order numbers as invoice numbers, cancel an order instead of deleting it, so the record stays.

Also remember that not every order needs an invoice. If you number invoices by order but send them only to business buyers, the numbers on those invoices will jump.

## Do tax rules need a separate Shopify invoice number?

The rules we checked ask for a **sequential, unique** number. They don’t say it must differ from the order number.

- **UK:** HMRC asks for [a sequential number based on one or more series](https://www.gov.uk/guidance/vat-guide-notice-700) that uniquely identifies the document. That’s for VAT invoices.
- **EU:** Article 226 of the [VAT Directive](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02006L0112-20250101) also asks for a sequential number, based on one or more series. The [Commission’s explanatory notes](https://taxation-customs.ec.europa.eu/document/download/12dc566c-9f43-49d9-a306-b706879104ba_en) say the business can choose its series and use letters and numbers.
- **India:** GST invoices have their own format rules, and the series has to work with your financial year. See [invoice numbers in GST Pro](/blog/gst-pro-invoice-numbers).

Is a Shopify order number “sequential” enough? That’s a question for your accountant, because of the possible gaps and because each country applies the rules in its own way. Ask these four things:

1. Can we use Shopify order numbers as invoice numbers?
2. If there’s a gap, what record should I keep?
3. Do I need a new series each year, or one per country or sales channel?
4. What number should credit notes use?

## If you need a separate series

**Let your accounting software number the invoices.** If you already record sales there, it can issue the official invoice with its own number. Print the Shopify order number on it as a reference. Then send customers only that one, so there aren’t two invoices for one sale.

**Use Shopify’s VAT invoices, if you qualify.** For orders shipped to the EU or UK, Shopify can [create VAT invoices](https://help.shopify.com/en/manual/taxes/shopify-tax/vat-invoices) and show them on the order status page. The help page doesn’t explain how they’re numbered, so open one and check before you rely on it.

**Use a tax invoice app for your country.** In India, [GST Pro](https://apps.shopify.com/gst-invoice-pro), which we also build, can number invoices separately from orders.

**For a few invoices, type the number yourself.** You can keep an “Invoice number” field as an order metafield, fill it in by hand, and show it in Pixi with [Add Metafield](/blog/pixi-show-metafields-on-invoice). Nothing checks for duplicates or skipped numbers, so keep a list. This won’t work well for a busy store.

Whichever you choose, call the numbers by different names on the page: “Invoice no.” and “Order no.” Buyers often quote the wrong one when they pay.

## How Nisha handles it now

Nisha’s accountant was happy with order numbers as invoice numbers, as long as every gap had a reason. Nisha removed the # and added a short prefix, so invoices now read SHOP-1052.

The two missing numbers were test orders she had deleted. She wrote that down. Since then she cancels orders instead of deleting them, and adds a line to a small “number log” whenever one goes missing.

For refunds, see [credit notes for UK and EU stores](/blog/shopify-credit-note-refund-vat).

If two companies share one store, see [the seller and numbering on each invoice](/blog/two-companies-one-shopify-store-invoice).

## FAQ

### Can I change my Shopify order number to start from 1?

No. Shopify says you can’t change the number your orders begin at, which is 1001. You can only change the prefix and suffix.

### Is the order number the same as the invoice number?

On invoices from Pixi, yes. Shopify has order numbers, and the invoice uses that number. Accounting software or a tax invoice app may use a different one.

### Can Pixi restart invoice numbers every year?

No. Pixi prints the Shopify order number, and that keeps counting. If you need a yearly series, use accounting software or an app made for your country’s tax invoices.

### Do I need an invoice number for retail customers?

It depends on your country. In the UK, for example, HMRC’s invoice rules are about sales to other VAT-registered businesses. See [VAT invoices on Shopify](/blog/vat-invoice-shopify-pixi) and [receipt vs invoice](/blog/receipt-vs-invoice-shopify).

### Why is my POS receipt number different from the order number?

They’re two separate numbers. Shopify says [receipt numbers include the POS register’s ID](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/receipt-management/managing-receipts) as a prefix. You can search your orders by either one.

**Related:** [Receipt vs Invoice on Shopify: Which to Send](/blog/receipt-vs-invoice-shopify) · [Shopify VAT Invoice: VAT Number, EORI and VAT Lines](/blog/vat-invoice-shopify-pixi) · [How to Customize GST Invoice Numbers in GST Pro](/blog/gst-pro-invoice-numbers) · [Add a PO Number to a Shopify B2B Invoice](/blog/po-number-on-shopify-invoice)
