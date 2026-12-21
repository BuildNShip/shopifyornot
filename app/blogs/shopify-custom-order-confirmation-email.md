---
title: "Custom Shopify Order Confirmation Email via Flow"
description: "Part 5 of our Shopify Flow email series: build a branded Shopify order confirmation email in FlowSend, send it from Flow, and avoid sending customers two."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "Order Confirmation", "Tutorial"]
keywords: ["shopify order confirmation email", "shopify order confirmation email template", "customize shopify email notifications", "FlowSend order confirmation"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-custom-order-confirmation-email.webp"
    alt: "Poster-style cover: “Your brand on every order” in burgundy beside a branded order confirmation email for order #1042."
---

The Shopify order confirmation email is the one message every customer opens, and it’s usually the least branded thing a store sends. FlowSend lets you build the confirmation as your own template and send it from a Flow workflow, from your own domain. There’s one catch: on most plans, [Shopify’s own confirmation can’t be turned off](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications), so this part covers how to stop the two from saying the same thing.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026, and Shopify’s notification rules on December 21, 2026.** This is part 5 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 4](/blog/shopify-smtp-provider-comparison), Leah compared SMTP providers and decided to stay on Google Workspace for now.

Her order confirmations still came from Shopify. She wanted them to look like Fernhill, with her logo and a line about caring for new leather, and to come from her own address like her other emails. Her worry was a customer buying a $180 bag and getting two confirmations.

She decided to build the email in FlowSend and test it on herself, then find out what she could do about Shopify’s.

## Why it matters

FlowSend’s docs say Shopify always sends its own notifications from Shopify’s mail servers. To send a confirmation through your own provider and domain, you send it from Flow. FlowSend’s docs also say to turn off the Shopify notification it replaces, but Shopify’s Help Center says [most customer notifications can’t be deactivated](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications) and gives the order confirmation as an example. On most plans, customers will get both, so the two emails need different jobs.

## When to use it

- **You want a branded confirmation from your own domain:** this part.
- **You want order data such as line items or a fallback name in the email:** [part 6](/blog/shopify-email-liquid-variables) goes deeper on Liquid.
- **You want an invoice PDF attached:** [part 7](/blog/shopify-email-invoice-attachment).
- **You want the confirmation in Spanish for some customers:** [part 10](/blog/shopify-email-customer-language).

## How to build a Shopify order confirmation email template

Open **Email Templates**. You have two starting points.

**From the Library.** Open **Email Templates › Library**, which has more than 40 ready-made emails. FlowSend says each is designed and tested, so you change the wording and branding rather than start from blank.

**From scratch.** Select **Create template** and pick an editor under **Editor mode**:

| Editor | Best for | How it works | Plans |
| --- | --- | --- | --- |
| **Rich editor** | Branded, designed emails | Design freely on a canvas; click or drag elements anywhere | Advanced and Enterprise |
| **Visual editor** | Quick, consistent emails | Add, reorder and style ready-made blocks | Every plan |
| **HTML editor** | Full control and custom Liquid | Write your own HTML and Liquid, with formatting, commands, issue checks and a live preview | Every plan |

The Rich editor can also pull in products from your store and save a section as a synced block, so one edit updates every template that uses it.

![FlowSend’s HTML template editor with Liquid code and a live email preview](/blog/flowsend/liquid-template.webp)

*Image: FlowSend App Store listing.*

### A starter confirmation in the HTML editor

FlowSend’s guide to sending email from Flow includes this order confirmation:

```liquid
Subject: Order {{ order.name }} is confirmed

<h1>Hi {{ customer.firstName | default: "there" }},</h1>
<p>Thanks for shopping with {{ shop.name }}. Order {{ order.name }} is confirmed.</p>
{% for item in order.lineItems %}
  <p>{{ item.title }} × {{ item.quantity }}</p>
{% endfor %}
<p><strong>Total:</strong> {{ order.totalPrice }}</p>
```

The `default` filter prints “there” when the first name is empty. The variables available depend on the Flow trigger; the **Variables** tab in the template editor shows the full list.

