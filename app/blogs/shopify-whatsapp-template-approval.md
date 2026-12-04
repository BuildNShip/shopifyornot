---
title: "How to Prepare WhatsApp Templates for Approval on Shopify"
description: "Draft WhatsApp templates around one Shopify workflow, pick the right purpose, test variable values, and handle rejections before sending."
date: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Tips & Tricks"
tags: ["WhatsApp Templates", "Shopify Messaging", "WhatsApp Automation"]
cover:
    url: "/blog/shopify-whatsapp-template-approval.webp"
    alt: "A message card marked with a green check beside a phone and pencil."
---

Start with the Shopify event that makes the message useful. An existing order’s shipping update and a sale announcement should be separate templates. Mixing the two makes it harder to match the message to its intended use and to select an eligible audience.

## Prepare one template from event to approval

1. **Write down the trigger and purpose.** For a shipment, use an event that gives you verified tracking information. For a promotion, use a marketing workflow with an eligible audience. Meta describes utility messages as specific or requested updates, such as delivery notifications. [Meta’s message category guide](https://whatsappbusiness.com/products/platform-pricing/)
2. **Use only the variables the customer needs.** Give each variable a convincing test value, such as an order reference or a tracking URL. Keep internal IDs and sensitive information out of both the template and the sample values.
3. **Submit through the tool that will send it.** If you use Shopify Messaging for marketing, create the campaign with its supported template options and wait for Meta’s approval before sending a test or scheduling. For an order workflow in another app, confirm that it supports the relevant message category and trigger. [Shopify WhatsApp campaigns](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/create-campaigns)
4. **Test with realistic data.** Use an eligible internal contact. Check the displayed name, language, buttons and links, then run a case with missing data. Fail the send before it goes out if the template would contain an empty order number or unusable link.

**Example order update**

> Hi {first name}, tracking for order {order number} from {store name} is available here: {tracking link}. Reply if you need help with this delivery.

If Meta rejects or pauses a template, review the reason and purpose, correct the wording or category, and recheck approval before sending. An approved template doesn’t replace recipient permission. [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) · [Shopify’s deliverability guide](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/deliverability)

## FAQs

### When does my business need an approved template?
On the WhatsApp Business Platform, business-initiated conversations require approved templates. Outside the customer-service window, only approved templates can be sent. [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/)

### Can I put a coupon in an order-tracking template?
Keep the tracking update focused on the existing order. Route the coupon through a separate marketing template and eligible audience.

### Does a test message prove my workflow is ready?
It proves one combination of recipient, content, and data worked. Also test missing fields, an opted-out contact, and the real storefront event.
