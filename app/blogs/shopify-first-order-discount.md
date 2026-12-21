---
title: "First-Order Discount on Shopify: New Customers Only"
description: "Set up a Shopify first order discount regulars can’t use: a segment of customers with zero orders, a signup form that shows the code, and one use per customer."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "New Customers", "Customer Segments", "Shopify Forms", "Discount Codes"]
keywords: ["shopify first order discount", "shopify new customer discount", "shopify discount for first time customers", "shopify welcome discount code"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-first-order-discount.webp"
    alt: "Poster reading “First order 10% off” beside a checklist: new buyer – 10% off; regular – full price; code – one use; margin – check it"
---

To offer a Shopify first order discount that regulars can’t use, limit a discount code to a customer segment with `number_of_orders = 0`, and give the code out through an email signup form. The signup matters: it creates the customer profile that puts a new shopper in that segment.

Skip the form and the code can fail for the very people you made it for. Here’s why, how to set it up without an app, and when a simpler version will do.

**Steps checked against Shopify’s Help Center and developer docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield put `WELCOME10` in the header at Ridgeline Roasters: 10% off your first order. She ticked one use per customer and thought that covered it.

It didn’t. Customers who’d ordered for years had never used that code before, so it worked for them too. She then limited it to customers with zero orders. The regulars were blocked, but a first-time visitor who typed the code at checkout was turned away as well.

## Why “one use per customer” isn’t “first order only”

These are two separate rules, and you probably want both.

| Setting | What it checks | Who gets through |
| --- | --- | --- |
| One use per customer | Has this person used **this code** before? | Everyone, once, including regulars |
| Segment with `number_of_orders = 0` | Has this person **ordered** before? | Only people with a profile and no orders |

The segment is Shopify’s own example. Its [managing discounts guide](https://help.shopify.com/en/manual/discounts/managing-discounts) says you can target customers who haven’t purchased before with `number_of_orders = 0`.

## The catch: a new visitor isn’t in the segment yet

Shopify’s [discounts FAQ](https://help.shopify.com/en/manual/discounts/discounts-faq) says a segment discount applies only to existing customers. A stranger at checkout has no profile, so they’re in no segment until after their first order. By then it isn’t their first order any more.

A signup form fixes that. When someone new submits a Shopify Forms form, Shopify [creates a customer profile](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/manage) for them. They now exist, with zero orders, which is exactly what the segment looks for.

## Set up a Shopify first order discount for new customers only

### Step 1: Make the segment

1. Go to **Customers**, open **Segments** and create a new one.
2. Enter this filter:

```
number_of_orders = 0
```

3. Run it, check a few names on the list, and save it as “No orders yet”.

### Step 2: Create the code

1. Go to **Discounts** and click **Create discount**, then **Amount off orders**.
2. Under **Method**, choose **Discount code** and enter your code.
3. Set the percentage, and a **Minimum purchase amount** if you need one.
4. Under **Eligibility**, choose **Customer segments** and add “No orders yet”.
5. Under **Maximum discount uses**, limit it to one use per customer.
6. Leave **Combinations** unticked unless you’ve done the sums below.
7. Click **Save**.

### Step 3: Hand it out through a signup form

In Shopify Forms, build a popup or inline form with an email field. In the **Success** section, choose **Show message** and pick your code in **Discount**. Add a line such as “Use this email address at checkout.” Our [Forms popup guide](/blog/shopify-forms-popup-discount) has every step.

That line does real work. Shopify identifies people in a segment by the email address or phone number they use at checkout, so a different one won’t match.

### Step 4: Send it by email too

People close popups. In **Apps > Messaging > Automations**, Shopify has a template called **Welcome new subscribers with a discount email**. It goes out when someone subscribes [through a form on your online store](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create).

Skip the longer discount series for this. It also emails people who subscribe at checkout, and your segment would refuse their code once they’ve ordered.

### Step 5: Test it as three people

| Test | Expected result |
| --- | --- |
| New email, signed up through the form | Code works |
| An email with past orders | Code is refused |
| New email that never signed up | Code is refused, so your wording must say “sign up first” |

Wait a minute or two after signing up. Shopify says new changes can take a short time to show in a segment.

## Which setup fits your store?

| Your situation | Use | What gets through |
| --- | --- | --- |
| Small discount, and regulars using it once is fine | Public code, one use per customer | Every regular, once |
| You want new customers only | Signup form plus the zero-orders segment | People who sign up again with a new email |
| The code keeps landing on coupon sites | The segment, or a unique code for each signup | Very little, since a copied code is refused or already used |
| Large discount, such as 25% | Unique single-use codes, limited to the segment | The least of all |

## Stop the welcome code from spreading

A code shown to every new subscriber will end up online. With the segment in place, a stranger who copies it still has to sign up first. That’s most of the protection you need.

For more, give each subscriber their own code. Shopify’s Forms and Messaging pages describe choosing a discount you’ve already made, and we found nothing saying they create a different code per person. You’d need an email tool that hands out unique codes, plus a way to make them.

Cody is one app that makes codes in bulk. We’re a Shopify agency, and we don’t build Cody. This is based on [Cody’s public documentation](https://cody.rldocs.com/). It adds codes to a discount you’ve already made, but it doesn’t send them. See [sending unique codes](/blog/shopify-send-unique-discount-codes) for that part, and set the total limit to 1 so [each code works once](/blog/shopify-unique-code-usage-limits).

No setup catches someone who signs up with a second email address. Treat that as a cost, and keep the offer small enough to live with it.

## Check the margin before you pick 10%

Work it out on a typical first order. Say it’s $40, the product costs you $18 and shipping costs you $6:

| | No discount | 10% off | 20% sale, then 10% off |
| --- | --- | --- | --- |
| Customer pays | $40.00 | $36.00 | $28.80 |
| Product and shipping | $24.00 | $24.00 | $24.00 |
| Left for you | $16.00 | $12.00 | $4.80 |

These figures leave out payment fees and ad costs. Even so, 10% off the price took a quarter of what was left, and stacking it on a sale took 70%.

That’s why **Combinations** stays off by default. When discounts can’t combine, Shopify applies [the best one for the cart](https://help.shopify.com/en/manual/discounts/discount-combinations), so a new customer during a 20% sale still gets the 20%. If you’d rather let them stack, add a minimum purchase.

## How Dana handles it now

Dana took `WELCOME10` out of her header. The header now says “New here? Sign up for 10% off your first order” and opens a form. The form shows the new code, tells people to use the same email at checkout, and an automated email repeats it.

The code works only for customers with zero orders, once each, and doesn’t combine with sales. She tested it with a fresh email, her own account and an address that had never signed up. Regulars who ask get a different offer, made for them.

For lapsed buyers, see [win-back discounts](/blog/shopify-win-back-discount). For your best ones, see [VIP discounts](/blog/shopify-vip-customer-discount).

For subscriptions, see [discounting only the first box](/blog/shopify-subscription-first-order-discount).

## FAQ

### How do I give a discount only to first-time customers on Shopify?

Create a segment with `number_of_orders = 0`, choose it under **Eligibility** on a discount code, and give out the code through a signup form so new shoppers have a customer profile.

### Why does my new customer code say it isn’t valid?

They probably aren’t in the segment. Either they never signed up, so they have no profile yet, or they used a different email address at checkout.

### Can guests use a first-order discount?

Yes. They don’t need an account or a password. They do need to have signed up with the same email address or phone number they enter at checkout.

### Can I do this with an automatic discount?

You can limit one to the same segment, but it has no one-use limit, and new visitors won’t see it until they’re recognized. A code is easier to explain and to email.

### Does the code stop working after the first order?

Yes. Once the order is on their profile, they no longer match `number_of_orders = 0`. The one-use limit is your backup during any short delay.

**Related:** [Shopify Forms Popup With a Discount: Step by Step](/blog/shopify-forms-popup-discount) · [Stop Shopify Discount Codes Leaking to Coupon Sites](/blog/shopify-discount-code-leaks) · [Send Unique Discount Codes to Customers on Shopify](/blog/shopify-send-unique-discount-codes) · [Student Discount on Shopify: Verify, Share, Limit](/blog/shopify-student-discount)
