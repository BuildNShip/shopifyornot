---
title: "Shopify Payments Can Now Run Alongside Your Existing Provider"
description: "What changed on November 30 and how eligible Shopify stores can evaluate the two-provider setup."
date: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Shopify Updates"
tags: ["Payments", "Checkout", "Shopify Markets"]
cover:
    url: "/blog/shopify-payments-alongside-third-party-provider.webp"
    alt: "Two payment cards beside a contactless card reader on a countertop."
---

Shopify announced on November 30, 2026 that eligible stores can activate Shopify Payments alongside an active direct third-party payment provider. Your existing provider remains the primary processor for credit and debit cards. Shopify Payments can add Shop Pay, digital wallets, and local payment methods, and can retry eligible failed card transactions. Availability depends on your store and whether Shopify Payments is supported in your country. [Shopify announcement](https://changelog.shopify.com/posts/add-shopify-payments-alongside-your-third-party-payment-provider)

## Check eligibility, routing, and fees

Shopify’s Help Center excludes multi-entity setups and limits the arrangement to one active direct third-party provider. Contracted Plus merchants also need eligible payment terms. Payment recovery applies to eligible card transactions and excludes recurring subscription payments, wallet payments, and local payment methods. Shopify currently documents a 1.25% premium on top of its standard rates for transactions it processes under this arrangement, including recovered card payments. Third-party transaction fees still apply to payments processed by the third-party provider, based on your Shopify plan. [Shopify’s eligibility, routing, and fee documentation](https://help.shopify.com/en/manual/payments/shopify-payments/using-shopify-payments-with-a-third-party-provider)

## What to check before enabling it

1. Open **Settings → Payments** and look for the activation option. Verify your store's eligibility before changing an existing integration.
2. List the payment methods and fees available for your setup. Identify which provider your team will check when reconciling a transaction.
3. Test the customer checkout and document the refund and payout workflows for both providers. Use your provider's supported testing procedure.
4. Compare which methods shoppers select, along with failed payments and checkout completion. Keep other checkout changes separate if you want a useful comparison.

## Give support and finance the same test record

For each test order, note the selected payment method, the processor shown on the transaction, and where support should look for a refund or dispute. Keep the record beside your payout reconciliation notes. Review [Shopify Protect’s order-level eligibility rules](/blog/shopify-protect-fraud-chargebacks) before counting on reimbursement, and revisit your checkout checklist when [rolling out another market](/blog/creative-cables-shopify-market-rollout).

## FAQs

### Do I have to remove my current processor?
Eligible stores can keep their direct third-party provider as the primary card processor.

### Can every Shopify store use both providers?
Check that your store is in a supported country, has an active direct provider, and uses a single-entity setup. If you have a Shopify Plus contract or custom payment rates, confirm the terms with Shopify.

### Will conversion improve?
Shopify describes capabilities this setup can add. Your own results depend on payment behavior, fees, and your checkout baseline.

### Does adding Shopify Payments make every order eligible for Shopify Protect?

Check the protection status on each order and the rules for the program it falls under. Adding Shopify Payments alone doesn’t establish coverage.
