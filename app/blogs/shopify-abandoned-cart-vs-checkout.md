---
title: "Abandoned Cart vs Abandoned Checkout on Shopify"
description: "Shopify abandoned cart vs abandoned checkout: what Shopify can see at each stage, which automations exist, who receives them, and how to plan recovery messages."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Cart", "Checkout", "Email Marketing", "Store Economics"]
keywords: ["shopify abandoned cart", "abandoned checkout vs abandoned cart", "shopify abandoned cart email", "recover abandoned carts shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-abandoned-cart-vs-checkout.webp"
    alt: "Poster-style cover: “Cart left, or checkout?” beside three stages: cart with no email yet, checkout with email entered, and a recovery message"
---

A Shopify abandoned cart and an abandoned checkout sound like the same thing, but they happen at different stages and Shopify knows different things about the shopper at each one. That difference decides who you can message, what you can say, and what you can measure.

This playbook explains the stages, the automations Shopify offers for each, and how to plan the messages. If you haven’t turned on abandoned checkout emails yet, the setup is in Fix 7 of our [Shopify cart fixes](/blog/shopify-cart-fixes); we won’t repeat it here.

**Shopify documentation checked December 10, 2026.** Facts below come from Shopify’s [abandoned checkouts](https://help.shopify.com/en/manual/orders/abandoned-checkouts), [recovering abandoned checkouts](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/abandoned-checkouts), [marketing automations](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations) and Shopify Flow trigger pages.

## What’s the difference between an abandoned cart and an abandoned checkout?

Think of three stages a shopper can leave from:

| Stage | What the shopper did | What Shopify has |
| --- | --- | --- |
| Browse | Viewed a product, didn’t add it | Only what it knows about the visitor already |
| Cart | Added at least one product, didn’t go to checkout | The cart, but contact details only if the shopper is already known |
| Checkout | Started checkout and entered an email, didn’t pay | An abandoned checkout record with contact details |

Shopify’s [abandoned checkouts page](https://help.shopify.com/en/manual/orders/abandoned-checkouts) is specific about the last stage: a checkout counts as abandoned when it stays incomplete for more than ten minutes after the customer has entered their email. A checkout that stalls before the email step isn’t counted. You can see these under **Orders → Abandoned checkouts**, and Shopify deletes them from the admin after three months.

Cart and browse abandonment are different. Shopify Flow’s [Customer left online store without making a purchase](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-left-online-store) trigger powers two templates: **Recover abandoned cart** (“adds at least one product to their cart but doesn’t proceed to checkout”) and **Convert abandoned product browse** (viewed a product but didn’t add it). Shopify’s developer reference for the [Abandonment object](https://shopify.dev/docs/api/admin-graphql/latest/objects/Abandonment) ties each abandonment to a customer record.

The practical result: an anonymous visitor who adds to cart and leaves gives you nothing to send to. Only shoppers Shopify can match to a customer can get a cart or browse message, and only checkouts with an email get a checkout message.

## Who receives Shopify’s abandoned cart and checkout messages?

Shopify’s [marketing automations page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations) says that by default, automations go only to customers subscribed to marketing for that channel. It names one exception: for **Recover abandoned checkout** email automations, you can change this to all customers.

| Automation | Default audience | Can widen it? |
| --- | --- | --- |
| Recover abandoned checkout (email) | Subscribed to email marketing | Yes, to all customers |
| Recover abandoned cart | Subscribed to marketing for the channel | Not described |
| Convert abandoned product browse | Subscribed to marketing for the channel | Not described |

Shopify’s [Flow trigger page](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-left-online-store) adds that the cart and browse templates exclude customers who received an abandoned checkout, cart or product browse email in the last 14 days, so the same shopper doesn’t get three reminders in a row.

Some other details worth knowing:

- These automations live in the **Shopify Messaging** app, which Shopify says is available on Basic, Grow, Advanced and Plus plans and needs Shopify Network Intelligence turned on in your privacy settings ([Shopify Messaging](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging)).
- Shopify’s [requirements page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/requirements-considerations) says email automations count toward your monthly Shopify Messaging emails, except Recover abandoned checkout emails. SMS and WhatsApp are charged per message.
- The checkout template’s default wait is 10 hours, per Shopify’s [migration guide](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/migrate-abandoned-checkout); you change it by editing the workflow in Shopify Flow.
- Shopify won’t send a checkout recovery email in some cases, including when the customer already completed a sale, entered a phone number instead of an email, or the store doesn’t ship to their address ([recovering abandoned checkouts](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/abandoned-checkouts)).

Whether to widen the checkout email to all customers is a consent question for your market, not just a revenue one. This isn’t legal advice; check what applies where you sell before you change it.

## What should the first recovery message say?

Write it for the stage. Each stage tells you something different about the shopper.

- **Browse:** They looked but didn’t commit. Show the product and answer the likely question: sizing, delivery time, what’s included. Keep it light.
- **Cart:** They chose something. Remind them what’s in the cart and what stands between them and the order, such as shipping cost or delivery date.
- **Checkout:** They were close. Make returning easy with the link back to the checkout and say plainly what they’ll pay. Shopify notes that each recovery email links to the customer’s abandoned cart.

A first message doesn’t need a discount. A reminder with clear information gives the shopper what they were missing without changing your price.

## Should abandoned cart emails include a discount?

Ask what you’re teaching. If every shopper who leaves gets a code a few hours later, leaving becomes the way to get a better price. That’s the same pattern our guide to [running sales without training customers](/blog/shopify-sales-without-training-customers) warns about.

If you test a discount, keep it narrow:

- only in a later message, not the first one,
- with an end date and a usage limit,
- checked against your margin with our [discount break-even guide](/blog/shopify-discount-break-even-math),
- watched for leaks (see [discount code leaks](/blog/shopify-discount-code-leaks)).

## When should you send the first message?

Treat timing as something to test, not a rule. Shopify’s checkout template starts at 10 hours and lets you change it. Pick one change at a time, run it long enough to see a pattern in your own data, and compare.

The 14-day exclusion on the cart and browse templates matters here: a shopper who gets a browse email may not then get a cart email. Decide which stage matters most to you before switching all three on.

## Should you chase abandoned carts or fix the cause?

Both, but in that order of value: fix the cause first. A recovery email reaches only the shoppers Shopify can identify and who are eligible to receive it. A surprise shipping cost or a broken discount affects everyone.

Look at where people leave. If they drop out at the cart, check what the cart tells them; our [cart fixes](/blog/shopify-cart-fixes) list the usual culprits. If they leave just short of free shipping, [cart add-ons that close the gap](/blog/shopify-cart-add-ons-free-shipping-gap) may help more than an email. If small orders are the problem, see [order minimums and purchase limits](/blog/shopify-order-minimums-purchase-limits). For deciding which fix comes first, see [how to prioritize conversion work](/blog/prioritize-shopify-conversion-work).

If you also message customers on WhatsApp, our guide to [WhatsApp abandoned checkout](/blog/whatsapp-abandoned-checkout-shopify) covers that channel.

## How do you measure abandoned cart and checkout recovery?

Shopify gives you three places to look:

1. **Orders → Abandoned checkouts.** The **Email status** column shows each recovery email’s status, and the **Recovery status** column shows whether the checkout was recovered ([recovering abandoned checkouts](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/abandoned-checkouts)).
2. **Abandoned checkouts emails report by Shopify**, in the **Growth** section, with sessions, completed orders, conversion rate, total sales and average order value from recovery emails.
3. **Automation reports in Shopify Messaging.** Shopify’s [reporting page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/reporting) lists Reach, Sessions, Orders, Conversion rate and Sales for each automation.

Read recovered sales with care. Some of those shoppers would have come back without a message, so compare periods rather than treating every recovered order as extra revenue. If you add a discount, subtract it.

## Mistakes to avoid

- **Treating cart and checkout as one funnel step.** They have different audiences and different data.
- **Expecting to email anonymous carts.** Shopify needs a customer it can identify.
- **Leading with a discount.** It teaches shoppers to leave.
- **Changing the audience without checking consent rules.** Know where you sell.
- **Counting every recovered order as new money.** Compare periods.

Thinking of adding a code? See [should abandoned checkout emails include a discount?](/blog/shopify-abandoned-checkout-discount)

## FAQ

### What counts as an abandoned checkout on Shopify?

A checkout that stays incomplete for more than ten minutes after the customer enters their email. Without an email, it isn’t recorded.

### Can Shopify send abandoned cart emails?

Yes. Shopify Messaging has a Recover abandoned cart template, which by default goes to customers subscribed to marketing for that channel.

### Who gets Shopify’s abandoned checkout email?

By default, customers subscribed to email marketing. Shopify lets you change the checkout email to all customers.

### How long does Shopify keep abandoned checkouts?

Three months. After that they’re deleted from the admin automatically.

### Where do I see how much recovery emails earned?

The Abandoned checkouts emails report in Growth, and each automation’s report in Shopify Messaging.

**Start here:** [How to Raise Average Order Value on Shopify](/blog/shopify-average-order-value-playbook).
