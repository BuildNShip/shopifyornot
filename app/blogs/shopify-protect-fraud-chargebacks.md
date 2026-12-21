---
title: "Shopify Protect: Fraud Checks and Chargeback Coverage"
description: "Learn what Shopify Protect blocks, which fraud chargebacks qualify for reimbursement, and how to review AI dispute evidence and test Rule Builder."
date: "2026-12-03"
author: "Team ShopifyOrNot"
readingTime: "5 min read"
category: "Shopify Updates"
tags: ["Shopify Protect", "Shopify Payments", "Fraud Prevention", "Chargebacks"]
cover:
    url: "/blog/shopify-protect-fraud-chargebacks.webp"
    alt: "Poster-style cover: order risk checked and an eligible order protected"
---

A fraudulent order can cost you the merchandise, the shipping, and the time you spend responding to the dispute. Shopify’s Fall ’26 Edition grouped its fraud and dispute tools under **Shopify Protect**. We think the new name makes it easy to assume more is covered than actually is, so we separate three decisions: whether Shopify stops the payment, whether your team should fulfill an order, and whether Shopify will reimburse a chargeback. [Shopify’s Fall ’26 Edition](https://www.shopify.com/editions/fall2026)

**Checked December 5, 2026.** We run a Shopify store and work with merchants on theirs. This guide is our reading of Shopify’s announcement, its current Help Center documentation, and the Rule Builder app listing, plus how we would act on them. Check the protection status and dispute details on the individual order before making a fulfillment or reimbursement decision.

## What Shopify Protect does before and after an order

| When it happens | What Shopify does | What your team should check |
| --- | --- | --- |
| At checkout | Shopify Payments can stop some high-risk attempts before an order is created. | Review **Orders → Abandoned checkouts → Blocked** if a shopper reports a payment failure. |
| Before fulfillment | Fraud analysis provides risk indicators and, for eligible online card orders, a risk recommendation. | Review the fraud recommendation and the separate **Shopify Protect** status. |
| After a dispute | Shopify Payments can prepare an AI-written defense and add relevant payment or delivery evidence. | Check the reason, response deadline, tracking, and evidence in the dispute record. |
| When reimbursement applies | Eligible, protected orders can receive reimbursement for qualifying fraud or unrecognized-payment chargebacks. | Confirm that the order is protected and that the dispute reason qualifies. |

A blocked checkout has no order-level fraud recommendation because no order was created. If the blocked checkout timeline specifies high fraud risk, Shopify says the payment wasn’t captured. Start there before asking your fulfillment team to investigate an order it can’t find. [Shopify fraud analysis](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis) · [Shopify’s checkout troubleshooting guide](https://help.shopify.com/en/manual/checkout-settings/troubleshooting-checkout-payments)

## What’s available and what’s still rolling out

Shopify documents high-risk blocking on some Shopify Payments checkout attempts. It also says that Shopify Payments can draft a defense for card chargebacks and inquiries using AI. Its November 25 update says eligible payment evidence, such as verification results or 3D Secure details when available, is added to responses for fraud and unauthorized-payment disputes. The Fall ’26 Edition also announced automatic carrier proof of delivery for claims that an order didn’t arrive. Shopify’s Help Center says tracking details can be included automatically and that some carriers supply a delivery photo. Review the file and add your own photo or signature if the carrier’s proof is missing. [Shopify’s payment verification update](https://changelog.shopify.com/posts/fraud-and-unauthorized-chargebacks-now-include-payment-verification-proof) · [Shopify’s chargeback response guidance](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process) · [Fall ’26 Edition](https://www.shopify.com/editions/fall2026)

**Broader reimbursement beyond Shop Pay is still listed as coming soon.** Shopify’s existing Help Center guidance describes coverage for eligible Shop Pay orders and separately documents coverage for Managed Markets orders processed through Shopify Payments. Using Shopify Payments alone doesn’t establish that a particular order is covered. [Shopify’s current protection requirements](https://help.shopify.com/en/manual/payments/shop-pay/shopify-protect/protect-order-with-shopify-protect)

Shopify says its checkout defenses use signals gathered across its network and that Shopify Payments blocks more than 12,000 high-risk payments per minute. That’s Shopify’s platform-wide figure. For your store, track blocked payments, manual reviews, and chargeback reasons separately so you can see where your own losses and workload come from. [Shopify’s Fall ’26 announcement](https://www.shopify.com/news/fall-26-edition-merchant)

## How to test a fraud rule before blocking orders

**Shopify Protect: Rule Builder** can block a payment, request 3D Secure authentication, or hold an order for review. Shopify’s launch post links to a waitlist. Check the app listing and your Shopify admin for your store’s access. The App Store lists it as free to install with a charge of **US$0.07 per screened transaction** as of December 5. Confirm billing in your store before enabling it. [Shopify’s Rule Builder announcement](https://www.shopify.com/blog/introducing-shopify-protect) · [Rule Builder App Store listing](https://apps.shopify.com/shopify-protect)

We would not let a new rule block orders on day one. Our order of work:

1. **Start with one rule and one decision.** If you’re unsure how many legitimate orders a rule will affect, consider a review hold and assign a person to clear the queue before fulfillment.
2. **Preview it against the past 90 days of orders.** Pull a sample of orders the rule would have caught, including orders your team fulfilled successfully. Count good orders flagged for review alongside the fraud cases it would have caught.
3. **Check the cost at your expected volume.** At the listed rate, 10,000 screened transactions would cost US$700 before any applicable taxes or other charges. Budget against the number screened.
4. **Review the results after rollout.** Track holds, review time, and orders released after review. Use the app’s alerts and Shopify Analytics to investigate changes in how often the rule fires.

## What Shopify Protect covers

For the documented US Shop Pay protection, eligible orders generally need to contain physical items requiring shipping. Fulfill with valid tracking from a supported carrier within **seven days** of the order date, and make sure the carrier marks the shipment in transit within **ten days**. Changing the shipping address after checkout voids coverage. Shop Pay Installments orders are ineligible, and this Shop Pay protection requires a US business location and a US Shopify Payments account. Check the actual protection status on the order before relying on reimbursement. [Shopify’s fulfillment and eligibility requirements](https://help.shopify.com/en/manual/payments/shop-pay/shopify-protect/protect-order-with-shopify-protect)

Qualifying fraudulent or unrecognized-payment chargebacks on protected orders can be reimbursed. Claims such as **item not received**, **product damaged**, or **item not as described** fall outside this Shop Pay protection. For those disputes, keep the evidence that matches the claim, such as carrier delivery records, the product details shown at purchase, or the customer’s support conversation. [Shopify’s chargeback coverage guide](https://help.shopify.com/en/manual/payments/shop-pay/shopify-protect/addressing-chargebacks)

## A separate checkout update for international stores

The same Edition announced seven local payment methods: Alipay, WeChat Pay, MB WAY, OXXO, Satispay, Scalapay, and GrabPay. If a method matters for one of your markets, check whether it’s available in **Settings → Payments**, then test checkout with that market’s supported country and currency. [Shopify’s Edition announcement](https://www.shopify.com/news/fall-26-edition-merchant) · [Shopify’s local payment method requirements](https://help.shopify.com/en/manual/payments/shopify-payments/local-payment-methods)

If you already use a third-party processor, see our [guide to using Shopify Payments alongside an existing provider](/blog/shopify-payments-alongside-third-party-provider).

## Make the order decision explicit

In your review queue, record the fraud recommendation, the separate protection status, the action taken, and the person who cleared the order. For merchandise disputes, make sure the product details shown at purchase are easy to retrieve. Our [mobile product page audit](/blog/shopify-product-page-audit) covers variant selection and the delivery and returns information a buyer can see.

If buyers report scam calls, see [what to check after spam calls](/blog/customers-spam-calls-after-shopify-order).

Be careful with address swaps after payment: see [changing the shipping address on an order](/blog/change-shipping-address-shopify-order).

## FAQs

### Does Shopify Protect reimburse every Shopify Payments chargeback?

No. Reimbursement depends on the order’s protection status and the chargeback reason. Check the order itself and the eligibility rules for the program that applies to it.

### Is Shopify Protect: Rule Builder free?

It’s free to install, but not free to use. The Shopify App Store listed a US$0.07 fee per screened transaction when we checked on December 5, 2026. [Rule Builder App Store listing](https://apps.shopify.com/shopify-protect)

### What should I do when Shopify flags an order as high risk?

Review the indicators and put the order through your fraud review process before fulfillment. If the payment was blocked at checkout, look for it in the **Blocked** view of abandoned checkouts. [Shopify fraud analysis](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis)

### Can AI dispute help guarantee that I win a chargeback?

No. Shopify helps prepare evidence and a response, but the cardholder’s bank decides the dispute. Review the response for accuracy and add evidence specific to the claim before the deadline. [Shopify chargeback process](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process)
