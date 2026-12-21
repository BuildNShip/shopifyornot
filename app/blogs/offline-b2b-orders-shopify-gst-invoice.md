---
title: "Offline and Phone Orders in Shopify, With a GST Invoice"
description: "Turn offline orders into Shopify GST invoices: create the draft, add the buyer’s GSTIN and HSN codes, record the payment, and avoid billing the same sale twice."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Draft Orders", "B2B", "GST Pro", "Shopify India"]
keywords: ["offline orders shopify gst invoice", "phone order shopify gst invoice", "manual order shopify india", "b2b gst invoice offline sale"]
readingTime: "7 min read"
cover:
    url: "/blog/offline-b2b-orders-shopify-gst-invoice.webp"
    alt: "Poster reading “Phone order GST invoice” beside a checklist: draft order – create; GSTIN – add it; stock – counted; invoice – one only"
---

To bill a phone or counter sale through Shopify, create a draft order, add the buyer and their GSTIN, then mark it as paid or set payment terms so it becomes a real order. Your GST invoice comes from that order, not from the draft. For offline orders, the Shopify GST invoice rule is simple: enter each sale once and invoice it once.

**Steps checked against [Shopify’s draft order guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft), the [GST Pro documentation](https://docs.gstproindia.com/) and CBIC’s text of [section 31](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) and [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

A boutique owner in Mysuru phones Ananya Rao at Saanjh Cotton Co., Bengaluru. She wants 12 bedsheets, plus name labels stitched on each one, and will pay by bank transfer in 15 days. She’ll need a GST invoice in her company’s name.

Ananya’s packer writes the sale in the paper bill book, as he always has. A day later her bookkeeper enters it in Shopify too, so that stock is right. Now one sale has two invoices, with two different numbers.

## Before you start: is it already invoiced?

Look for an existing bill first. If the sale already has a tax invoice from a bill book, Tally or another app, don’t create a second one.

Rule 46(b) lets you run “one or multiple series” of invoice numbers, each unique for the financial year. So a paper book for the counter and a Shopify series for online orders can both be fine. Two invoices for **one** sale is the problem: the same sale can end up in GSTR-1 twice.

| Situation | What to do |
| --- | --- |
| Not billed anywhere yet | Create it in Shopify and invoice from there |
| Already billed in another book | Keep that invoice, and only [adjust the stock](https://help.shopify.com/en/manual/inventory-and-locations/adjusting-inventory) in Shopify |
| Billed in both | Stop, and ask your CA which stays and how to cancel the other. Don’t just delete one |

The simplest fix is to pick one place for each kind of sale and tell everyone who writes bills.

## Offline orders in Shopify with a GST invoice, step by step

### 1. Create the draft order

1. In Shopify admin, go to **Orders > Drafts** and click **Create order**.
2. Click **Product** and add the items. Check the quantity.
3. If you agreed a wholesale price, click the item’s price and enter the **Unit price**. That changes this order only.
4. Under **Contact details**, search for the buyer or add a new customer. Include their email, billing address and shipping address.
5. Add shipping, or choose **Pickup in store** if they’ll collect.

**Check the tax before you go on.** By default, Shopify works it out from the shipping address, or from the billing address if there’s no shipping one. An empty or wrong State can turn CGST and SGST into IGST. If an out-of-State buyer collects goods at your counter, ask your CA which tax applies.

### 2. Add anything that isn’t a product

Name labels, gift wrapping or a one-off piece can go in as a **Custom item**, with a name, price and quantity. Tick **Item is taxable** if it is.

Use real products where you can. Shopify says custom items [aren’t tracked as inventory](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft) and don’t show in product sales reports.

### 3. Hold the stock while you wait

A draft doesn’t reserve anything by default, so an online shopper can still buy the last bedsheet. If the buyer needs a few days to confirm, choose **Reserve inventory** on the draft and set an expiry date.

### 4. Turn the draft into an order

A draft isn’t a sale until you complete it. Pick the route that matches the money:

| The buyer | What to do in the Payment section |
| --- | --- |
| Has paid by cash, UPI or bank transfer | **Collect payment > Mark as paid**, check the amount, then **Create order** |
| Will pay later | Turn on **Payment due later**, choose the terms, then create the order |
| Wants to pay online | **Send invoice**, which emails a checkout link |

Use **Mark as paid** only for money you’ve received. Shopify sends the buyer an [order confirmation email](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/get-paid) when you do. For credit sales, see [net 30 invoices on Shopify](/blog/shopify-net-30-invoice).

The email behind **Send invoice** is a payment request. It isn’t a GST tax invoice, as our post on [proformas and draft orders](/blog/gst-invoice-draft-orders-proforma) explains.

## Make it a proper B2B GST invoice

Shopify itself [doesn’t provide a GST-compliant bill](https://help.shopify.com/en/manual/taxes/india-gst), so you need an app or your billing software. We’ll use [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

### Add the buyer’s GSTIN

Rule 46(d) asks for a registered buyer’s name, address and GSTIN.

1. Look up the number on the GST portal’s [taxpayer search](https://services.gst.gov.in/services/searchtp). GST Pro [doesn’t verify](https://docs.gstproindia.com/docs/add-a-b2b-customer-manually-9c90a820-dbcf-418f-8ce8-6fd8ac61a97b) numbers you type by hand.
2. In GST Pro, go to **Customers** and click **Add B2B Customer**.
3. Search for the customer. They must already exist in Shopify, so save the draft first.
4. Enter the **GST number** and **Company name**, then click **Submit**.

This works on every plan. The GSTIN is saved on the customer, so it prints on all their orders, old and new. If the owner also shops for themselves, use a separate customer record for that. More ways are in [collecting a buyer’s GSTIN](/blog/gst-pro-collect-gstin-b2b).

### Give custom items the right HSN

A custom item has no product record, so your HSN rules can’t reach it. In GST Pro it takes your [default HSN and rate](https://docs.gstproindia.com/docs/default-hsn-and-custom-items-18e579d4-185a-45b7-91ec-248fee02ad7b). With no default set, it’s taxed at a fallback of 18% and prints without a code.

To change it on one order, open the order’s print page, click **Edit HSN & GST**, then **Edit HSN** next to the item. Ask your CA whether a service such as stitching needs its own code, or follows the goods.

### Print it before the goods leave

In GST Pro, go to **Orders**, click **Print**, and check these before anything is handed over:

- company name and GSTIN under **Bill to**
- HSN, rate and taxable value on every line
- CGST and SGST, or IGST
- the invoice number and date

Section 31(1) wants the invoice before or at the time goods are removed. If the buyer collects without any transport, it’s when you hand them over.

If your business falls under e-invoicing, a B2B sale taken by phone needs an IRN just like an online one. See [setting up e-invoicing](/blog/gst-pro-e-invoice-setup).

## Enter it the same day

An order you type in today carries today’s place in Shopify’s sequence. GST Pro’s custom numbers [follow that sequence](https://docs.gstproindia.com/docs/customize-invoice-numbers-37ed057c-5574-4a5a-952a-1099a7727795) too. A sale entered three weeks late will look three weeks late.

If you’re already behind, don’t change dates to hide it. Read [whether you can backdate a GST invoice](/blog/backdate-gst-invoice-shopify) first.

**Selling at a counter every day?** Drafts get slow. Shopify POS records the sale, payment and stock in one go, and GST Pro can [collect a GSTIN on POS](/blog/gst-invoice-shopify-pos).

## How Ananya handles it now

The Mysuru sale already had two invoices, so she asked her CA which one stands and how to record the other before anything reached GSTR-1.

Then she changed the routine. Phone orders go into Shopify while the buyer is still on the line, as a draft with 15-day terms. She adds the GSTIN, checks the label item’s HSN and prints the invoice before packing. The paper bill book is now only for power cuts, and has its own number series. Each paper bill gets a line in a shared sheet marked “not in Shopify”, so nobody enters it again.

At month-end her bookkeeper matches three lists: Shopify orders, paper bills and bank credits.

## FAQ

### Can I create a GST invoice for an offline sale in Shopify?

Yes, with an invoice app. Create a draft order, complete it by marking it as paid or setting terms, and make the tax invoice from the order.

### Do offline orders count in GSTR-1?

Yes. [Section 37](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section37_v1.00.html) covers all your outward supplies, wherever the order came from. A buyer with a GSTIN makes it a B2B sale.

### Can I print a GST invoice from a draft order?

GST Pro prints an **estimate** from a draft, which isn’t a tax invoice. Print the invoice once the draft becomes an order.

### What if the buyer only wants a cash bill?

If you’re registered and sell taxable goods, the sale still needs recording and tax. Ask your CA how to handle small sales to buyers who don’t want an invoice.

**Related:** [GST on Instagram and WhatsApp Orders](/blog/gst-instagram-whatsapp-sales) · [Proforma Invoices and Draft Orders on Shopify: GST](/blog/gst-invoice-draft-orders-proforma) · [B2B GST Invoice on Shopify: Collect Customer GSTIN](/blog/gst-pro-collect-gstin-b2b) · [Customer Wants a GST Invoice After Ordering?](/blog/customer-wants-gst-invoice-after-order)
