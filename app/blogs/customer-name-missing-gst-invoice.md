---
title: "Customer Name or Address Missing on a GST Invoice"
description: "Customer name missing on your invoice, or the same address printed twice? See when GST needs the buyer’s details, then fix the order or the template and reprint."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GST Invoice", "Customer Details", "Troubleshooting"]
keywords: ["customer name missing on invoice", "billing address missing on gst invoice", "shipping address not showing on invoice", "buyer address on gst invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/customer-name-missing-gst-invoice.webp"
    alt: "Poster reading “No name on the invoice?” beside a checklist: name – missing; billing – check; shipping – check; then – print again"
---

With a customer name missing on an invoice, either the Shopify order has no customer details saved, or the invoice template is hiding them. Open the order first: if the name or address isn’t there, fix the order, and if it is, fix the template. Then print the invoice again.

This guide is about the buyer’s details. If your own company name or GSTIN is blank, see [company name or GSTIN missing on your GST invoice](/blog/company-name-gstin-missing-invoice).

The template steps use [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/), the Shopify Help Center and [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

A homestay owner walked into Ananya Rao’s Saanjh Cotton Co. studio in Bengaluru and bought bed linen for every room, ₹58,000 before GST. Her helper rang it up on Shopify POS without adding a customer. The invoice printed with an empty space under “Bill to”.

The same week, an online shopper asked why their invoice showed one address twice. Ananya had two opposite problems: too little on one invoice, too much on the other.

## Does a GST invoice need the customer’s name?

It depends on who the buyer is and how big the order is. Rule 46 sets it out in clauses (d), (e) and (f):

| Buyer | What the invoice must show |
| --- | --- |
| Registered, any amount | Name, address and GSTIN (or UIN) |
| Not registered, taxable value of ₹50,000 or more | Name, address, delivery address, State name and State code |
| Not registered, below ₹50,000 | The same details, if the buyer asks for them |

So a blank name on a ₹900 counter sale isn’t the same problem as one on Ananya’s ₹58,000 bill. The limit looks at **taxable value**, not the total with GST.

The rule also asks for the State’s name on inter-State sales, so keep an address on every shipped order.

## Customer name missing on the invoice: find the cause

Open the order in Shopify and compare it with the invoice.

| What you see | Likely cause | Where to fix it |
| --- | --- | --- |
| Name and address blank on the order too | A POS or manual order with no customer | The order |
| Only a last name | Checkout doesn’t require a first name | **Settings > Checkout** |
| Billing details, but no delivery address | Nothing in the cart required shipping | GST Pro’s address setting |
| Address on the order, not on the invoice | A line or block is hidden | The template |
| Same address twice | Billing and shipping are the same | The template, if you want to change it |
| Company name or GSTIN blank | The buyer never entered it | GST Pro **Customers** |

## Fix the order in Shopify

### The order has no customer (POS)

Shopify lets you [add a customer to an existing POS order](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/order-management/update-orders). In the POS app, open **Orders**, open the order, and add an existing customer or create a new one. Make sure the customer’s profile has an address, because the next step in GST Pro uses it.

### The delivery address is wrong or incomplete

You can [edit the shipping address](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/customer-details) after an order is placed:

1. In **Orders**, open the order.
2. In the **Shipping address** or **Shipping and billing address** section, open the menu and click **Edit shipping address**.
3. Correct the name and address, and click **Save**.

If the State changes, check the tax. Shopify can recalculate tax on an unfulfilled order, and your invoice may move between CGST + SGST and IGST.

### The billing address is wrong

Here’s the limit: Shopify says you **can’t edit the billing address** once an order is placed. You can edit it on a [draft order](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft), so check it there before you turn a phone or WhatsApp order into a real one.

If the parcel hasn’t left, one way out is to cancel the order and create it again. If the invoice is already with the buyer, ask your CA how to correct it.

## Fix the template in GST Pro

### Turn on the hidden block or line

1. Go to **Templates**, open the **Invoice** tab and click **Customize** on the active template.
2. Open **Address**. You’ll see **Supplier Details**, **Billing Details** and **Shipping Details**.
3. Turn on the block, then the lines inside it, such as name, address, phone and email.
4. Check the problem order in the preview, and click **Save**.

Billing and shipping have [separate settings](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa), so turning a line on in one doesn’t turn it on in the other.

### Fill a blank address from another one

GST Pro has two settings for this, in different places:

| Setting | Where | What it does |
| --- | --- | --- |
| **Fallback to available addresses** | Template: **Customize → Address** | If an order has no billing or shipping address, prints another one on file, such as the customer’s default address. Its docs suggest it for POS orders |
| **Use billing address as shipping address** | **Settings → Addresses** | If an order has no shipping address, fills the shipping details from billing. Meant for services, digital goods and similar |

Neither helps when the order has no customer and no address at all.

### The same address prints twice

This is normal when someone ships to their own home. You can leave it: it isn’t wrong.

Be careful about hiding **Shipping Details** to tidy it up. The template applies to every order, so gifts and orders with a separate delivery address would lose it too. On a paid plan, you can ask [GST Pro AI](/blog/gst-pro-ai-invoice-template) instead: “Show the shipping address block only when it’s different from the billing address.” Then check the preview with one order of each kind before you save.

## The company name is missing

That comes from the order or the customer record. Go to **Customers → Add B2B Customer**, choose the customer, and enter the **GST number** and **Company name**. GST Pro’s docs say this applies to [existing orders as well as new ones](https://docs.gstproindia.com/docs/add-a-b2b-customer-manually-9c90a820-dbcf-418f-8ce8-6fd8ac61a97b), so you can reprint the old invoice.

## Stop it happening again

- **Ask for the full name.** In **Settings > Checkout**, under **Customer information**, choose **Require first and last name**. Shopify’s other option, **Only require last name**, makes the first name optional, and it covers the billing form too.
- **Check the product type.** If nothing in the cart requires shipping, [checkout skips the shipping address](https://help.shopify.com/en/manual/checkout-settings/checkout-form-options) and collects billing details only.
- **Don’t rely on the checkout company field.** Shopify says orders paid with Shop Pay might not include a company name, even when you mark it as required.
- **Give counter staff one rule.** Add the customer before payment on large sales, and whenever the buyer has a GSTIN or asks for their name on the bill. Our [Shopify POS guide](/blog/gst-invoice-shopify-pos) has the steps.

## Why a missing address can also change the tax

GST Pro uses the address to choose the tax split. [Its docs say](https://docs.gstproindia.com/docs/an-invoice-shows-the-wrong-gst-or-a-missing-hsn-305d1ca2-e210-4cad-8f44-3405bb2984ae) that a POS order with no address counts as a sale in your own State, so it gets CGST + SGST. An online order with no shipping, billing or customer address is treated as inter-State and shows IGST.

So after you add an address, read the tax lines again. If you’ve already reported the sale, ask your CA before you change it.

## How Ananya handles it now

She called the homestay owner for their full name and address, added them as a customer on the POS order, and turned on **Fallback to available addresses**. The reprinted invoice showed both, with the right State.

She left the double address on online invoices alone. Her counter now has a small card: *“₹50,000 or more before GST? Name and address first, payment second.”*

## FAQ

### Is an invoice without a customer name valid?

Rule 46 asks for the name and address of every registered buyer, and of unregistered buyers when the taxable value is ₹50,000 or more. Below that, they’re needed if the buyer asks. Ask your CA about invoices already issued without them.

### Can I change the customer name on an old Shopify order?

You can edit the shipping address, contact details and linked customer. Shopify doesn’t let you edit the billing address after the order is placed.

### Why does my invoice show the same address twice?

The billing and shipping addresses on the order are the same, and the template prints both blocks.

### Why is there no shipping address on my order?

Usually because nothing in the cart required shipping, so checkout only collected billing details, or because it’s a POS sale.

### Will the corrected name show on the old invoice?

Yes, when you print or download it again, because GST Pro’s invoice reflects the order as it is now. Copies you’ve already sent don’t change.

**Related:** [Company Name or GSTIN Missing on Your GST Invoice](/blog/company-name-gstin-missing-invoice) · [Shopify POS GST Invoice: Add a GSTIN and Print](/blog/gst-invoice-shopify-pos) · [Foreign Billing Address, Indian Delivery: Which GST?](/blog/foreign-billing-address-indian-delivery-gst) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format)
