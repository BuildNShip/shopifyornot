---
title: "Send a Birthday Discount on Shopify Without a Loyalty App"
description: "Set up a Shopify birthday discount with Shopify’s own tools: collect birthdays, send the email automatically or once a month, and limit who can use the code."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Birthday Discount", "Customer Segments", "Shopify Messaging", "Shopify Forms", "Discount Codes"]
keywords: ["shopify birthday discount", "shopify birthday email", "collect birthdays shopify", "birthday discount code"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-birthday-discount.webp"
    alt: "Poster reading “A birthday discount” beside a checklist: collect – birth date; send – on the day; gift – $5 off $30; uses – one each"
---

You can send a Shopify birthday discount without a loyalty app. Save each customer’s birthday in Shopify’s **Birth date** field, then let Shopify Messaging email them on the day, or email everyone with a birthday that month in one go.

The code needs the most thought, because one setting that looks right makes it stop working the day after the birthday.

Shopify Messaging and Shopify Forms are made by Shopify; we don’t build either one. **Steps checked against the Shopify Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield had 420 birthdays from Ridgeline Roasters’ old paper punch cards. She wanted to send $5 off, so she made a segment of people whose birthday was today and limited the code to it.

The first person tried the code the next morning and was refused. Their birthday was over, so they’d already dropped out of the segment.

## Step 1: Add the birth date field

Shopify has a [standard customer field for birthdays](https://shopify.dev/docs/apps/build/metafields/list-of-standard-definitions), `facts.birth_date`. Use it rather than making your own, because Shopify’s birthday email relies on it.

1. Go to **Settings** > **Metafields and metaobjects** and select **Customers**.
2. Click **Add definition**.
3. Type “birth date” in **Name** and click the suggested standard definition.
4. Click **Save**.

These follow Shopify’s steps for [adding standard definitions](https://help.shopify.com/en/manual/custom-data/metafields/metafield-definitions/adding-standard-metafield-definitions). You can then fill in a birthday on a customer’s page.

## Step 2: Ask for the birthday

Shopify suggests [Shopify Forms](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/all-forms) for this. In the form’s **Fields** section, click **Add new field** and pick your birth date field from the customer metafields. Check that it’s the standard one: a separate “birthday” field won’t feed the automation. Our [Forms walkthrough](/blog/shopify-forms-popup-discount) covers the rest of the form.

Good places to ask:

- a “Get a birthday treat” page, linked from your order emails
- the signup popup, as an optional field
- a card in the parcel with a QR code to the form

Copy this line for the form:

> When’s your birthday? We’ll send you a small treat. We only use the day and month.

The field stores a full date, so the form may ask for a year. Shopify’s birthday filter [ignores the year](https://help.shopify.com/en/manual/customers/customer-segmentation/reference-guide/shopify-segments), so an inaccurate one does no harm.

### Keep it private

- Say why you’re asking, and mention birthdays in your privacy policy.
- Keep the field optional.
- Don’t aim the offer at children. In the US, once you learn that you hold details for a child under 13, [the FTC’s COPPA guidance](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions) says you need to follow its parental consent rules or delete them. Other countries have their own age limits.
- A birthday isn’t permission to send marketing. People also need to subscribe.

## Step 3: Pick a gift you can afford

Work it out on a typical order. Dana’s is two $18 bags, $36, with a 55% margin. That’s $19.80 profit before the gift.

| Birthday gift | Costs her | Profit left |
| --- | --- | --- |
| Free 2 oz sample | $1.50 | $18.30 |
| $5 off | $5.00 | $14.80 |
| 15% off | $5.40 | $14.40 |
| Free shipping she pays $8 for | $8.00 | $11.80 |

A dollar amount is easy to explain and doesn’t grow when someone buys a $300 grinder. Add a minimum, such as $5 off $30, so it can’t cover most of a small order.

## Step 4: Choose how to send your Shopify birthday discount

| | Automatic, on the day | Monthly, by hand |
| --- | --- | --- |
| Work | Set up once, new code each year | About 15 minutes a month |
| Arrives | On the birthday | On the 1st, for the whole month |
| Code can be limited to | Anyone with a birthday saved | People born that month |
| Best for | Hundreds of birthdays | A small list, or a first try |

### Option A: the automatic email

Shopify Messaging has a **Celebrate customer birthday** template. It [sends a marketing email with a discount code](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create) on the customer’s birthday. You need the Basic plan or higher, and a [segment of customers whose birthday is today](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-joined-segment).

First make a segment of everyone who has given you a birthday:

```
anniversary ('metafields.facts.birth_date') IS NOT NULL
```

Then:

1. In **Discounts**, create an amount off orders code, such as `BIRTHDAY27`.
2. Under **Eligibility**, choose **Customer segments** and pick the segment above. **Don’t pick the “birthday is today” one.**
3. Limit it to one use per customer, and end it on January 31, 2028, so December birthdays get time to use it.
4. Go to **Apps** > **Messaging** > **Automations** > **Create automation** and select **Celebrate customer birthday**.
5. Click **Edit email**, add your code and wording, and click **Send test**.
6. Click **Turn on**.

The compromise: anyone with a birthday saved could use the code early. It still works only once each, so the cost is the same.

Put a reminder in your calendar to replace the code each January. A one-use-per-customer code [stays used](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount), so last year’s code fails for loyal customers on their next birthday.

### Option B: the monthly email

This one keeps the code tighter. For February 2027:

1. Go to **Customers** > **Segments** and create a segment with this filter:

```
email_subscription_status = 'SUBSCRIBED' AND anniversary ('metafields.facts.birth_date') BETWEEN 2027-02-01 AND 2027-02-28
```

2. Save it as “Birthdays: February”. Open a few customers to check that the month is right.
3. Click **Use segment** > **Discount** and create the code `FEB-BIRTHDAY-27`, one use per customer, ending March 7.
4. Click **Use segment** > **Email** and schedule it for February 1.

The dates are fixed, so people stay in the segment until the code ends. Next month, make a new segment and a new code. If you have customers born on February 29, check that your segment includes them.

Don’t run both options at once, or people get two gifts.

## The birthday email to copy

> **Subject:** Happy birthday, [first name]
>
> **Preview:** $5 off, from all of us
>
> Hi [first name],
>
> Happy birthday! Here’s $5 off any order of $30 or more: **[CODE]**
>
> It works once, until [date]. Please check out with this email address, or the code won’t recognize you.
>
> Not sure what to get? This month we’re drinking [one product and why].
>
> Have a good one,
> [Your name]

For the monthly version, change the subject to “A birthday treat for February”.

Keep the line about the email address. Shopify [identifies segment customers](https://help.shopify.com/en/manual/discounts/managing-discounts) by the email or phone number they check out with.

## Test it before you turn it on

1. Put today’s date in the birth date field on your own customer profile, and make sure you’re subscribed.
2. Check that you appear in the segment.
3. Place a cart with the code using that email address.
4. Try the same code with a different address. It should be refused.

Shopify Messaging isn’t described as giving each person their own code. If you want that, see [sending unique discount codes](/blog/shopify-send-unique-discount-codes). If you use Klaviyo, its [birthday flow](/blog/klaviyo-lifecycle-flows) starts from its own date property.

## How Dana handles it now

Dana typed in the punch-card birthdays over two quiet afternoons. About 35 fall in each month, so she uses the monthly email. She asked everyone on the old cards to sign up first, because a punch card never gave her permission to email.

Codes now end a week after the month does, so nobody gets refused on day two.

## FAQ

### Can Shopify send birthday emails automatically?

Yes. Shopify Messaging has a **Celebrate customer birthday** automation. It uses the standard birth date field and needs the Basic plan or higher.

### How do I find customers with a birthday this month?

Create a segment using the `anniversary` filter on `metafields.facts.birth_date`, with the first and last day of the month. The year is ignored.

### Why was a customer’s birthday code refused?

They may have used another email address, already used the code, or left the segment it’s limited to. A “birthday is today” segment empties every night.

### How much should a birthday discount be?

An amount you’d be happy to give on every birthday order. Compare it with a small gift, which often costs less than the discount.

### Do I need a loyalty app for birthdays?

Not for one email and one code. An app makes sense if you want [birthday points](/blog/shopify-loyalty-points-earning-rules) as part of a full program.

**Related:** [Shopify Forms Popup With a Discount: Step by Step](/blog/shopify-forms-popup-discount) · [Shopify Marketing Automations in Shopify Messaging](/blog/shopify-messaging-automations) · [Give VIP Customers Their Own Discount on Shopify](/blog/shopify-vip-customer-discount) · [Klaviyo Birthday, Price Drop and Replenishment Flows](/blog/klaviyo-lifecycle-flows)
