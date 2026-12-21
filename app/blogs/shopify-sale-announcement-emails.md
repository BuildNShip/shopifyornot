---
title: "Sale Announcement Emails for Shopify: 5 to Copy"
description: "Five sale announcement email templates for Shopify, with subject lines, timing, who gets each one and the segment filter that leaves out people who bought."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Sale Emails", "Email Templates", "Shopify Messaging", "Customer Segments", "Discounts"]
keywords: ["sale announcement email", "sale email template", "last day of sale email", "shopify sale email"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-sale-announcement-emails.webp"
    alt: "Poster reading “5 sale emails to copy” beside a checklist: Tuesday – heads-up; Thursday – it's on; Sunday – last day; buyers – thank you"
---

A good sale announcement email says four things in the first few lines: what’s on sale, how much they save, when it ends and how to get it. For a sale of four days or so, you need up to five emails, and only two of them should go to everyone.

Below are all five to copy, plus the Shopify segment that stops you from emailing “last chance” to someone who ordered yesterday.

Shopify Messaging, used in the steps, is made by Shopify; we don’t build it. **Steps checked against the Shopify Help Center and the FTC’s CAN-SPAM guide on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Ridgeline Roasters had a four-day sale to clear space for new-crop coffee. Dana Whitfield sent the same email to all 3,800 subscribers four times, with the subject changed.

People who had ordered on day one got three more. Some thought the later emails were a better deal and asked for money back. Others unsubscribed.

## The plan: who gets what, and when

Dana’s next sale runs Thursday, February 18 to Sunday, February 21, 2027. It’s 15% off all whole-bean bags.

| Email | Send | Goes to | Job |
| --- | --- | --- | --- |
| 1. Heads-up | Tue, Feb 16 | All subscribers | Say what’s coming and when |
| 2. It’s on | Thu, Feb 18, morning | All subscribers | The offer and the link |
| 3. Help choosing | Sat, Feb 20 | Haven’t ordered | Answer “which one?” |
| 4. Last day | Sun, Feb 21, morning | Haven’t ordered | The end time |
| 5. Thank you | Tue, Feb 23 | Ordered in the sale | How to enjoy it. No offer |

For a one-day or small sale, 2 and 4 are enough.

The heads-up has a cost: people who’d have bought on Tuesday may wait until Thursday and pay less.

## Leave out people who already bought

Shopify Messaging has no “exclude” box. You [make a segment that filters people out](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/subscriber-list-management) and send to that.

Go to **Customers** > **Segments** and create these two.

**For emails 3 and 4, subscribers with no order since the sale began:**

```
email_subscription_status = 'SUBSCRIBED' AND orders_placed NOT MATCHES (date >= 2027-02-18)
```

**For email 5, people who ordered during the sale:**

```
email_subscription_status = 'SUBSCRIBED' AND orders_placed MATCHES (date BETWEEN 2027-02-18 AND 2027-02-21)
```

Both filters are in Shopify’s [segment reference](https://help.shopify.com/en/manual/customers/customer-segmentation/reference-guide/shopify-segments). Change the dates to yours. Test the first with last week’s date: a customer who ordered since then shouldn’t be in it. Segments go by whole days in your store’s time zone, and update as people order.

## 5 sale announcement email templates

Swap in your own products and keep one button. For a plain version, use a single **Text** section with a link and your name. It still works when images are blocked.

### Email 1: the heads-up

> **Subject:** 15% off beans, starting Thursday
>
> **Preview:** Four days, all whole-bean bags
>
> Hi [first name],
>
> From Thursday at 9 AM to Sunday at midnight ET, all our whole-bean bags are 15% off. New-crop coffee arrives in March and we need the shelf space.
>
> Not included: ground coffee, gift cards and equipment.
>
> Nothing to do yet. I’ll send the link on Thursday.

### Email 2: it’s on

> **Subject:** 15% off all whole-bean bags is live
>
> **Preview:** An $18 bag is $15.30 until Sunday
>
> Hi [first name],
>
> It’s on. An $18 bag is $15.30, and two are $30.60.
>
> [Button: Shop whole beans]
>
> The 15% comes off when you use this button, or enter **NEWCROP15** at checkout. It ends on Sunday, February 21 at midnight ET. One use each.

### Email 3: help choosing

> **Subject:** Which one should you get?
>
> **Preview:** Three bags for three kinds of mornings
>
> Hi [first name],
>
> If you can’t decide:
>
> - **You add milk:** [product], because [reason]
> - **You drink it black:** [product], because [reason]
> - **You want decaf that tastes like coffee:** [product]
>
> Whole beans keep best sealed and away from light, so buy what you’ll drink in a month or so.
>
> [Button: See all three] 15% off with **NEWCROP15** until Sunday night.

### Email 4: the last day

> **Subject:** Ends tonight: 15% off beans
>
> **Preview:** Back to full price on Monday
>
> Hi [first name],
>
> Last note about this one. The 15% ends tonight at midnight ET, and prices go back to normal on Monday.
>
> [Button: Shop whole beans]
>
> If you’re stocked up, no problem. See you when the new crop lands.

### Email 5: the thank-you

> **Subject:** Your beans are on the way
>
> **Preview:** One tip for a better first cup
>
> Hi [first name],
>
> Thanks for ordering last week. We’re roasting now, and everything ships by Wednesday.
>
> One tip: let the bag rest for a few days after the roast date before you judge it.
>
> Anything wrong with your order? Reply to this and I’ll fix it.

Send email 5 only once its promise is true. If parcels are late, say so instead.

## Make the button apply the discount

If your sale is an automatic discount, just link the button to the sale collection. If it’s a code, use a link that applies it:

1. Save the discount in **Discounts**, then open it.
2. Get its [shareable link](https://help.shopify.com/en/manual/discounts/managing-discounts) and choose the collection you want it to open.
3. Paste the link into the email’s button.
4. Open it on your phone in a private window, add a product and check that the discount is there.

The link works only while the discount is active. That’s why email 1 has no button. Still print the code, for people who read on a phone and buy on a laptop.

## Honest urgency

- Give one end time, with the time zone, and keep to it.
- Say “last few bags” only if you’ve checked the stock.
- Don’t write “extended” unless something actually went wrong.
- Don’t put “Re:” in front of a subject when it isn’t a reply.

In the US, the FTC’s [CAN-SPAM guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) says the subject line must match what’s inside. The email must also show that it’s an ad, include your postal address and offer a clear way to opt out. Honor opt-outs within 10 business days. Other countries have their own, often stricter, rules.

## What five emails cost

Shopify counts each recipient as one email. Its [pricing page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing) gives 10,000 free emails a calendar month, then $1 USD per 1,000 for the next 300,000.

For Dana’s list, with example order counts:

| Email | Recipients |
| --- | --- |
| 1 and 2 | 3,800 each |
| 3, without 220 buyers | 3,580 |
| 4, without 310 buyers | 3,490 |
| 5, buyers only | 420 |
| **Total** | **15,090** |

That’s 5,090 over the free amount, or about $5.09 if she sends nothing else that month.

## Before you click schedule

- ☐ The discount’s start, end and time zone match the email.
- ☐ Exclusions are named.
- ☐ The price example is right. $18 less 15% is $15.30.
- ☐ The button works on a phone, in a private window.
- ☐ The segment count looks right.
- ☐ A test email went to yourself and one other person.
- ☐ Your abandoned checkout email doesn’t offer a different code.

For the clicks themselves, follow our [Shopify Messaging campaign guide](/blog/shopify-messaging-email-campaign).

## How Dana handles it now

Dana writes all five emails before the sale starts, on the day she builds the discount. The two “haven’t ordered” emails use her segment, so buyers hear from her only once more: the thank-you.

If the beans run out early, she removes the send date from email 4 first, then works through the [end-of-sale checklist](/blog/shopify-end-sale-checklist).

## FAQ

### How many emails should I send for a sale?

Two for a one-day sale, and three to five for four days or longer. After the first two, write only to people who haven’t ordered.

### When should I send a sale announcement email?

Send the main one when the sale goes live and you’ve tested the link. Send the last one on the morning of the final day, so people have time to act.

### What’s a good subject line for a sale email?

The offer and the date, in plain words: “15% off beans, starting Thursday”. Shopify suggests [keeping it under 50 characters](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/writing-best-practices).

### Can I stop a scheduled sale email?

Yes. Open it, click **Edit send date**, then **Remove send date**. Once it’s in someone’s inbox, you can’t call it back.

**Related:** [Shopify Messaging Email Campaigns: Step by Step](/blog/shopify-messaging-email-campaign) · [How to End a Shopify Sale Cleanly: A Checklist](/blog/shopify-end-sale-checklist) · [Shopify Sale Calendar 2027: Dates Worth Planning For](/blog/shopify-sale-calendar-2027) · [Should Abandoned Checkout Emails Include a Discount?](/blog/shopify-abandoned-checkout-discount)
