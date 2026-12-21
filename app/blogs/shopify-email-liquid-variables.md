---
title: "Liquid Variables in Shopify Flow Emails"
description: "Part 6 of our Shopify Flow email series: use Liquid variables in FlowSend templates for order, customer and shop data, with loops, fallbacks and a live preview."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "Liquid", "Tutorial"]
keywords: ["shopify email notification variables", "shopify liquid email template", "shopify order confirmation email template code", "FlowSend Liquid variables"]
readingTime: "5 min read"
cover:
    url: "/blog/shopify-email-liquid-variables.webp"
    alt: "Poster-style cover: “Personal, at scale” in ochre beside Liquid variables order.name, customer.firstName and order.totalPrice."
---

People searching for Shopify email notification variables usually want one thing: an email that greets the customer by name and lists what they actually bought. In Shopify Flow emails sent with FlowSend, that data comes in through Liquid, filled from the workflow that runs the action. This part covers the variables FlowSend documents, loops, conditions and how to check the result before it goes out.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 6 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 5](/blog/shopify-custom-order-confirmation-email), Leah built a branded order email in FlowSend and gave it a different job from Shopify’s own confirmation, which most stores can’t turn off.

Some of her orders come in without a first name, and she didn’t want an email that opens with “Hi ,”. She also wanted bigger orders, like a wallet, a belt and two bags, to warn the customer that packing takes a little longer.

She decided to open her template in the HTML editor and use Liquid for both.

## Why it matters

A template is the same for every order. Liquid is what makes each copy personal: the order number, the customer’s name, every line item and the total. Get it right once and every email from that workflow carries the right details.

## When to use it

- **You want order, customer or shop data in the email:** Liquid, covered here.
- **You’d rather design without code:** the Rich or Visual editor ([part 5](/blog/shopify-custom-order-confirmation-email)).
- **Each customer needs their own file,** like an invoice: dynamic attachments ([part 7](/blog/shopify-email-invoice-attachment)).
- **Customers read different languages:** template translations ([part 10](/blog/shopify-email-customer-language)).

## How Liquid works in FlowSend templates

FlowSend templates use Liquid, and the variables come from the Shopify Flow workflow that runs the action. Double curly braces print a value, such as `{{ order.name }}`. Tags in `{% %}` run loops and conditions.

The exact variables depend on the Flow trigger. Order triggers give you order, customer and line-item data. To see the full list for your template, open the **Variables** tab in the template editor.

## Common Shopify Flow email variables

These are the examples FlowSend lists:

| Variable | Example output |
| --- | --- |
| `{{ order.name }}` | #1042 |
| `{{ customer.firstName }}` | Sarah |
| `{{ shop.name }}` | Your Store |
| `{{ order.totalPrice }}` | 124.00 |

Other FlowSend pages use a few more: `{{ order.email }}` and `{{ customer.email }}` as recipients, `{{ item.title }}` and `{{ item.quantity }}` inside a line-item loop, and `{{ order.status_url }}` in a QR code block.

![FlowSend’s HTML template editor with Liquid variables on the left and a live email preview on the right](/blog/flowsend/liquid-template.webp)

*Image: FlowSend App Store listing.*

## How to loop over line items

Use a `for` loop to repeat a block for each product in the order:

```liquid
{% for item in order.lineItems %}
  <p>{{ item.title }} × {{ item.quantity }}</p>
{% endfor %}
```

## Fallbacks and conditions

The docs give three Liquid tips:

| Tip | How |
| --- | --- |
| **Fallbacks** | The `default` filter prints a stand-in, such as “there”, when the value is empty |
| **Conditions** | Wrap optional content in `{% if %}` … `{% endif %}` so it only shows when it applies |
| **Inline styles** | Many email clients ignore `<style>` blocks, so put styles on each element |

FlowSend’s full example template combines them. A trimmed version:

```liquid
<h1>Hi {{ customer.firstName | default: "there" }},</h1>
<p>Thanks for shopping with {{ shop.name }}. Here's a summary of order {{ order.name }}.</p>
{% for item in order.lineItems %}
  <p>{{ item.title }} × {{ item.quantity }}</p>
{% endfor %}
<p><strong>Total:</strong> {{ order.totalPrice }}</p>
{% if order.lineItems.size > 3 %}
  <p>Large orders can take an extra day to pack. We'll email you when it ships.</p>
{% endif %}
```

## How to build a Shopify Liquid email template in FlowSend

1. Open **Email Templates** and select **Create template**, or pick an email from the **Library**.
2. Under **Editor mode**, choose the **HTML editor**.
3. Write or paste your HTML and Liquid.
4. Open the **Variables** tab to check which variables your trigger provides.
5. Select **Preview**. Switch between desktop, mobile and dark mode, and change the sample data.
6. Review anything the checks flag, then save.

Every save keeps a version, up to the last 30. In the HTML editor, open **Saved versions** and select **Restore this version** to go back.

## Flow variables in the action

Liquid isn’t only for the email body. In the FlowSend action, **To**, **CC**, **BCC** and **Reply-To** accept Flow variables, so the address fills in each time the workflow runs:

| Send to | What to put in **To** |
| --- | --- |
| The customer on the order | `{{ order.email }}` |
| The customer, from a customer trigger | `{{ customer.email }}` |
| A supplier, sales rep or location manager | An address stored in a metafield, inserted with Flow’s **Add variable** picker |
| A fixed team plus the customer | Fixed addresses and variables together, separated by commas |

The docs recommend inserting variables with the **Add variable** button rather than typing them, so Flow checks the path for your trigger.

## Good to know

- **A blank variable** means the value is empty or not available for your trigger. Check the **Variables** tab and add a `default` fallback.
- **Some orders have no email,** such as phone-only or POS orders. Add a Flow condition that checks the email isn’t empty before the action.
- **`{{ order.email }}` is the email on the order,** which can differ from the customer’s account email.
- **Keep Liquid exactly as it is** when you translate a template into other languages.
- **The delivery logs show each recipient,** so you can confirm a variable resolved to the address you expected.

## How Leah uses it now

Leah’s confirmation now opens with `{{ customer.firstName | default: "there" }}`, lists each item in a loop and shows the packing note only when an order has more than three line items. Next, her wholesale boutiques wanted their invoice PDFs by email, which is part 7.

## FAQ

### Which Liquid variables can I use in Shopify Flow emails?

It depends on the Flow trigger. Order triggers give you order, customer and line-item data; open the **Variables** tab in FlowSend’s template editor for the full list.

### How do I show a fallback when a Liquid value is empty?

Use the `default` filter, for example `{{ customer.firstName | default: "there" }}`.

### How do I list every product in a Shopify order email?

Loop with `{% for item in order.lineItems %}` … `{% endfor %}` and print `{{ item.title }}` and `{{ item.quantity }}` inside it.

### Why does my Liquid variable print blank?

The value is empty or isn’t available for your trigger. Check the **Variables** tab and add a fallback.

### Can I email the customer on the order with a variable?

Yes. In the FlowSend action, put `{{ order.email }}` in **To**. Flow’s built-in “Send internal email” doesn’t accept variables there.

**Next:** [Attach an Invoice PDF to Shopify Emails](/blog/shopify-email-invoice-attachment).
