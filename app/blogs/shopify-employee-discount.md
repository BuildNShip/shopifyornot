---
title: "Employee and Friends-and-Family Discounts on Shopify"
description: "Set up a Shopify employee discount that only staff can use, add limits, handle leavers and register purchases, and share safe friends-and-family codes."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Employee Discount", "Discount Codes", "Customer Segments", "Hype Discounts", "Shopify POS"]
keywords: ["shopify employee discount", "staff discount shopify", "friends and family discount code shopify", "shopify pos staff discount"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-employee-discount.webp"
    alt: "Poster reading “Staff and friends” beside a checklist: staff – tag them; code – staff only; friends – one-use codes; leavers – remove tag"
---

To set up a Shopify employee discount, tag each staff member’s customer profile, make a segment from that tag, and limit a discount to the segment. For friends and family, use separate codes with a use limit and an end date, because those are going to be shared.

Below are both set-ups, what to do at the register and when someone leaves, a policy you can copy, and a note on US tax. None of it needs an app. One optional extra uses Hype Discounts.

We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype Discounts’ public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Shopify Help Center, the Hype Discounts docs and IRS Publication 15-B on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield has eight people at Ridgeline Roasters. They share one code, `TEAM30`, for 30% off. It has no limits and no end date.

In December it was on 61 orders. Some were from staff. Some were from a barista who left in the spring, and others went to addresses nobody recognized. Dana doesn’t mind families getting a deal. She minds not knowing who they are.

## Two offers, two set-ups

| | Employee discount | Friends and family |
| --- | --- | --- |
| Who | People on your payroll | People your staff choose |
| Runs | All year | A few days, once or twice a year |
| Control | Customer segment | One-use codes, total limit, end date |
| If it leaks | Useless to strangers | Costs you one order per code |

Keep them apart. One code for both jobs is how `TEAM30` got out.

## Set up a Shopify employee discount

1. In **Customers**, open each person’s profile, or click **Add customer** to create one with the email they shop with.
2. Add the tag `staff` and save. For several people, [select them and choose **Add tags**](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/using-tags).
3. Go to **Customers** > **Segments** and create a segment with this filter:

```
customer_tags CONTAINS 'staff'
```

4. Open the segment, click **Use segment** > **Discount**, and pick a type, such as **Amount off orders**.
5. Choose **Discount code** or **Automatic discount**, and enter the percentage.
6. Check that **Eligibility** shows your staff segment.
7. Leave **Combinations** off so it can’t stack with a sale. Click **Save**.

Then place a test order as one staff member and one non-staff customer.

**Code or automatic?** A code is easier to live with. It’s used on purpose, you can limit it to one use per customer, and it doesn’t take one of your automatic discount slots.

### Who Shopify thinks is checking out

Shopify matches a segment discount to the [email address or phone number entered at checkout](https://help.shopify.com/en/manual/discounts/managing-discounts). So staff must use the address on their profile. It also means someone who knows both the code and a colleague’s email could try it, though the order confirmation would go to that colleague.

If that worries you, Hype Discounts has a [**Logged-in customers only**](https://discount-docs.usehype.com/docs/common-settings-b5b9d5a8-7340-4566-9273-3fe00e724e52) setting under **Customer eligibility**. You choose **Segments**, pick your staff segment, and customers must sign in to use the discount. Hype Discounts is a paid app, so it’s hard to justify for this alone.

## Can you set a monthly limit?

Not directly. Shopify’s [usage limits](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) are a total number of uses and one use per customer. There’s no “per month”. Two ways to get close:

- **A new code each month.** Make `STAFF-JAN` with one use per customer, the staff segment, and start and end dates for January. Make another for February.
- **Monthly store credit.** Give each person, say, $25 from their customer profile. You can [set an expiry date each time](https://help.shopify.com/en/manual/customers/store-credit). They have to sign in to a customer account to spend it, and it doesn’t work with legacy customer accounts.

Store credit gives you a fixed cost. A percentage doesn’t: 30% off a $400 grinder is $120. If you sell expensive equipment, limit the code to the products or collections you want staff to have.

## Staff purchases at the register

Three options in Shopify POS:

- **Use the staff code.** Staff need the **Apply discount codes** permission. Add the buyer’s customer profile to the cart and test it once, so you know the segment is recognized at your register.
- **Use a custom discount.** It needs the **Apply custom discounts** permission. With POS roles you can set it to **Approval required**, so [a manager enters a PIN](https://help.shopify.com/en/manual/your-account/users/roles/permissions/pos-permissions). Roles need POS Pro.
- **Use an automatic discount.** These [work only at POS Pro locations](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount).

One simple rule matters more than the setting: nobody rings up their own purchase.

## When someone leaves

Remove the `staff` tag from their customer profile. The segment [updates on its own](https://help.shopify.com/en/manual/customers/customer-segmentation/manage-customer-segments), so the code stops working for them and nobody else has to learn a new one. Add “remove staff tag” to your leaving checklist, beside collecting keys and removing their Shopify login.

## Set up a friends-and-family code

Expect it to be passed on, and limit the damage in advance.

1. Create a separate discount, such as 25% off orders.
2. Set **Limit number of times this discount can be used in total** to 1.
3. Set a start and end date a few days apart. Leave **Combinations** off.
4. Add one unique code for each invitation. Our [bulk code guide](/blog/shopify-bulk-unique-discount-codes) has the steps, and [this one](/blog/shopify-unique-code-usage-limits) explains why the limit applies to each code.
5. Give each person their five codes, and keep a list of who got which.

That list is the point. If a code shows up on a deals site, you know which five to look at.

**Know the cost first.** Eight people with five codes each is 40 orders at most. At a $55 average order and 25% off, the most you’d expect to give away is 40 × $55 × 25% = $550.

If 40 unique codes is too much work, use one code with a total limit of 40. It’s quicker, but a stranger can use up someone’s place. To give guests a private page, use a [private sale link](/blog/shopify-private-sale-link).

## A short policy to copy

> **Staff discount**
>
> - 30% off coffee and mugs for current employees. Equipment is 10% off.
> - For you and your household. Don’t buy for resale.
> - Don’t share the code. Friends get their own codes twice a year.
> - One order a month. It can’t be used with a sale.
> - At the register, a colleague rings up your purchase.
> - Refunds are for the amount you paid.
> - The discount ends on your last day.

Change the numbers to suit you, and make the terms the same for everyone.

## US tax: check the size of the discount

The IRS lets you leave some employee discounts out of pay. [Publication 15-B](https://www.irs.gov/publications/p15b) limits this, for merchandise, to your gross profit percentage times the price customers pay. For services, it’s 20% of that price. For example, if your gross profit percentage is 45%, the limit on an $18 bag is $8.10. A 30% discount is $5.40, which is under it.

You work out the percentage across everything you sell to customers, using the previous tax year. A spouse or dependent child counts as the employee. The publication doesn’t mention friends, and it has extra rules for highly compensated employees. Ask your accountant how it applies to you, including for store credit.

## How Dana handles it now

Dana turned off `TEAM30`. Her eight staff are tagged, and a new code works only for that segment, on coffee and mugs. The former barista’s tag is gone.

For friends, each person got five one-use codes that ran for a long weekend. She knows the most it can cost, and when she sees an unfamiliar name on an order, she can look up who invited them.

## FAQ

### How do I give employees a discount on Shopify?

Tag their customer profiles, create a segment with that tag, and limit a discount code to the segment under **Eligibility**.

### Can I limit staff to a dollar amount each month?

Not with a percentage code. Give store credit with an expiry date instead, or use a monthly code that works once per customer.

### How do I stop employees sharing the discount code?

Limit it to a staff segment. A shared code then fails for anyone who isn’t tagged and using their own email or phone number.

### Does an employee discount work in Shopify POS?

Yes, with a code or a custom discount, if the person at the register has permission. Automatic discounts need POS Pro. Test your set-up with one sale.

### What’s a good friends-and-family discount?

One you can afford if every code is used. Multiply the number of codes by your average order and the percentage before you choose.

**Related:** [Make Unique Discount Codes Single-Use on Shopify](/blog/shopify-unique-code-usage-limits) · [Run a Private Sale on Shopify With a Secret Link](/blog/shopify-private-sale-link) · [Student Discount on Shopify: Verify, Share, Limit](/blog/shopify-student-discount) · [Stop Shopify Discount Codes Leaking to Coupon Sites](/blog/shopify-discount-code-leaks)
