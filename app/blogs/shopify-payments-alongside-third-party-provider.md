---
title: "Shopify Payments Alongside a Third-Party Provider"
description: "Since November 30, 2026, eligible stores can run Shopify Payments next to their existing provider. Here are the eligibility rules, the 1.25% fee, and our checks."
date: "2026-12-01"
author: "Team ShopifyOrNot"
category: "Shopify Updates"
tags: ["Payments", "Checkout", "Shopify Markets"]
readingTime: "5 min read"
cover:
    url: "/blog/shopify-payments-alongside-third-party-provider.webp"
    alt: "Poster-style cover: Shopify Payments and a second provider both shown at checkout"
---

On November 30, 2026, [Shopify announced](https://changelog.shopify.com/posts/add-shopify-payments-alongside-your-third-party-payment-provider) that eligible stores can activate Shopify Payments alongside an active direct third-party payment provider.

We work with merchants on their Shopify stores, and replacing a card processor that already works is a hard change to argue for. This update means eligible stores do not have to make that choice to get Shop Pay and wallets. It also adds a fee and a second place to reconcile, so it is worth a careful look before you turn it on.

## What changes and what stays the same

| | Under the two-provider setup |
| --- | --- |
| Credit and debit cards | Your existing provider remains the primary processor. |
| Shop Pay, digital wallets, local payment methods | Shopify Payments can add these. |
| Failed card transactions | Shopify Payments can retry eligible ones. |

Availability depends on your store and on whether Shopify Payments is supported in your country.

## Who is eligible?

[Shopify’s eligibility, routing, and fee documentation](https://help.shopify.com/en/manual/payments/shopify-payments/using-shopify-payments-with-a-third-party-provider) sets these limits:

- **One provider only.** The arrangement is limited to one active direct third-party provider.
- **No multi-entity setups.** These are excluded.
- **Contracted Plus merchants** also need eligible payment terms.

## What does it cost?

Shopify currently documents a **1.25% premium on top of its standard rates** for the transactions it processes under this arrangement. That includes recovered card payments. Third-party transaction fees still apply to payments your third-party provider processes, based on your Shopify plan.

Payment recovery has limits too. It applies to eligible card transactions and excludes recurring subscription payments, wallet payments, and local payment methods.

Our view: do the fee arithmetic before the conversion arithmetic. A recovered payment that would otherwise have been lost is probably worth a premium. A wallet payment from a customer who would have paid by card anyway may not be. Which of those you get more of depends on your shoppers, and only your own data will tell you.

## What we would check before enabling it

1. **Find the option.** Open **Settings → Payments** and look for the activation option. Verify your store’s eligibility before you change an existing integration.
2. **List methods and fees.** Write down the payment methods and fees available for your setup. Decide which provider your team checks when reconciling a transaction.
3. **Test the customer checkout.** Document the refund and payout workflows for both providers. Use each provider’s supported testing procedure.
4. **Compare results.** Look at which methods shoppers select, along with failed payments and checkout completion. Keep other checkout changes separate, or you will not be able to tell what caused a difference.

## Give support and finance the same test record

The practical risk with two providers is not checkout. It is the day a customer asks for a refund and nobody knows which dashboard to open. For each test order, we would note:

- the payment method the shopper selected,
- the processor shown on the transaction,
- where support should look for a refund or dispute.

Keep that record next to your payout reconciliation notes so support and finance are working from the same thing.

Two related checks. Adding Shopify Payments does not by itself make an order eligible for chargeback protection, so review [Shopify Protect’s order-level eligibility rules](/blog/shopify-protect-fraud-chargebacks) before you count on reimbursement. And revisit this checklist whenever you are [rolling out another market](/blog/creative-cables-shopify-market-rollout).

## FAQs

### Do I have to remove my current payment processor?

No. Eligible stores can keep their direct third-party provider as the primary card processor.

### Can every Shopify store use both providers?

No. Your store must be in a supported country, have one active direct provider, and use a single-entity setup. If you have a Shopify Plus contract or custom payment rates, confirm the terms with Shopify.

### Will my conversion rate improve?

Not necessarily. Shopify describes capabilities this setup can add. Your results depend on your shoppers’ payment behaviour, the fees, and your checkout baseline.

### Does adding Shopify Payments make every order eligible for Shopify Protect?

No. Adding Shopify Payments alone does not establish coverage. Check the protection status on each order and the rules for the program it falls under.
