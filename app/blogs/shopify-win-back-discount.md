---
title: "Win Back Old Customers With a Shopify Discount"
description: "Set up a Shopify win back discount without an app: work out when a customer has really lapsed, limit the code to that segment, email it and test if it paid off."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Win-Back", "Discount Codes", "Customer Segments", "Shopify Messaging", "Retention"]
keywords: ["shopify win back discount", "win back customers shopify", "shopify lapsed customer segment", "win back email discount code"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-win-back-discount.webp"
    alt: "Poster reading “Win them back” beside a checklist: day 60 – reminder; day 90 – ask why; a week later – 15% off; hold some back – compare"
---

A Shopify win back discount is a one-use code limited to a customer segment of people who haven’t ordered for a set time, sent to them by email. You can build all of it with Shopify’s own segments, discounts and email. The part worth your time is choosing how long “a set time” should be.

Pick too short a gap and you discount orders that were coming anyway. This guide shows how to find your gap, set up the code, write the emails and check whether the offer earned its cost.

**Steps checked against the Shopify Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield emailed 15% off to every Ridgeline Roasters customer who hadn’t ordered in 30 days. Orders came in and she called it a success.

Then she looked at who had used it. Many were regulars who buy a 2 lb bag every five weeks or so. They weren’t lost. They were halfway down the bag, and she had paid them 15% to reorder on schedule.

## Step 1: Work out when a customer has lapsed

Your own reorder gap is the best guide. For a sample of customers with three or more orders:

1. Note the days between their first and last order.
2. Divide by the number of orders minus one. That’s their average gap.
3. Take the middle value (the median) of all those gaps, so one unusual customer doesn’t skew it.

Here’s the sum with seven made-up customers:

| Customer | Days from first to last order | Orders | Average gap |
| --- | --- | --- | --- |
| A | 84 | 5 | 21 days |
| B | 90 | 4 | 30 days |
| C | 62 | 3 | 31 days |
| D | 140 | 5 | 35 days |
| E | 75 | 4 | 25 days |
| F | 112 | 4 | 37 days |
| G | 168 | 4 | 56 days |

The median is 31 days. In a spreadsheet, use `=MEDIAN(D2:D8)`. Seven rows are enough to show the method, but use 30 or more customers for a real decision.

As a starting point, treat someone as late at twice the median and lapsed at three times. That’s our rule of thumb, not a Shopify setting. For Dana, it means a friendly reminder at about 60 days and a discount at about 90.

## Step 2: Build the segment

Go to **Customers** > **Segments** and create one with this filter:

```
email_subscription_status = 'SUBSCRIBED' AND number_of_orders > 1 AND last_order_date BETWEEN -365d AND -90d
```

It finds email subscribers with at least two orders whose last one was between 90 days and a year ago. Every filter is in Shopify’s [segment reference](https://help.shopify.com/en/manual/customers/customer-segmentation/reference-guide/shopify-segments). Change `-90d` to your own number.

Why two orders? Someone who bought once may have been buying a gift. Give one-time buyers their own segment with `number_of_orders = 1`, and a different email.

The segment is live. Shopify [adds and removes customers automatically](https://help.shopify.com/en/manual/customers/customer-segmentation/manage-customer-segments) as they start or stop matching. Once someone orders, they drop out, so the code is no use to them as a regular 15% off.

## Step 3: Create the Shopify win back discount

1. Open the segment, click **Use segment**, then **Discount**, and choose **Amount off orders** or **Amount off products**.
2. Choose **Discount code** and enter a name, such as `BACKFORCOFFEE`.
3. Enter the value. Work out [what the discount costs you](/blog/shopify-discount-break-even-math) first.
4. Check that **Eligibility** shows **Customer segments** with your segment selected.
5. Under **Maximum discount uses**, limit it to one use per customer.
6. Leave **Combinations** off, unless you want it to stack with a sale.
7. Set an end date 10 to 14 days after your last email, then click **Save**.

Customers need to check out with the email address or phone number on their profile, because that’s [how Shopify identifies them](https://help.shopify.com/en/manual/discounts/managing-discounts). Say so in the email. Because of the segment, a copy on a coupon site won’t work for strangers.

## Step 4: Send emails, and ask before you discount

Not everyone left over price. Some moved, some switched to decaf, some got a stale bag. Ask first, and the discount goes only to people who need it.

| Email | When | Job |
| --- | --- | --- |
| 1. The question | Day 0 | Ask what changed. No discount |
| 2. The offer | Day 7 | The code, the end date, one product |
| 3. The last note | 2 days before the code ends | A short reminder, then stop |

**Email 1**

> Subject: Did we get something wrong?
>
> Hi [first name], it’s been a while since your last bag. If something wasn’t right, hit reply and tell me. I read every answer.
>
> If you just have plenty of coffee, ignore this. We’ll be here.

**Email 2**

> Subject: 15% off your next bag, until [date]
>
> Hi [first name], here’s 15% off one order: [CODE]. It works until [date] when you check out with this email address.
>
> New since you last ordered: [one product and why they’d like it].

To send one, open the segment and click **Use segment** > **Email**. Shopify Messaging [sends only to customers who subscribed](https://help.shopify.com/en/manual/customers/customer-segmentation/manage-customer-segments) to your emails. Our [campaign walkthrough](/blog/shopify-messaging-email-campaign) covers the rest. Anyone who orders after email 1 leaves the segment, so they won’t be in the audience when you send email 2.

### Can it run on its own?

Yes. Shopify Messaging has a **Win back customers** template under **Apps** > **Messaging** > **Automations**. It [sends a set time after a customer’s last order](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create), and you can edit the timing. Run it by hand once first, so you know the offer works before you automate it. If you use Klaviyo, follow our [Klaviyo winback flow guide](/blog/klaviyo-winback-flow) instead.

### Consent

Buying from you isn’t the same as signing up for marketing, so stick to subscribers. In the US, the FTC’s [CAN-SPAM guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) also requires an honest subject line, a valid postal address, a clear way to opt out, and opt-outs honored within 10 business days. Other countries have their own rules, and many are stricter.

## Step 5: Hold some people back

Some lapsed customers come back without any email. To see what your offer added, leave a group out and compare.

1. In your main segment, [select everyone and choose **Add tags**](https://help.shopify.com/en/manual/customers/manage-customers). Add `winback-send`.
2. Change the date filter to a single week, such as `last_order_date BETWEEN 2026-07-06 AND 2026-07-12`. Avoid weeks when you ran a sale.
3. For those people, remove `winback-send` and add `winback-hold`. Repeat with another week or two until you have enough.
4. Put the date filter back, add `AND customer_tags CONTAINS 'winback-send'`, and email that segment.
5. After the code ends, count who ordered in each group:

```
customer_tags CONTAINS 'winback-hold' AND orders_placed MATCHES (date >= 2027-01-12)
```

Use your own send date. Then do the sum. This example uses invented numbers, a $42 average order, a 55% margin before the discount and 15% off:

| | Emailed | Held back |
| --- | --- | --- |
| Customers | 640 | 160 |
| Ordered | 48 (7.5%) | 8 (5%) |

If 5% would have ordered anyway, that’s 32 of the 640. So the email added 16 orders, not 48.

- **Profit with the offer:** 48 × ($23.10 margin − $6.30 discount) = $806.40
- **Profit without it:** 32 × $23.10 = $739.20
- **Gain:** $67.20

That’s a gain, but a thin one. A smaller discount, or a longer gap, might do better. With small groups, a few orders either way can be luck, and picking weeks isn’t a truly random split, so repeat it before you draw a firm conclusion.

## How Dana handles it now

Dana’s median gap came out at 31 days, so she moved the offer from 30 days to 90. At 60 days, customers get a plain reminder with no code.

The replies to her first email were useful too. Several people wanted smaller bags. She now keeps a holdout every time, and judges the campaign by the extra orders, not the total.

## FAQ

### How do I find customers who haven’t ordered in 90 days on Shopify?

Create a segment with `last_order_date <= -90d`. Add `email_subscription_status = 'SUBSCRIBED'` if you plan to email them.

### How much should a win back discount be?

Enough to notice, and no more than your margin allows. Start with the size of your usual welcome offer and compare it with a no-discount email.

### Why is a customer’s win back code rejected?

They may be using a different email address or phone number from the one on their profile, or they’ve already ordered and left the segment. The code may also have expired.

### Should every lapsed customer get a discount?

No. Leave out unsubscribed customers, one-time gift buyers and people who bought something they won’t need again. Send late customers a reminder first.

**Related:** [First-Order Discount on Shopify: New Customers Only](/blog/shopify-first-order-discount) · [Klaviyo Winback Flow and Unengaged Segments](/blog/klaviyo-winback-flow) · [Send Unique Discount Codes to Customers on Shopify](/blog/shopify-send-unique-discount-codes) · [Run Shopify Sales Without Training Customers to Wait](/blog/shopify-sales-without-training-customers)
