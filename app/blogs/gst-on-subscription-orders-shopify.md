---
title: "GST on Subscription Orders on Shopify"
description: "GST on subscription orders on Shopify: when tax arises on monthly and prepaid plans, how often to invoice, continuous supply of goods, rate changes and refunds."
date: "2026-12-09"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Subscriptions", "GST Pro"]
keywords: ["gst on subscription box", "gst on recurring orders", "continuous supply of goods gst", "subscription invoice gst"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-on-subscription-orders-shopify.webp"
    alt: "Poster-style cover: “Kurta of the month” beside steps: a plan paid upfront, a kurta shipped each month, and an invoice for each shipment"
---

Ananya is launching a “kurta of the month” box, billed monthly, alongside a prepaid six-month plan paid upfront. GST on subscription orders comes down to two questions for her: when does the tax arise, and does she invoice each month or once? The answer is different for the two plans.

**Rules checked against CBIC and GST portal sources on December 9, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Shopify store in Bengaluru selling cotton kurtas, T-shirts and bed linen. Her subscription sends one new kurta a month. Monthly subscribers are charged each month before their kurta ships. Prepaid subscribers pay for six kurtas on day one and get one a month.

Her CA asked how she wanted to invoice the prepaid plan: six invoices as the kurtas ship, or one at the start. Ananya needed to know what the law requires, and what her Shopify setup actually produces.

## Is each monthly kurta a separate sale?

For the monthly plan, yes, on the usual reading. Each month the customer pays for, and receives, one kurta. [Section 31(1) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) says a registered person supplying taxable goods must issue a tax invoice “before or at the time of” removal of the goods for supply, where the supply involves movement. So each kurta needs an invoice by the time it leaves her godown.

The customer is charged a few days before dispatch, which makes that payment an advance. For goods, that doesn’t bring the tax forward. [Notification 66/2017–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-66-central-tax-english.pdf) says registered persons not under the composition scheme pay tax on goods at the time set by [Section 12(2)(a)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section12_v1.00.html): the invoice date, or the last date the invoice was due. Our post on [GST on pre-orders and advance payments](/blog/gst-pre-orders-advance-payment-shopify) covers this in detail.

Example: a subscriber in Bengaluru pays ₹1,050 a month: a ₹1,000 kurta plus ₹50 GST (assume 5% for illustration). Each month gets its own invoice, with ₹25 CGST and ₹25 SGST because it’s within Karnataka. Over six months that’s six invoices, ₹6,000 taxable value and ₹300 GST, each in the month its invoice is issued.

## Is the prepaid six-month plan taxed upfront?

Not just because it’s paid upfront. Example: a prepaid subscriber pays ₹6,300 for six kurtas, each ₹1,000 plus ₹50 GST (5%, illustrative). That ₹6,300 is an advance for goods, and under Notification 66/2017 the tax follows the invoice, not the payment.

That puts the weight on when Ananya issues invoices. Section 31(1) sets a deadline (“before or at the time of” removal), so on a plain reading she has two options:

| Approach | Invoices | When GST is reported |
| --- | --- | --- |
| Invoice each kurta as it ships | Six, one a month | ₹50 a month for six months |
| One invoice at the start for all six | One | ₹300 in the first month |

Section 31(1) doesn’t say which to prefer, and we found no CBIC clarification specific to prepaid subscription boxes. Ananya’s CA chose the approach; she makes sure her invoicing matches it every time.

There’s one more open point. [Section 31(3)(d)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) asks for a receipt voucher when an advance is received. Notification 66/2017 removes the tax on goods advances but doesn’t amend that clause, and we didn’t find an official clarification on whether the voucher is still needed. Ask your CA how to document the prepaid payment.

## Is a subscription a “continuous supply of goods”?

Possibly, and it matters for timing. [Section 2(32)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) defines a continuous supply of goods as goods supplied, or agreed to be supplied, continuously or on a recurrent basis, under a contract, “whether or not by means of a wire, cable, pipeline or other conduit”, where the supplier invoices on a regular or periodic basis.

Ananya’s subscription is recurrent and runs under the subscription terms, so it may fit. If it does, [Section 31(4)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) applies: where successive statements or payments are involved, the invoice is issued before or at the time each statement is issued or each payment is received.

For the monthly plan, both readings point the same way: a payment each month and an invoice each month. For the prepaid plan, they can diverge, since there is one payment but six shipments. We didn’t find official guidance on whether a D2C subscription box is a continuous supply, so this is a question for your CA, decided before the first prepaid order ships.

## What if the GST rate changes mid-subscription?

[Section 14](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section14_v1.00.html) sets the time of supply when a rate changes, based on whether the goods, the invoice and the payment each came before or after the change. Notification 66/2017 says goods suppliers pay at the invoice-based time of supply “including in situations attracting the provisions of section 14”, and the government’s [FAQ on the September 2025 rate changes](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2163560) says the rate on advances is decided by the time-of-supply provisions.

For a monthly subscriber, each invoice simply uses the rate in force when it’s issued. A prepaid plan straddling a rate change is harder, because the payment and later shipments sit on opposite sides of it. Ask your CA. Our post on [GST 2.0 rate changes](/blog/gst-rate-changes-2025-shopify) shows how the September 22, 2025 changes played out for Shopify stores.

## What happens when a prepaid subscriber cancels?

Example: a prepaid subscriber cancels after two kurtas and is refunded for the other four.

- **If Ananya invoiced per shipment:** two invoices exist, and the four undelivered kurtas were never invoiced. Section 31(3)(e) lets a supplier who issued a receipt voucher, and then made no supply and no invoice, issue a refund voucher.
- **If she invoiced all six upfront:** the invoice overstates the supply, so she issues a credit note under [Section 34](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) for the four kurtas. See [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).

If she keeps a cancellation fee, see [GST on cancellation and restocking fees](/blog/gst-on-cancellation-restocking-fees).

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create GST-compliant invoices or file returns.

Shopify’s help center describes subscriptions as a [purchase option](https://help.shopify.com/en/manual/products/purchase-options) for selling products and charging customers on a recurring basis, managed through Shopify’s own subscriptions app. When [creating a subscription plan](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/add-edit-plans), you set the products, an optional discount, the delivery frequency, an optional billing day, and an optional number of orders after which the subscription ends. The help center’s page on [managing contracts](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/manage-contracts) describes each billing attempt creating an order, and mentions prepaid contracts without explaining how their deliveries appear as orders.

The [considerations page](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/considerations) lists the payment gateways the app supports, notes that availability depends on your region, and warns that local, manual or non-card payment methods may not work for recurring billing. So Ananya checked her gateway was supported before launch, and cash on delivery isn’t part of the plan. A subscription discount shown on the invoice reduces the taxable value, as covered in [GST on discounts](/blog/gst-on-discounts-free-gifts-shopify).

[GST Pro](https://apps.shopify.com/gst-invoice-pro) creates a GST invoice for every Shopify order, with CGST + SGST or IGST by place of supply. Because it invoices orders, how her subscriptions turn into orders decides how many invoices she gets. Ananya checked that the first renewal order of a monthly subscriber got its own invoice, and placed a test prepaid order to see whether it created one order or one per delivery, then compared that with the approach her CA chose. Her invoice numbers run in one series per financial year (see [invoice numbering](/blog/gst-pro-invoice-numbers)), and the **GSTR 1 Full Report and Summary** under **Reports** gives her CA the month’s invoices, including renewals. See [GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports).

If you sell subscriptions, agree the prepaid invoicing approach with your CA first, then test that your store’s orders produce exactly those invoices.

For the Shopify side of running subscriptions, see [Shopify Subscriptions App Review: Free Subscriptions](/blog/shopify-subscriptions-app) and [Manage Shopify Subscriptions: Contracts, Orders, Imports](/blog/shopify-subscriptions-manage).

## Good to know

- **Price-based slabs:** clothing rates depend on the sale value per piece. A subscription discount can move a kurta across the slab threshold, so check with your CA how discounts count. See [clothing and footwear GST by price](/blog/gst-pro-clothing-footwear-gst-slabs).
- **Store credit and gift cards:** Shopify’s help center says store credit can pay for the initial subscription purchase but not recurring bills, and gift cards apply only to the first payment. See [GST on loyalty points and store credit](/blog/gst-on-loyalty-points-store-credit).
- **Inter-state subscribers:** a subscriber in Pune gets IGST on each invoice. See [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained).
- **Skipped months:** if a month is skipped, no goods move and no invoice is due for it.

If you're still choosing an app to run subscriptions from India, read [Shopify Subscriptions in India: Recurpay, Razorpay, UPI](/blog/recurpay-india-subscriptions) first: Shopify's own subscription rules limit which payment gateways work.

## FAQ

### Is GST charged on the full prepaid amount at signup?

Not because of the payment alone. Notification 66/2017 ties GST on goods to the invoice date, so it depends on when you invoice.

### How often do I invoice a monthly subscription?

Each kurta needs an invoice by the time it’s removed for supply under Section 31(1), so typically one invoice a month.

### Is a subscription box a continuous supply of goods?

It may fit the Section 2(32) definition, but we found no official clarification for D2C subscriptions. Ask your CA.

### Which rate applies if GST changes mid-plan?

Section 14 and Notification 66/2017 decide it, based on the invoice and payment dates. Prepaid plans across a change need your CA’s view.

### What do I issue when a prepaid plan is refunded?

A credit note if the refunded kurtas were invoiced; a refund voucher if they weren’t and you’d issued a receipt voucher.

**Related:** [GST on Pre-Orders and Advance Payments](/blog/gst-pre-orders-advance-payment-shopify) · [GST on Cancellation and Restocking Fees](/blog/gst-on-cancellation-restocking-fees) · [GST 2.0 Rate Changes: Updating Your Shopify Store](/blog/gst-rate-changes-2025-shopify) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
