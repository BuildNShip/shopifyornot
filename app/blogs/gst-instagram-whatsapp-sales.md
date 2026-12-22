---
title: "GST on Instagram and WhatsApp Orders"
description: "GST for Instagram sellers: why DM and WhatsApp orders need a tax invoice, when an Instagram business must register, and how to record these sales on Shopify."
date: "2026-12-08"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Social Selling", "GST Pro"]
keywords: ["gst for instagram sellers", "gst registration for instagram business", "gst on whatsapp orders", "do instagram sellers need gst"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-instagram-whatsapp-sales.webp"
    alt: "Poster-style cover: “Sold in the DMs” beside a chat where a customer asks for a kurta, pays by UPI, and the note says it is still a sale to invoice"
---

Some of Ananya’s customers never visit her website: they send a DM on Instagram or a WhatsApp message, pay by UPI, and wait for the parcel. GST for Instagram sellers works exactly like GST on a website sale, and the trouble starts when those orders never reach Shopify, so they never reach the invoice or the GST report either.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Her Instagram posts bring in a steady trickle of direct messages: “Is the indigo kurta in size M?” She replies, sends her UPI ID, and ships once the money lands. A few regulars do the same on WhatsApp. In November, her part-time bookkeeper matched the bank statement against the month’s GST reports and found a dozen UPI credits with no invoice behind them.

Ananya assumed small chat orders were somehow different. She needed to know whether these sales carry GST, whether they need invoices, and how to stop them slipping past her books.

## Is an Instagram or WhatsApp order a normal sale for GST?

Yes. GST taxes the supply of goods, not the app the customer used. A kurta sold through a DM carries the same rate and place-of-supply rules as one sold at checkout.

[Section 31 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) requires a registered seller to issue a tax invoice before or at the time the goods are removed for supply, where the supply involves movement of goods. For Ananya, the invoice must exist before the parcel leaves her godown.

UPI, bank transfer or cash on delivery: the payment method doesn’t change the tax.

## What must the invoice for a DM order show?

The same fields as any other invoice, under [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html). The buyer details depend on who’s buying:

| Buyer | Buyer details on the invoice |
| --- | --- |
| Registered business (B2B) | Name, address and GSTIN |
| Unregistered buyer, taxable value ₹50,000 or more | Name, address, delivery address, and the State name and code |
| Unregistered buyer, under ₹50,000 | Those details only if the buyer asks |

Most of Ananya’s DM orders fall in the last row, but she still records the delivery State: for B2C sales it decides CGST plus SGST versus IGST. Our guide to [CGST, SGST and IGST](/blog/cgst-sgst-igst-explained) covers how the delivery address sets the place of supply, and [GST invoice format](/blog/gst-invoice-format) lists every field.

Assume a 5% rate for illustration only; check your product’s rate on the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac).

Example: a customer in Mysuru, Karnataka, orders a kurta by DM for a taxable value of ₹2,000. It’s an intra-State sale, so the invoice shows CGST of ₹50 and SGST of ₹50, ₹100 in all.

Example: a customer in Chennai, Tamil Nadu, orders the same kurta on WhatsApp. It’s an inter-State sale, so the invoice shows IGST of ₹100. The customer pays ₹2,100 either way.

## Do Instagram sellers need GST registration?

Ananya is already registered, but many Instagram-first sellers aren’t. Here are the rules.

**The turnover threshold.** [Section 22 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section22_v1.00.html) requires registration once aggregate turnover in a financial year exceeds ₹20 lakh (₹10 lakh in some special category States). For sellers of goods only, [Notification 10/2019–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-10-central-tax-english-2019.pdf) raises the exemption to ₹40 lakh, except for:

- anyone who must register under Section 24;
- sellers of ice cream, pan masala and tobacco;
- intra-State supplies in the States the notification lists. Karnataka isn’t one of them.

**Shipping to another State.** [Section 24(i)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section24_v1.00.html) requires anyone making an inter-State taxable supply to register, whatever their turnover. If an Instagram seller in Bengaluru posts one kurta to Chennai, the ₹40 lakh threshold no longer protects them. Most Instagram brands ship nationwide, so most need a GSTIN from the start.

**The marketplace relief doesn’t fit DM sales.** [Notification 34/2023–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/gst-ct-34-2023.pdf) lets small goods sellers skip registration from October 1, 2023, using an enrolment number instead. The conditions are narrow:

- they must sell through an e-commerce operator that’s required to collect tax at source under Section 52;
- they must stay within one State, with no inter-State supplies.

[Section 52](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section52_v1.00.html) only bites where the operator collects the payment for the supply. When a customer pays the seller directly by UPI after a DM, the platform doesn’t collect anything. So this relief doesn’t appear to cover chat-and-UPI sales. Check your own setup with your CA. The [TCS guide](/blog/tcs-tds-under-gst-sellers) explains how marketplace collection works, and [GST registration for online sellers](/blog/gst-registration-online-sellers) walks through applying.

## Where did Ananya’s missing sales go wrong?

Leaving out her chat orders caused three problems:

- **No invoice was issued**, even though Section 31 requires one before dispatch.
- **Her GSTR-1 was short.** [Section 37](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section37_v1.00.html) requires the details of all outward supplies made in the tax period, not just the ones her reports happened to show.
- **Tax wasn’t paid on them.** Her GSTR-3B liability was understated by the GST on those sales.

Her CA now has to add the missed sales to a later return. Our guide to [fixing a mistake in GSTR-1 after filing](/blog/amend-gstr-1-gstr-1a) covers how; ask your CA about interest on the tax paid late. The lasting fix is to make sure every chat order becomes a Shopify order before it ships.

