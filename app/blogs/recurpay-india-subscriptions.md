---
title: "Shopify Subscriptions in India: Recurpay, Razorpay, UPI"
description: "Shopify subscriptions in India: why the usual gateway rule is a problem, what Recurpay says about Razorpay, Cashfree, PayU and UPI, and the questions to ask first."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Shopify India", "Payments"]
keywords: ["shopify subscriptions india", "recurpay razorpay", "upi autopay subscription shopify", "recurring payments india shopify"]
readingTime: "6 min read"
cover:
    url: "/blog/recurpay-india-subscriptions.webp"
    alt: "Poster-style cover for Shopify Subscriptions in India: Recurpay, Razorpay, UPI"
---

Running Shopify subscriptions in India hits a wall that US guides skip: the payment gateways Shopify requires for subscription apps start with Shopify Payments, which isn’t available in India. Recurpay’s website names Indian gateways, so this guide sets out what Recurpay’s help center and website actually say, what they don’t, and the questions to put to Recurpay before you commit.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement. We have no tie to the other apps named here either, or to Razorpay, Cashfree or PayU.

**Sources checked on December 15, 2026.** For the full app overview, see [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review).

## Rohan’s situation

Rohan Mehta runs Daily Brew Co., a Pune coffee brand selling on Shopify. Regulars reorder the same 250 g bag every month, and he wants to turn them into subscribers. Most of his customers pay by UPI, and his store already takes payments through an Indian gateway. His first question is simple: will a subscription app even work with that?

## The gateway rule for Shopify subscriptions in India

