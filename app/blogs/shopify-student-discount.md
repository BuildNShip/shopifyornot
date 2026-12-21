---
title: "Student Discount on Shopify: Verify, Share, Limit"
description: "Set up a Shopify student discount three ways: a simple code, a tagged customer segment or a verification service. Keep codes from spreading and store less data."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Student Discount", "Customer Segments", "Discount Codes", "Cody"]
keywords: ["shopify student discount", "how to verify student discount shopify", "shopify teacher discount", "student discount code shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-student-discount.webp"
    alt: "Poster reading “Student discount” beside a checklist: check – who qualifies; code – one each; limit – one use; ID photos – don’t store"
---

You can run a Shopify student discount without an app: check the student’s school email yourself, tag them as a customer, and limit the discount to customers with that tag. If a few non-students using it wouldn’t hurt, a plain code is enough. If it would, use a verification service.

This guide covers all three levels, how to stop one code from spreading, and what personal data to avoid collecting. The same set-up works for teachers.

**Steps checked against Shopify’s Help Center, the Cody docs and each service’s own pages on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Ridgeline Roasters is a short walk from a college campus. Dana Whitfield made a code, `STUDENT15`, for 15% off and put it on a poster in the library.

Three weeks later the code was on orders from customers three states away. She also had a dozen emails with photos of student IDs attached, which she’d never asked for and didn’t want to keep.

## Pick your level

| Level | How it checks | Work for you | Good when |
| --- | --- | --- | --- |
| 1. Honor-system code | It doesn’t | Almost none | The discount is small and a leak won’t hurt |
| 2. Tag and segment | You check a school email | A minute or two per student | You have a local campus or modest demand |
| 3. Verification service | The service checks for you | Set-up, plus its fees | You sell widely, or the discount is large |

Start with the lowest one you can live with.

## Level 1: A code on trust

1. Go to **Discounts** > **Create discount** and choose **Amount off orders** or **Amount off products**.
2. Choose **Discount code** and enter the code.
3. Enter your percentage.
4. Under **Maximum discount uses**, tick the option for one use per customer, and add a total limit.
5. Set an end date, such as the end of term. Click **Save**.

Shopify tracks one use per customer [by email address or phone number](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount). Someone with a second email can use it again, so the total limit and end date matter more. Our guide to [discount code leaks](/blog/shopify-discount-code-leaks) covers the rest.

## Level 2: Limit the Shopify student discount to a segment

Here a leaked code is useless, because it works only for customers you’ve approved.

**Check the student.** Ask them to write to you from their school address, then send your reply or the code to that address. Someone who can’t open that inbox never gets it. Typing a school email at checkout proves nothing by itself.

**Tag them.**

1. In your Shopify admin, go to **Customers**. Open the student’s profile, or click **Add customer** to create one.
2. Add a tag with an expiry year, such as `student-2027`.
3. Click **Save**.

**Make the segment.** Go to **Customers** > **Segments** and create one with this filter from Shopify’s [segment reference](https://help.shopify.com/en/manual/customers/customer-segmentation/reference-guide/shopify-segments):

```
customer_tags CONTAINS 'student-2027'
```

**Limit the discount.** Open your discount. Under **Eligibility**, choose **Customer segments**, select the segment and click **Add**. Save.

What to expect:

- **They need a customer profile first.** Shopify says a segment discount applies [only to existing customers](https://help.shopify.com/en/manual/discounts/discounts-faq). Adding them by hand creates one. Test it with one student before you announce the offer.
- **They must check out as that customer.** Tell them to use the email address or phone number on their profile.
- **Codes allow more segments.** A code can have [up to 100 segments and an automatic discount up to 5](https://help.shopify.com/en/manual/discounts/managing-discounts).
- **Tags don’t expire.** When the year is up, make a new tag and segment, and turn off the old discount.

To add tags without doing each by hand, see [auto-tagging with Shopify Flow](/blog/shopify-flow-tag-customers-orders).

### Can I just filter by school email?

There’s a filter for that, `customer_email_domain = 'school.edu'`, with your school’s real domain. It takes one domain at a time, which suits one local campus. It reads the address on the profile, not whether anyone checked it. Some people also keep their school email after they graduate.

## Level 3: Use a verification service

These companies check status for you. We have no tie to any of them, and the facts below come from their own pages.

| Service | How it works with Shopify | Worth knowing |
| --- | --- | --- |
| [SheerID](https://developer.sheerid.com/tutorials/integrations-and-oems/shopify) | You create the codes in Shopify and upload them. It gives one to each verified shopper | Its Shopify app is for existing SheerID customers and isn’t listed publicly in the App Store. Covers students and teachers |
| [Beans iD](https://apps.shopify.com/beansid-verification), from the company behind Student Beans | An App Store app with a discount page on your site | The Starter plan is free to install, plus 10% commission on verified sales. It includes 30 verifications a month, then $1.90 each |
| [UNiDAYS](https://corporate.myunidays.com/en-au/student-incentives) | Single-use codes, promoted on its own site and app as well as yours | We didn’t find a Shopify app described on its site, so ask how it would connect |

Before you sign, ask each one:

- What does a verified order cost, all in?
- What happens when a student can’t be matched? SheerID, for example, asks for a document such as a school ID.
- Who keeps the student’s data, and for how long?
- Can you cover teachers with the same contract?

## Stop one code from spreading

Give each student their own code and it isn’t worth posting. Set **Limit number of times this discount can be used in total** to 1, which Shopify’s developer reference says [counts per code](https://shopify.dev/docs/api/admin-graphql/latest/objects/DiscountCodeBasic). Then add as many codes to that discount as you need.

Cody is a free app that makes codes in bulk. We’re a Shopify agency, and we don’t build Cody. This is based on [Cody’s public documentation](https://cody.rldocs.com/). It [adds random codes to a code discount](https://cody.rldocs.com/docs/generate-random-codes-4d0722d1-a0ee-4d31-8586-ffcd1c893c96) you’ve already made. It doesn’t check who’s a student, and it doesn’t send the codes.

- For the steps, see [bulk unique codes](/blog/shopify-bulk-unique-discount-codes).
- To get one to each student, see [sending unique codes](/blog/shopify-send-unique-discount-codes).

A single-use code covers one order. If students should save all year, use Level 2 with no limit on uses.

## Will it stack with a sale?

Only if you let it. Discounts combine when [each one allows the other](https://help.shopify.com/en/manual/discounts/discount-combinations). Otherwise Shopify applies the best one for the cart.

Take a $60 cart during a 20% off sale, with 15% off the order for students:

| Combinations | What the student pays |
| --- | --- |
| Not combined | $48.00: the 20% sale wins |
| Product sale and student order discount combined | $40.80: 20% off, then 15% off the $48.00 |

Combined, that’s 32% off. If it’s more than you can give, leave **Combinations** unticked and say “can’t be used with other offers”.

## What not to collect

The US Federal Trade Commission’s [advice to businesses](https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business) is simple: if you have no real business need for sensitive personal information, don’t keep it, or even collect it. For a coffee or T-shirt discount:

- **Don’t ask for photos of ID cards.** If someone sends one, delete it, including from the trash.
- **Don’t write down** student numbers, dates of birth or course details.
- **Keep one thing:** the tag that says you checked, and the year.
- **Say what you do** in a line on your student page, such as “We check your school email and don’t keep a copy of your ID.”

Privacy rules differ by country and state, and some students are minors. If you sell to many of them, ask a lawyer what applies.

## Teachers and other groups

Use the same steps with a separate tag, such as `teacher-2027`, and its own segment. You can add both segments to one discount if the offer is the same.

## How Dana handles it now

Dana turned off `STUDENT15` and moved to Level 2. Her poster now says “Email us from your school address for 15% off all year”. She replies to that address, tags the customer `student-2027`, and the discount works only for that segment.

She deleted the ID photos. In August she’ll start a new tag for the next year and switch off the old discount. If requests ever pass what she can check in a few minutes a day, she’ll price a verification service.

For new buyers instead, see [first-order discounts](/blog/shopify-first-order-discount).

For your own team, see [employee discounts on Shopify](/blog/shopify-employee-discount).

## FAQ

### How do I verify students on Shopify without an app?

Have them email you from their school address, reply to that address, and tag their customer profile. Then limit the discount to a segment of customers with that tag.

### Does Shopify have a built-in student discount?

No built-in student check, but its discounts can be limited to a customer segment, which is what you need once you’ve checked someone.

### How do I stop students sharing the code?

Limit the discount to a segment, or give each student a unique code that works once. A shared code can always be passed on.

### Can first-time customers use a segment discount?

Only if they already have a customer profile in the segment. Add and tag them before they order.

**Related:** [Stop Shopify Discount Codes Leaking to Coupon Sites](/blog/shopify-discount-code-leaks) · [Bulk Discount Codes on Shopify: Generate Thousands](/blog/shopify-bulk-unique-discount-codes) · [Send Unique Discount Codes to Customers on Shopify](/blog/shopify-send-unique-discount-codes) · [Shopify Flow Tags: Auto-Tag Customers and Orders](/blog/shopify-flow-tag-customers-orders)
