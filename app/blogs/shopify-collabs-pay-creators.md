---
title: "Pay Creators in Shopify Collabs: Commissions and Payouts"
description: "How to pay creators in Shopify Collabs: commission rates, the holding period, the 2.9% processing fee, creator payouts, W9 forms, disputes and Flow automations."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Affiliate Guides"
tags: ["Shopify Collabs", "Affiliate Payouts", "Affiliate Marketing", "Shopify Flow"]
keywords: ["pay creators shopify collabs", "shopify collabs commission", "affiliate payouts shopify", "collabs processing fee"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-collabs-pay-creators.webp"
    alt: "Poster-style cover for Pay Creators in Shopify Collabs: Commissions and Payouts"
---

Paying affiliates is where most programs get messy. This guide explains how to pay creators in Shopify Collabs: how commission is earned, how it reaches your Shopify bill, the holding period and processing fee, what creators must do to get paid, how disputes and tax forms work, and which Shopify Flow templates take repetitive tasks off your plate.

Shopify Collabs is an app made by Shopify. Its [App Store listing](https://apps.shopify.com/collabs) says it’s free to install, with a 2.9% commission processing fee on automatic payments, billed in USD. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/promoting-marketing/collabs), not on paid placement.

**Steps checked against the Shopify Help Center on December 15, 2026.** For how Collabs’ pricing compares with other affiliate apps, see [Best Affiliate Marketing App for Shopify](/blog/best-affiliate-apps-shopify).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. Her creators sell a few dozen candles a month between them. She has been paying them by hand at month-end from a spreadsheet, and she wants payouts to happen without her chasing refunds and totals.

## How Collabs commission works

Creators earn commission when their audience buys through their affiliate link or discount code ([paying creators](https://help.shopify.com/en/manual/promoting-marketing/collabs/merchants/payments)). Collabs pays it through your Shopify bill with **automatic payments**, shown as a separate line called **Shopify Collabs Commission**.

Manual payments are no longer available. If you still owe legacy manual payouts, settle them with creators outside Shopify.

The flow, in order:

1. An order comes in through a creator’s link or code.
2. The commission sits in a **holding period**. Canceled and fully refunded orders are canceled automatically, and you can open a dispute.
3. When the period ends, the commission goes on your next Shopify bill, or sooner if you hit your billing threshold.
4. After you pay the bill, Collabs pays creators who have turned on automatic payouts, through PayPal or bank transfer.

## How to pay creators in Shopify Collabs

### 1. Set the commission rate

Commission is set per program. For an invite program, enter the percentage in the **Commission** section when you create or edit it under **Apps > Collabs > Programs**. For open access, set one rate for all products or different rates per collection with **+Add collection** ([Collabs programs](https://help.shopify.com/en/manual/promoting-marketing/collabs/merchants/collabs-programs)). Moving a creator to another program applies that program’s rate.

### 2. Choose the holding period

The default is 30 days. To change it ([automatic payments](https://help.shopify.com/en/manual/promoting-marketing/collabs/merchants/payments#automatic-payments)):

1. Go to **Apps > Collabs** and click **Payments**.
2. Click **Settings**.
3. In **Payment holding period**, enter between 1 and 90 days.
4. Click **Save changes**.

Pick a period that covers your return window. Creators can see your holding period in the **Payment terms** section of your profile.

### 3. Budget for the processing fee and currency

A 2.9% processing fee applies to every automatic commission payment and appears on your Shopify bill. Shopify’s example: on a $100 USD sale with 10% commission, the fee is 29 cents, which is 2.9% of the $10 commission.

Payments are handled in USD and charged in your bill’s currency. If that isn’t USD, local currency conversion fees might apply. Creators who cash out in another currency pay a payout conversion fee themselves.

### 4. Make sure creators turn on automatic payouts

Every creator must activate automatic payouts to get paid. If they haven’t, their commission moves to **Waiting for creator** after the holding period and stays there until they do. Ask them to set it up.

**Don’t pay “Waiting for creator” commission outside Collabs.** It’s paid out automatically once the creator activates payouts, so paying separately can mean paying twice.

### 5. Turn on W9 collection (US merchants)

US-based merchants can have Collabs request W9 forms ([taxes](https://help.shopify.com/en/manual/promoting-marketing/collabs/merchants/payments#taxes)):

1. Go to **Apps > Collabs > Payments > Settings**.
2. In **Creator tax forms**, select **Collect W9 tax forms for all US creators on automatic payments**.
3. Click **Save changes**.

A creator who doesn’t submit a requested W9 has payouts limited to $599.99 USD a year. You might need to issue Form 1099 to creators you pay. Shopify collects and files tax on creator services in certain jurisdictions, but tax obligations remain yours and the creator’s, so check with a tax professional.

### 6. Dispute suspicious commission

You can dispute commission while it’s in the holding period ([payment disputes](https://help.shopify.com/en/manual/promoting-marketing/collabs/merchants/payments#payment-disputes)):

1. On the **Payments** page, open the **Holding period** tab and click the creator.
2. Click **Open dispute** and choose a **Reason for dispute**.
3. Optionally tick **Pause connection with this creator** to cancel their offer and pending gifts.
4. Set the **Orders from** date, write a **Message for the creator**, and click **Confirm**.

### 7. Resolve the dispute

On the **In dispute** tab, click the creator, then **Resolve dispute**. You can:

- Click **Cancel commission**, choosing to stay connected or pause the connection and incentives.
- Select some orders and click **Pay creator** to pay part and cancel the rest.
- Select all orders and click **Pay creator** to pay everything.

The creator is emailed the outcome. Shopify may also open a dispute itself when a creator in an approved partnership breaks the Community Guidelines, for things like discount code leaks or paid ads activity. If you don’t resolve that within 30 days, Collabs pauses the connection and cancels commission, gifts, links and codes.

## What the creator side looks like

Creators set up payouts on the Collabs website under **Settings > Payouts > Activate auto-payouts**, which creates a Hyperwallet account. Their payout method lives in the Shopify Partner Dashboard ([creator payments](https://help.shopify.com/en/manual/promoting-marketing/collabs/creators/payments)).

Timing from their side:

- Commission shows as pending during your holding period.
- After you pay, it moves into their **Next payout**.
- Payouts run twice a month, only when the balance is at least $25.
- Their first automatic payout has an extra 30-day hold.

In the Collabs app, creators see commission as **On hold**, **Billed** or **Disputed** ([creator app](https://help.shopify.com/en/manual/promoting-marketing/collabs/creators/app#view-commissions)). Expect questions about these if a creator’s first payout seems slow.

## Automate the busywork with Flow

Collabs has ready-made [Shopify Flow](https://help.shopify.com/en/manual/promoting-marketing/collabs/merchants/flow) templates, found under **Settings > Integrations** in Collabs, or in Flow under **Browse Templates** filtered to **Collabs**:

- **Automatically approve an applicant**
- **Export approved applicants to Klaviyo**
- **Follow-up on a gift**
- **Congratulations on first sale**, an automatic email after a creator’s first attributed sale

You can also build custom workflows, such as tagging orders attributed to Collabs. The Help Center says Flow is free on the Basic, Grow, Advanced and Shopify Plus plans. Our [Shopify Flow Review: Free Automation for Shopify Stores](/blog/shopify-flow-app) covers Flow itself.

## Mistakes to avoid

- **Paying outside Collabs.** It can double-pay creators in **Waiting for creator**.
- **A holding period shorter than your returns.** Only orders canceled or fully refunded during the period are canceled automatically.
- **Ignoring the fee in your rate.** The 2.9% sits on top of the commission you set.
- **Missing the dispute window.** Disputes only work while commission is in the holding period.
- **Uninstalling with commission pending.** Commission in the holding period is added to your next bill, and disputed payments are canceled ([uninstalling](https://help.shopify.com/en/manual/promoting-marketing/collabs/merchants/uninstall)).

Maya set a 30-day holding period to match her return policy, turned on W9 collection, and enabled the “Congratulations on first sale” template so new creators hear from her the day they earn.

## FAQ

### How much does Collabs charge to pay creators?

A 2.9% processing fee on each automatic commission payment, on your Shopify bill.

### Can I still pay creators manually?

No. Manual payments are no longer available in Collabs. Settle any legacy manual payouts outside Shopify.

### When do creators get paid?

After the holding period ends and you pay the Shopify bill that includes the commission. Creator payouts then run twice a month once their balance reaches $25.

### Why is a creator’s commission “Waiting for creator”?

They haven’t activated automatic payouts. Ask them to, and don’t pay them outside Collabs.

**Related:** [Start an Affiliate Program With Shopify Collabs](/blog/shopify-collabs-setup) · [Find and Manage Creators With Shopify Collabs](/blog/shopify-collabs-recruit-creators) · [Shopify Flow Review: Free Automation for Shopify Stores](/blog/shopify-flow-app)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