Recurpay’s [Shopify subscription requirements article](https://help.recurpay.com/en/articles/8942805-shopify-subscription-requirements) (updated January 2026) lists Shopify’s rule for third-party subscription apps. Your store must use one of:

- Shopify Payments
- PayPal Express
- Authorize.net
- Adyen
- Stripe, which is only available to some merchants

Shopify Payments isn’t available in India; it doesn’t appear on [Shopify’s supported countries page](https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries). The article suggests setting up Shopify Payments in test mode if you plan to activate a gateway later. That doesn’t help an Indian store that can’t activate Shopify Payments at all.

**For Rohan:** none of the five gateways is the one his store uses today, so the standard Shopify-checkout route doesn’t fit him as documented.

## What Recurpay says about Razorpay, Cashfree and PayU

Recurpay’s website has partner pages for three Indian gateways. They are marketing pages, so treat every line as Recurpay’s claim:

| Page | What it claims |
|---|---|
| [Razorpay subscriptions](https://www.recurpay.com/razorpay-subscriptions-with-recurpay) | Razorpay and Recurpay handle “the RBI-mandated process for recurring payments” together. Payment modes: “Debit Card, Credit Card, UPI, Wallet, and Cash on Delivery (COD)”. |
| [Cashfree subscriptions](https://www.recurpay.com/cashfree-subscriptions-with-recurpay) | The two offer “a full payment solution” for subscription businesses and handle the RBI-mandated process. |
| [PayU subscriptions](https://www.recurpay.com/payu-subscriptions-with-recurpay) | UPI options include Google Pay, PhonePe, BHIM, Paytm, Amazon Pay, WhatsApp Pay and any custom UPI ID. |

Each page lists a resource called “Connect your [gateway] account with Recurpay”. We couldn’t find a matching article among the help center’s public articles. None of the pages uses the term “UPI Autopay” or explains how customers approve a recurring mandate. The pages describe the RBI process only as something the two companies handle together.

## The separate Recurpay checkout

The help center does describe a “Recurpay checkout”, separate from Shopify’s checkout:

- The [mobile app article for Recurpay checkout](https://help.recurpay.com/en/articles/7109074-integrate-recurpay-with-your-mobile-app-using-recurpay-checkout) says its steps apply “only for Recurpay checkout”. Subscription items carry a `_PlanId` line item property, and Recurpay’s Initiate Checkout API returns a checkout URL.
- The [domain article](https://help.recurpay.com/en/articles/5697508-how-to-connect-your-domain-with-recurpay-through-bigrock) says a domain connection “is only required if you are using Recurpay checkout”. You add an A record for a `recurpay` host, then go to **Settings > Integrations** and click **Connect your domain**.
- The [discounted cart price article](https://help.recurpay.com/en/articles/12058021-showing-discounted-price-on-cart-page-for-recurpay-checkout) covers showing subscription discounts in the cart for Recurpay checkout.

None of these articles says whether Indian gateways run through Recurpay checkout. Don’t assume it either way; ask Recurpay.

## What happens when a renewal fails

These articles are general and don’t mention Indian gateways:

- **Failed payments:** Recurpay pauses the subscription and emails the customer a secure link to update payment details ([failed payments article](https://help.recurpay.com/en/articles/12344446-when-payments-fail-a-merchant-s-guide-to-managing-refunds-on-recurpay)).
- **Smart Renewals:** retries failed renewals on a schedule you set under the revenue booster settings ([Smart Renewals article](https://help.recurpay.com/en/articles/12680012-how-smart-renewals-help-reduce-failed-payments-and-churn)).
- **Refunds:** the failed payments article says refunds aren’t managed by Recurpay; you issue them from **Orders** in the Shopify admin.
- **Payment link:** when you send a customer a link to change payment details, the [payment mode article](https://help.recurpay.com/en/articles/7434010-how-to-change-payment-mode-and-card-details-for-a-customer) says the Shopify payment link is valid for 8 hours.

Whether each of these works the same way for a UPI or wallet subscriber isn’t stated.

## Pricing

Recurpay’s [pricing page](https://www.recurpay.com/pricing) lists Launch at $9 per month, Grow at $19 and Scale at $99, each with a “BFCM Special: 0% transaction fee”, so the 0% may be a promotion. The [Shopify App Store listing](https://apps.shopify.com/recurpay-subscriptions) shows prices in INR, with a 14-day free trial, and it’s free for development stores. The help center’s older pricing article lists different plans and transaction fees, so check the pricing page and the in-app billing screen before deciding.

## Questions to ask Recurpay before you commit

1. Which Indian gateways can I use with my store today, and how do I connect each one?
2. Do Indian gateways run through Recurpay checkout or Shopify checkout?
3. How does a customer approve a UPI recurring mandate, and what do they see?
4. Are renewals charged automatically for cards, UPI and wallets, or does the customer approve each one?
5. How does COD work for a subscription renewal?
6. Do failed payment emails, Smart Renewals and the 8-hour payment link work the same way on Indian gateways?
7. Where do I issue refunds for orders paid through an Indian gateway?
8. Do I need to connect a domain, and what will customers see in the address bar at checkout?
9. Are there gateway fees on top of Recurpay’s plan, and which plan do I need?

## Mistakes to avoid

- **Assuming Shopify’s subscription checkout will work.** The documented gateway list doesn’t include any Indian gateway.
- **Counting on Shopify Payments test mode.** It’s a stopgap for stores that will activate a listed gateway later.
- **Treating partner pages as setup docs.** They are marketing claims; the help center has no setup guide for them.
- **Forgetting the domain step.** It’s required if you use Recurpay checkout.
- **Quoting the App Store INR price as the plan price.** Use the pricing page and your billing screen.

## How Rohan set it up

Rohan didn’t start with a full launch:

1. He installed Recurpay on a development store, where the listing says it’s free.
2. He sent Recurpay the nine questions above and asked for written answers.
3. Once the gateway connection was confirmed, he ran test subscriptions on a card and on UPI, and checked that each renewal went through.
4. He tested a failed payment to see which email the customer received.
5. He read [GST on Subscription Orders on Shopify](/blog/gst-on-subscription-orders-shopify) to work out how to invoice his monthly bags.

Afterward he keeps an eye on the first real renewal cycle: renewal orders appearing in Shopify, failed payments, and customers who need a new payment link.

Selling milk or other daily essentials? [Daily Milk Subscriptions on Shopify in India: What Works](/blog/milk-subscriptions-shopify-india) covers what changes when deliveries are daily.

## FAQ

### Can I use Shopify subscriptions in India without Shopify Payments?

Shopify’s rule, as Recurpay documents it, needs one of five gateways. Recurpay says it works with Razorpay, Cashfree and PayU, but the help center doesn’t explain how, so confirm it with Recurpay.

### Does Recurpay support UPI Autopay?

Recurpay’s partner pages list UPI as a payment mode and name UPI apps. They don’t use the term UPI Autopay or explain the mandate flow.

### Does Recurpay support cash on delivery?

The Razorpay page lists COD as a payment mode. How COD applies to renewals isn’t documented.

### How much does Recurpay cost in India?

The pricing page lists USD plans from $9 per month. The App Store listing shows INR prices; check your in-app billing screen.

**Related:** [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review) · [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup) · [GST on Subscription Orders on Shopify](/blog/gst-on-subscription-orders-shopify)

*Rohan is a fictional composite, not a real client: we made him up to show how a typical Indian store would weigh these features.*
