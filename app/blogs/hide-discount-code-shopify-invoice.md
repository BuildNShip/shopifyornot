---
title: "Hide the Discount Code on a Shopify Invoice or Slip"
description: "Hide the discount code on an invoice, packing slip or order email in Shopify, but keep the amount. Liquid you can copy, a masked version, and Pixi steps."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Discount Codes", "Invoices", "Packing Slips", "Liquid"]
keywords: ["hide discount code on invoice", "remove discount code from shopify invoice", "shopify packing slip discount code", "shopify order confirmation discount code"]
readingTime: "7 min read"
cover:
    url: "/blog/hide-discount-code-shopify-invoice.webp"
    alt: "Poster reading “Hide the discount code” beside a checklist: code – hidden; amount – minus $12; slip – check; email – check"
---

To hide the discount code on an invoice, edit the template so it prints the word “Discount” where the code’s name appears now. Leave the amount alone, or the invoice won’t add up. In Shopify’s own templates that’s one small Liquid change, and in an app like Pixi it’s a prompt or a code edit.

Each document has its own template, so fixing the invoice doesn’t fix the packing slip or the emails. This guide covers all three.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and shopify.dev on December 21, 2026.** We haven’t run the code samples on a live store. Test them on one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha gave her staff a code, TEAM40, for 40% off candles. One of them ordered a set for a friend’s birthday and had it sent straight there, with the invoice in the box.

The friend saw “TEAM40 −₹800” on the page, tried the code, and it worked. A week later it had been used by eleven people who had never met Nisha.

## Who actually sees the code?

The buyer who typed the code already knows it. The leak comes from everyone else who sees the document:

- the person who receives a gift
- a colleague or office manager who opens the parcel
- anyone who sees a photo of the invoice or unboxing online
- a buyer who came through a discount link and never typed the code

If your codes are public anyway, such as WELCOME10, you can skip this.

## Where the code can show up

| Document | Does it print the code? | Where to change it |
| --- | --- | --- |
| Shopify invoice document | Shopify’s sample code prints the discount’s title, which can be the code | **Settings → Shipping and delivery → Documents** |
| Shopify packing slip | Shopify lists no discount or price variables for it | Check it anyway if someone customized it |
| Shopify emails | Shopify’s sample code prints the title beside the amount | **Settings → Notifications** |
| Pixi documents | Depends on the design | **Templates → Customize** |

