---
title: "Should Abandoned Checkout Emails Include a Discount?"
description: "Should an abandoned checkout discount go in your Shopify emails? See the math on extra orders needed, why to send a reminder first, and how to set it up safely."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Abandoned Checkout", "Shopify Messaging", "Discount Codes", "Email Automation", "Profit Margin"]
keywords: ["abandoned checkout discount shopify", "abandoned cart discount code", "abandoned checkout email discount", "shopify second abandoned checkout email"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-abandoned-checkout-discount.webp"
    alt: "Poster reading “Discount the second email” beside a checklist: 10 hours – reminder; 2-3 days – small code; bought – no more emails; count – profit"
---

Not in the first email. Some people come back after a plain reminder, and a code there pays them to do what they’d have done anyway. If you want to offer one, put it in a second email, sent only to people who still haven’t bought.

Moving the code can cut the extra orders you need from three to one. Below are the math and the setup for an abandoned checkout discount Shopify sends only when the reminder hasn’t worked.

Shopify Messaging is made by Shopify; we don’t build it. **Steps checked against the Shopify Help Center on December 21, 2026.** For what counts as abandoned and who gets these emails, start with [abandoned cart vs checkout](/blog/shopify-abandoned-cart-vs-checkout).

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield put `COMEBACK15` in the Ridgeline Roasters checkout email. The report looked great: more recovered orders than ever.

Then she noticed the same names. A dozen regulars, who used to pay full price, now stopped at checkout every month and waited for the code.

## What the code really costs

Say 100 people abandon a checkout. The average order is $40 at a 55% margin, so each full-price order makes $22. Those are example numbers.

Suppose plain reminders bring back 11 people: 8 after the first email and 3 after the second. Now add a code.

- **Code in the first email:** all 11 could use it, so you give a discount on 11 orders you’d have had anyway.
- **Code in the second email only:** 8 have already paid full price. You give it away on 3.

Extra orders you need, on top of those 11, before you make a cent more:

| Code | Profit per order with it | Code in email 1 | Code in email 2 only |
| --- | --- | --- | --- |
| 10% ($4) | $18 | 3 | 1 |
| 15% ($6) | $16 | 5 | 2 |
| 20% ($8) | $14 | 7 | 2 |

The formula:

> Extra orders needed = orders you’d get anyway × discount ÷ (profit − discount)

For 15% in email 1: 11 × $6 ÷ $16 = 4.1, so 5 orders. That’s 45% more recovered orders just to stay level. In email 2: 3 × $6 ÷ $16 = 1.1, so 2.

You won’t know your “anyway” number until you’ve run plain reminders for a while, so start there. For your own margin, use our [break-even guide](/blog/shopify-discount-break-even-math).

## Fix the reason they left first

A discount only helps if price was the problem. Go through your own checkout on a phone and look for late shipping costs, no delivery date, a missing payment method or a sale code that doesn’t work.

If shipping is the surprise, a code for free shipping answers it better than 10% off. [Compare what each costs](/blog/shopify-free-shipping-vs-discount) on your usual order size.

## The email plan

| Email | When | Contains | Who gets it |
| --- | --- | --- | --- |
| 1. Reminder | 10 hours | The items, the link back, shipping and returns facts | Everyone who left |
| 2. Offer | 2 to 3 days | One small code with an end date | Still hasn’t bought |
| 3. Last call | Optional, day before the code ends | One line and the link | Still hasn’t bought |

Ten hours is [the default in Shopify’s template](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-abandons-checkout). The other timings are our suggestion.

**Email 1, no discount**

> **Subject:** Your coffee’s still here
>
> Hi [first name], you left these behind: [items]
>
> [Button: Finish my order]
>
> Shipping is $6, and free over $50. We roast on Tuesday and ship on Wednesday. If something at checkout didn’t work, reply and I’ll sort it out.

**Email 2, with the code**

> **Subject:** 10% off if you’re still deciding
>
> Hi [first name], here’s 10% off the order you started: **[CODE]**
>
> It works once, until [date]. After that it’s gone, and we won’t send another.
>
> [Button: Go back to my checkout]

Only write that last line if it’s true.

## Set up the abandoned checkout discount in Shopify

### 1. Make the code

1. In **Discounts**, create an amount off orders code.
2. Set a minimum purchase if small orders lose you money.
3. Limit it to one use per customer.
4. Leave **Combinations** off so it can’t stack with a sale.
5. Add an end date and click **Save**.

Create it before the email. The **Discount** section in Shopify Messaging [can’t create or edit discounts](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/templates).

### 2. Turn on the plain reminder

1. Go to **Apps** > **Messaging** > **Automations** > **Create automation**.
2. Select **Recover abandoned checkout**, then **Email**.
3. Edit the email, remove any discount and turn it on.

### 3. Add the second email

1. Create a second **Recover abandoned checkout** email automation. Shopify’s guide says [another one starts with a 10-hour wait](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/migrate-abandoned-checkout).
2. Open its workflow and change the wait to 2 or 3 days.
3. Edit the email and add your **Discount** section.
4. Turn it on.

Shopify doesn’t send if the customer buys before the email is due, so people who came back after email 1 shouldn’t get the code.

Test it: abandon a checkout with your own address, with both waits set to a few minutes. Then buy after email 1 and check that email 2 doesn’t come. Put the real waits back afterward.

These emails go only to email subscribers unless you change **To:** to **All customers**. Check the consent rules where you sell before you do. Shopify’s recovery emails by email [are free](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing) and don’t use your monthly allowance.

## Stop people from leaving on purpose

- **One use per customer.** Regulars can’t get the same code every month. Shopify [checks the email or phone number](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount), so a second address gets around it.
- **Send the code only to new customers.** Limit it to a segment with `number_of_orders = 0`. Say in the email that it’s for a first order.
- **Tag people who’ve had it.** In the workflow, add a customer tag such as `had-checkout-code` after the email. Before the email, add a condition that stops if the tag is already there. Run a test before you trust it.

## Shared code or unique codes?

A shared code will end up on coupon sites. Then people who were ready to pay full price find it.

We found nothing in Shopify’s Help Center saying Shopify Messaging can put a different code in each email. So with Shopify’s own tools, use a shared code limited to a segment and replace it every month or two. A new code resets the one-use limit, so keep the tag condition above.

For one code per person, you need an email tool that supports it. See [sending unique codes](/blog/shopify-send-unique-discount-codes) and our [Klaviyo flow guide](/blog/klaviyo-abandoned-cart-flow). On WhatsApp, the [rules and costs are different](/blog/whatsapp-abandoned-checkout-shopify).

## Test it before you keep it

Run four weeks with two plain reminders, then four with the code in email 2. Avoid sale weeks. Compare **profit per 100 abandoned checkouts**, not recovered sales:

| Example | Recovered | Profit |
| --- | --- | --- |
| Two reminders | 11 at full price | $242 |
| Reminder, then 10% off | 8 full price + 5 with code | $266 |
| 10% off in both | 14 with code | $252 |

These figures are invented to show the sum. Here, the version with the most orders doesn’t make the most money. With small numbers, one or two orders can flip the result, so run it longer before you decide.

## How Dana handles it now

Dana took the code out of the first email. The second goes out three days later with 10% off, for first-time customers only.

Her regulars get a reminder and nothing else, and most now order without the stop at checkout.

## FAQ

### How much discount should I offer for an abandoned checkout?

The smallest one that gets enough extra orders to pay for itself. Test 10%, or free shipping, before anything bigger.

### Can Shopify send a second abandoned checkout email?

Yes. Create a second **Recover abandoned checkout** automation and edit its workflow to wait longer.

### Will someone who already bought get the discount email?

Shopify says it doesn’t send if the customer completes a purchase before the email goes out.

### Do customers abandon checkouts to get a code?

Some may, if your code always arrives. Look for the same names under **Orders** > **Abandoned checkouts**, and limit the code to first orders.

**Related:** [Abandoned Cart vs Abandoned Checkout on Shopify](/blog/shopify-abandoned-cart-vs-checkout) · [Free Shipping or 10% Off: Which Costs You Less?](/blog/shopify-free-shipping-vs-discount) · [How Much More Must You Sell to Afford a Discount?](/blog/shopify-discount-break-even-math) · [Stop Shopify Discount Codes Leaking to Coupon Sites](/blog/shopify-discount-code-leaks)