## How Ananya handles it on Shopify

Shopify’s [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says Shopify doesn’t create a GST-compliant bill or file your returns. An invoice app can only see orders that exist in Shopify, so the first job is getting chat sales in.

**Draft orders for DM sales.** Shopify’s help center describes draft orders as a way to [process orders for phone, in-person or email sales](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders). Ananya now does this for every DM:

1. In Shopify admin, go to **Orders** > **Drafts** and click **Create order**. Add the products and the customer with their shipping address. By [Shopify’s description](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft), draft orders include taxes based on the store’s tax settings and the customer’s shipping address.
2. Once the UPI payment arrives, [mark it as paid](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/get-paid). Open the draft and, in the **Payment** section, click **Collect payment**, then **Mark as paid**, check the **Amount received**, and click **Create order**.

The draft becomes a regular order on the Orders page, and the customer gets an order confirmation email. She ships only after that.

**Instagram Shopping.** Shopify’s **Facebook and Instagram by Meta** channel syncs products to a catalog for Facebook Shop and Instagram Shopping, for eligible stores in countries Meta supports. Shopify’s [setup guide](https://help.shopify.com/en/manual/online-sales-channels/social-commerce/facebook-instagram-by-meta/setup) says customers are now redirected to the online store to complete their purchase. So those orders reach Shopify like any website order; only DM-and-UPI sales need a draft.

**Invoices and reports.** [GST Pro](https://apps.shopify.com/gst-invoice-pro) creates a GST invoice for every Shopify order, with CGST+SGST or IGST split by place of supply. Its docs don’t specifically mention orders created from drafts, so Ananya placed a test DM order and confirmed the invoice appeared before relying on it. Do the same with your invoice app. Other settings she checked:

- **Custom items:** if she types an item into a draft rather than picking a product, it has no product record. It falls back to 18% unless she sets a default under **Products & HSN** > **Collection Rules** > **Apply Default HSN** > **Pick default HSN**. For one order, **Edit HSN & GST** on the print page changes it ([default HSN and custom items](https://docs.gstproindia.com/docs/default-hsn-and-custom-items-18e579d4-185a-45b7-91ec-248fee02ad7b)). Products get their rate from their HSN code ([setup guide](/blog/gst-pro-hsn-codes-gst-rates)). On the earlier version (V1), where the menu shows **Products**, the **Default GST Rate** under **Settings** > **Taxes** covers custom items.
- **Boutiques ordering on WhatsApp:** for a wholesale buyer with a GSTIN, she uses **Add B2B Customer** under **Customers** in GST Pro to add the GSTIN and company name ([collecting buyer GSTIN](/blog/gst-pro-collect-gstin-b2b)).
- **Invoices on WhatsApp:** GST Pro invoice PDFs can go to customers on WhatsApp through **Wavy**, a WhatsApp automation app. We don’t build Wavy; GST Pro is ours. Wavy can attach the tax invoice, credit note, estimate or packing slip ([sending GST Pro invoices with Wavy](/blog/wavy-gst-pro-invoices-whatsapp)).
- **Monthly check:** her bookkeeper exports the **GSTR-1 Full Report** from **Reports & Filing** (on V1, the **GSTR 1 Full Report and Summary** under **Reports**) and matches order totals against UPI credits. See [reconciling Shopify sales with GSTR-1](/blog/reconcile-shopify-gstr1-excel).

If you sell through chats too, the rule is simple: no parcel leaves until the sale is a Shopify order.

## Good to know

- **Sales at your counter:** in-person pop-up sales belong in Shopify POS, not a notebook. See [GST billing for a retail shop with Shopify POS](/blog/gst-billing-software-shopify-pos).
- **Cash on delivery for DM orders:** the invoice is still due at dispatch, not when your courier remits the cash.
- **Facebook and Instagram orders:** Shopify’s [channel page](https://help.shopify.com/en/manual/online-sales-channels/facebook-instagram-by-meta) says you’re responsible for the tax on orders from Facebook and Instagram, so check your Shopify tax settings cover them.
- **Larger B2C invoices:** inter-State B2C invoices above a threshold go in a different GSTR-1 table. See [B2CL vs B2CS](/blog/b2cl-b2cs-gstr1-shopify).

For phone and counter sales, see [offline orders in Shopify with a GST invoice](/blog/offline-b2b-orders-shopify-gst-invoice).

## FAQ

### Do I have to charge GST on orders taken through Instagram DMs?

Yes, if you’re registered. A DM order is an ordinary sale of goods, taxed at the same rate as the same product on your website.

### Do Instagram sellers need GST registration below ₹40 lakh?

If you ship to customers in other States, yes: Section 24(i) requires registration for any inter-State taxable supply, whatever the turnover. The ₹40 lakh exemption only helps goods sellers who sell within their own State (and outside the listed States).

### Does paying by UPI change the GST?

No. The tax depends on the goods and the place of supply, not the payment method.

### Can I invoice WhatsApp orders at the end of the month?

No. For goods that are shipped, Section 31 requires the invoice before or at the time the goods are removed.

### How do I get WhatsApp orders into Shopify?

Create a draft order, mark it as paid when the payment arrives, and it becomes a regular order your invoice app can pick up.

**Related:** [GST Registration for Online Sellers: Documents and Fees](/blog/gst-registration-online-sellers) · [TCS and TDS Under GST: What Online Sellers Should Know](/blog/tcs-tds-under-gst-sellers) · [Reconcile Shopify Sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel).
