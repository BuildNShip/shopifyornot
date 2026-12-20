---
title: "Shopify Store Has Traffic but No Sales? Start Here"
description: "Visitors but no orders on Shopify? Work through these checks in order: is the traffic real, can people buy, where do they leave, and is the offer clear."
date: "2026-11-09"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Conversion Optimization", "Shopify Analytics", "Product Pages", "Checkout"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-traffic-but-no-sales.webp"
    alt: "Poster-style cover: a funnel from plenty of visitors to almost no orders"
---

A store with visitors and no orders has one of four problems: the traffic is not real buyers, something stops people from buying, the pages do not answer their doubts, or the offer is not good enough. Those are in order of how cheap they are to check, and that is the order to work through them.

We run a store and work with merchants on theirs. The mistake we would steer anyone away from is starting at the bottom of that list: redesigning the store or cutting prices before confirming that a real person can complete a purchase.

**Shopify documentation checked December 5, 2026.**

## Check 1: Is the traffic real, and is it the right traffic?

### Filter out bots

Not every session is a person. Shopify’s reports have a **Human or bot session** filter, under **Analytics → Reports → Controls → Filters**, as its [bot filtering documentation](https://help.shopify.com/en/manual/intro-to-shopify/bots/bot-filtering) explains. Set it to Human and look at your sessions again. Shopify’s own guidance for a low conversion rate is to do this first.

### Look at where visitors come from

Open the acquisition reports, which [Shopify documents](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/acquisition-reports) as including sessions by referrer and sessions by location.

- **Traffic from countries you do not ship to** will never convert.
- **Traffic from a viral post or a broad ad audience** is mostly curious, not shopping.
- **Traffic landing on the homepage from an ad for one product** has to find that product again.

A thousand visitors who were never going to buy tell you nothing about your store. If most of your traffic is one of these, fix the targeting before you touch a page.

### Be honest about the numbers

Small numbers mislead. If your store had 200 human sessions last month, then zero, one, or three orders are all ordinary outcomes, and you cannot conclude much from any of them. You need more of the right visitors before the funnel can tell you anything.

## Check 2: Can a person actually buy?

This takes fifteen minutes and finds the most expensive problems. Do it on a phone, on mobile data, not signed in to your admin.

1. Find a product from the homepage.
2. Choose a variant and add it to the cart.
3. Go to checkout.
4. Enter an address in your main market.
5. Look at the shipping options and prices.
6. Look at the payment methods offered.
7. Place a test order, following [Shopify’s test order guidance](https://help.shopify.com/en/manual/checkout-settings/test-orders).

Things that stop orders outright:

- no shipping rate for the customer’s region, so checkout cannot continue;
- a shipping price that is a shock compared with the product price;
- the payment method your market expects is missing;
- the store still has a password page, or a product is not available on the online store sales channel;
- a variant that shows as available and cannot be added.

One warning from Shopify’s guidance: customers cannot place live orders while your payment provider is in test mode. If you tested recently, confirm test mode is off. It is a simple thing to leave on.

## Check 3: Where do people leave?

Now use the funnel. The **Conversion rate breakdown** report, under **Analytics → Reports** in the Behavior category, shows sessions, cart additions, reached checkout, and completed checkout, per [Shopify’s behavior reports documentation](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/behaviour-reports).

Shopify’s [field definitions](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/analytics-fields) include its own short diagnosis for each weak step, and we agree with it:

| What you see | Where to look |
| --- | --- |
| Few sessions at all | Check the cookie banner; sessions are only counted with consent |
| Sessions, but few add to cart | The product page |
| Adds to cart, but few reach checkout | The cart, and the product page |
| Reach checkout, but few complete | Shipping cost, payment methods, and checkout errors |

Remember that Shopify divides every step by total sessions. To see the real drop at each step, divide it by the step before; our [prioritisation guide](/blog/prioritize-shopify-conversion-work) walks through the arithmetic.

## Check 4: Does the product page answer the doubt?

If people view products and do not add to cart, the page is not giving them enough to decide. Look at one product page on a phone and ask:

- Can I tell what this is, what it costs, and what is included, without scrolling far?
- Do the images show size and how it is used?
- When will it arrive, and what does delivery cost?
- Can I return it?
- Is there any sign that other people have bought it?
- Who is selling this? Is there an address, a contact method, a real About page?

That last one matters more for a new store than an established one. A shopper who has never heard of you is deciding whether you are safe to pay. Clear policies and a real way to reach you do more than a page of badges.

Our [30-minute product page audit](/blog/shopify-product-page-audit) is a structured version of this check. If customers have been asking you questions, those questions are your fix list; see [using support questions to fix your pages](/blog/shopify-support-questions-page-fixes).

## Check 5: Is it the offer?

If the traffic is right, the store works, and the pages are clear, what remains is the offer: the product, the price, and the shipping cost together.

- Search for your product the way a customer would and look at what else they see.
- Compare your **delivered** price, including shipping, not just the list price.
- Ask whether a stranger can tell why to buy from you and not the first alternative.

We would look at this last, not because it matters least, but because it is the hardest to change and the easiest to blame. Cutting prices does nothing if the real problem is a shipping rate that does not load.

## What not to do yet

Until the checks above are done, we would hold off on:

- **A redesign.** It changes everything at once and tells you nothing. If you do plan one, see [what to test first](/blog/shopify-tests-before-redesign).
- **More ad spend.** It sends more people into the same problem.
- **A discount.** It lowers your margin and does not fix a broken checkout.
- **More apps.** Pop-ups and countdown timers do not fix a missing shipping rate.

## A one-page record to keep

| Check | Result | Date |
| --- | --- | --- |
| Human sessions last 30 days | | |
| Top three traffic sources | | |
| Test order completed on mobile | | |
| Step with the largest drop | | |
| First fix made | | |

Fill it in before you change anything, then again a few weeks after your first fix.

Shoppers also look for a way to reach you before they buy. See [fixing your store’s contact information](/blog/shopify-customers-cant-contact-store).

## FAQs

### Why is my Shopify store getting visitors but no sales?

Usually for one of four reasons: the traffic is not real or not relevant, something blocks the purchase, the product pages leave doubts unanswered, or the offer is weak. Check them in that order.

### What is the first thing to check?

That a real person can complete an order on a phone, including shipping rates and payment methods for your main market.

### How much traffic do I need before I worry about conversion?

There is no fixed number, but with only a few hundred human sessions, zero or a handful of orders are both ordinary outcomes and tell you little.

### Should I lower my prices?

Not first. Confirm the traffic is relevant, the checkout works, and the page is clear before changing the offer.

### Does bot traffic affect my conversion rate?

Yes. Bots add sessions without adding orders. Filter reports to human sessions before judging your rate.