## How to preview the email

Open the template and select **Preview**:

1. Switch between desktop, mobile and dark mode.
2. Change the sample data and the language the email renders with.
3. Check how the subject and preheader look in an inbox list.
4. Review anything the checks flag before you activate the template.

Every save keeps a version, up to the last 30, so you can restore an earlier one from **Version history** (in the HTML editor, **Saved versions**).

## How to send the confirmation from Shopify Flow

**Option 1: the ready-made Flow template.** Open **Shopify Flow › Templates**, search for FlowSend and pick **Order confirmation**. It turns on the complete workflow in a few clicks. There are also variants with an invoice PDF attached, BCC to accounting, and CC to your fulfillment team.

**Option 2: build it yourself.** FlowSend’s guide lays it out as:

| Step | Setting |
| --- | --- |
| 1. Trigger | **Order paid** (or **Order created**) |
| 2. Condition | Order email is not empty, which skips phone-only and POS orders |
| 3. Action | **Send Transactional Email**, To `{{ order.email }}`, template **Order confirmation** |

Insert variables with the **Add variable** button rather than typing them, so Flow checks the path for your trigger. Turn the workflow on, place a test order and check **Email Delivery Logs**.

## What to do about Shopify’s own order confirmation

FlowSend’s provider guides say to turn off the Shopify notification you replace. For the order confirmation, that’s only possible on **Shopify Plus**, where the [store owner can ask Shopify Support](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications) to turn off specific notifications.

On every other plan, pick one of these:

- **Brand Shopify’s email instead.** Go to **Settings > Notifications > Customer notifications > Order confirmation** and edit it there. If your logo and wording are all you need, you don’t need a second email.
- **Give the Flow email a different job.** FlowSend’s docs suggest adding something Shopify’s email doesn’t have, such as an invoice PDF or care tips. Change the subject too, so it doesn’t look like a second confirmation.
- **Send the Flow email to your team** and leave the customer with Shopify’s.

For the other messages an order can trigger, see [duplicate order messages](/blog/too-many-order-notifications-shopify).

## Good to know

- **Templates made before FlowSend 2.0 keep working** and keep sending as before.
- **A version made in a different editor can’t be restored** into the current one.
- **Inline styles are safer.** The Liquid docs note that many email clients ignore `<style>` blocks, so put styles on each element.
- **QR codes:** the Rich and Visual editors have a QR code block, and Liquid such as `{{ order.status_url }}` gives each customer their own code.
- **Sidekick can draft it.** Ask Shopify Sidekick to create or change a FlowSend template; nothing is saved until you review it and select **Save**.

## How Leah uses it now

Leah started from a Library template in the Visual editor, added her logo and a two-line leather care note, and checked it in dark mode. She turned on the ready-made **Order confirmation** Flow template, placed a test order and got two confirmations. She isn’t on Plus, so she put her logo on Shopify’s email and turned hers into a leather care email with its own subject line. Next she wanted more order detail in her emails, which meant learning Liquid properly in part 6.

## FAQ

### Can I customize the Shopify order confirmation email template?

FlowSend lets you build your own confirmation in the Rich, Visual or HTML editor and send it from Flow, from your own domain, instead of Shopify’s.

### Why are customers getting two Shopify order confirmation emails?

FlowSend doesn’t replace Shopify’s notifications, so Shopify still sends its own, and on most plans you can’t turn that off. Give your Flow email a different subject and purpose. On Shopify Plus, the store owner can ask Shopify Support to turn off specific notifications.

### Which FlowSend plan has the Rich editor?

Advanced and Enterprise. The Visual and HTML editors are on every plan.

### Which Flow trigger should send the order confirmation?

FlowSend’s guide uses **Order paid** with a condition that the order email isn’t empty; its other examples use **Order created**.

### Can I preview the confirmation on mobile and in dark mode?

Yes. **Preview** switches between desktop, mobile and dark mode, with sample data and any language.

**Next:** [Liquid Variables in Shopify Flow Emails](/blog/shopify-email-liquid-variables).