Shopify calls this value the discount’s [title](https://shopify.dev/docs/api/liquid/objects/discount_application), “the customer-facing name of the discount”. For a code discount, it’s the code itself. For an automatic discount, it’s the title you typed when you made it. That’s why hiding every title isn’t always right: “Winter sale” is useful to a customer, and TEAM40 isn’t.

## Hide the discount code on a Shopify invoice

These steps are for the [order document templates](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates) in your Shopify admin.

1. Go to **Settings → Shipping and delivery**.
2. Under **Documents**, click your invoice template.
3. Click **Duplicate** first, so you keep a copy that works.
4. In the code, search for `discount_application.title`. It may appear twice: once for whole-order discounts and once inside the product list.
5. Replace each `{{ discount_application.title }}` with the code below.
6. Click **Preview**, choose an order that used a code, then click **Save**.

```liquid
{% if discount_application.type == "discount_code" %}Discount{% else %}{{ discount_application.title }}{% endif %}
```

Codes now print as “Discount”, and automatic discounts keep their names.

In the product list, the variable may be longer: `discount_allocation.discount_application.title`. If so, use `discount_allocation.discount_application` in both places in the snippet.

Don’t touch the line that prints `total_allocated_amount` or `amount`. That’s the money.

### Show part of the code instead

Your support team may want a hint of which code was used. Liquid’s [slice filter](https://shopify.dev/docs/api/liquid/filters/slice) prints only the first letters:

```liquid
{{ discount_application.title | slice: 0, 2 }}•••
```

TEAM40 becomes TE•••. It’s no use for short codes. Two letters of VIP leave very little to guess, so print “Discount” for those.

## Remove the code from Shopify emails

The order confirmation is the email most likely to be forwarded. Shopify’s [notification variables page](https://help.shopify.com/en/manual/fulfillment/setup/notifications/email-variables) shows a sample line that prints as “SPRING5 (-$5.00)”.

1. Go to **Settings → Notifications** and click **Customer notifications**.
2. Click **Order confirmation**, then [**Edit code**](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customizing-notification-template).
3. Copy the whole code into a text file as a backup.
4. Find where the discount’s title is printed. The template may store it under another name, such as `discount_title`, before printing it.
5. Swap it for the same `if` code as above, keeping your template’s own variable names.
6. Click **Preview**, then **Send test email**, then **Save**.

Repeat for any other email that lists products, such as shipping confirmations and refunds. Shopify’s guides don’t describe a way to hide the code on the order status page, so place a test order and look at that page yourself.

## Hide the discount code in Pixi

### With Pixi AI

1. In Pixi, open **Templates** and click the template.
2. Click **Customize**, then the **Modify with AI** tab.
3. Type a request like this one:

> Never print the discount code. Where the code appears now, print the word “Discount”. Keep the discount amount, all prices and all totals exactly as they are.

4. Preview an order that used a code and one with an automatic discount. Save when both look right.

### With code

Open **Customize → Code editor**. Search the **Liquid** tab for `discountCode`, `discountCodes` or `.code`. These are Shopify’s [order fields](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order) for the codes used. Replace the one that’s printed with the word `Discount`, or mask it:

```liquid
{{ order.discountCode | slice: 0, 2 }}•••
```

Names can differ between designs, so use the one you find in your template. Wrap it in the same `if` condition the template already uses, or orders without a discount will print three dots.

Pixi AI needs the **Plus** plan, and so does printing any template with code changes. Do the same for each template you use: invoice, packing slip and gift form.

For gifts, a better answer is to leave the prices out as well. See [sending a slip without prices](/blog/shopify-gift-invoice-without-prices).

## Don’t hide the amount

If you delete the whole discount row, the products add up to one number and the total says another. If your discount row is already missing, read [discount not showing on invoice line items](/blog/pixi-discount-not-showing-on-invoice-line).

In India, there’s a tax reason too. [Section 15(3)(a) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html) leaves a discount given at the time of sale out of the taxable value only if it’s recorded in the invoice. The Act talks about the discount, not the code’s name. Check with your CA before you change a tax invoice.

If you print GST invoices with [GST Pro](https://apps.shopify.com/gst-invoice-pro), which we also build, its **Totals Order** setting can hide the discount line. Leave that line on. The docs don’t list a setting for hiding only the code, so if yours prints one, [ask GST Pro AI](https://docs.gstproindia.com/docs/edit-invoice-templates-with-gst-pro-ai-77e92962-1c90-451c-9517-7deae5ca3ac8) to print “Discount” instead.

## Limit the code too

Hiding the code slows a leak. Limits stop one from costing you much, so set these on any private code:

- **A cap on total uses**, close to the number of people it’s for.
- **One use per customer.**
- **Specific customers or a segment**, so a stranger’s attempt fails.
- **An end date.**

Our guide to [stopping code leaks](/blog/shopify-discount-code-leaks) goes through each one, with a plan for a code that’s already out.

You can also name private codes so they give nothing away. TEAM40 tells a stranger who it’s for and what it’s worth. A random code doesn’t.

## How Nisha handles it now

Nisha turned TEAM40 off and gave staff a new code that works only for a customer segment with their accounts in it. Then she changed three templates: the Pixi invoice, the packing slip and Shopify’s order confirmation. All three now say “Discount −₹800”.

Whenever she adds a template or a new design, she runs one test order with a private code and reads every document and email it produces.

## FAQ

### How do I remove the discount code from a Shopify packing slip?

Shopify lists no discount variables for its packing slip, so the default shouldn’t need it. If yours shows a code, it was customized or comes from an app. Edit that template and take the code out.

### Can I hide the code but still show the discount?

Yes. Change only the part that prints the title or code, and leave the amount.

### Does this change orders I’ve already sent?

No. A PDF or email that someone already has stays as it was. New prints use the new template.

### Will I still know which code was used?

Yes. Shopify still stores the codes used on the order. You’re changing what gets printed, not the order.

### Do I need an app to hide the code?

No, if you use Shopify’s own invoice and emails and are comfortable with a small code edit.

**Related:** [Stop Shopify Discount Codes Leaking to Coupon Sites](/blog/shopify-discount-code-leaks) · [Discount Not Showing on Invoice Line Items?](/blog/pixi-discount-not-showing-on-invoice-line) · [Gift Orders on Shopify: Send a Slip Without Prices](/blog/shopify-gift-invoice-without-prices) · [Prepaid Discount Missing From Your GST Invoice?](/blog/prepaid-discount-missing-gst-invoice)
