---
title: "Shopify Rollouts: Launches, Events and A/B Tests"
description: "What Shopify Rollouts is and how we would use it to schedule theme changes, run a weekend sale, and A/B test a store. With plan limits and a checklist."
date: "2026-12-05"
readingTime: "8 min read"
author: "Team ShopifyOrNot"
category: "Shopify Updates"
tags: ["Shopify Rollouts", "Shopify Markets", "Shopify Themes", "A/B Testing", "Conversion Optimization"]
cover:
    url: "/blog/shopify-rollouts-banner.webp"
    alt: "A laptop and phone displaying a sample storefront beside a calendar and clock."
---

Shopify Rollouts lets you schedule changes to your online store, run a temporary campaign, or show two versions of a change to different shoppers. You’ll find it under **Markets → Rollouts** in Shopify admin. Depending on the change, you can coordinate your theme, checkout and customer accounts, discounts, and product catalogs in one rollout. [Shopify Rollouts overview](https://help.shopify.com/en/manual/markets/rollouts)

Think of a weekend sale. You want a new homepage banner and an eligible discount to start at the same time, then the banner to come down on Sunday night. An Event lets you schedule those changes together. If your question is whether clearer delivery information helps more shoppers buy, use an Experiment to compare versions with live traffic.

**Shopify documentation checked December 5, 2026.** We run a Shopify store and work with merchants on theirs, and this guide is how we would approach Rollouts based on Shopify’s documentation. The examples are illustrative workflows. They contain no measured conversion results.

## What problem does Shopify Rollouts solve?

Store changes often come with three questions. When should the change go live? What should shoppers see when it ends? How will you know if it worked? Rollouts gives your team one place to put those decisions before publishing.

That matters if you’ve ever had to ask one person to update the homepage, another to activate a discount, and someone else to switch everything back after a sale. It also helps when comparing the week before a design change with the week after would be misleading. Different ads, products, or traffic can explain the difference. A simultaneous A/B test gives you a cleaner comparison.

## Launch, Event, or Experiment?

| Choose | When to use it | Merchant example |
| --- | --- | --- |
| **Launch** | You’ve approved a permanent change and know when it should publish. | Switch to a tested theme on Tuesday morning while your team is online. |
| **Event** | You want a change to apply for a fixed window and roll back when it ends. | Show a weekend sale banner and activate a related discount. |
| **Experiment** | You want to compare your current experience with a new version using live traffic. | Test whether moving the delivery estimate closer to the buy button helps shoppers complete a purchase. |

The row we would read twice is Launch. A Launch merges changes permanently at the scheduled time. Shopify says you can’t use Rollouts to revert it after it ends. Keep a known-good version and agree on how your team would restore it before publishing a major redesign. [Shopify’s rollout setup and scheduling guidance](https://help.shopify.com/en/manual/markets/rollouts/create-a-rollout)

## Who can use Shopify Rollouts?

Shopify documents Rollouts on **Basic and higher**, with **Experiments on Grow and higher**. A small store can get practical value from scheduling a sale or publishing a redesign at a staffed hour, even if it gets too few orders to reach a useful conclusion from an A/B test. [Shopify’s plan and permissions requirements](https://help.shopify.com/en/manual/markets/rollouts/requirements-and-considerations)

If you sell internationally, check the **Eligibility** shown in the rollout. The changes you add determine eligible markets. Shopify says a full theme replacement applies across all markets. You can’t manually target a rollout by customer tag, customer segment, or device. [Shopify’s audience and targeting settings](https://help.shopify.com/en/manual/markets/rollouts/create-a-rollout)

## How to set up your first Shopify Rollout

1. **Write down the intended outcome.** For a weekend sale, spell out the homepage change, the discount customers should get, and what should happen when the sale ends.
2. **Prepare the changes.** For a theme swap, add the replacement theme to your store first. For a banner edit, Shopify says to save the rollout before editing the main theme in it.
3. **Create the rollout.** In Shopify admin, go to **Markets → Rollouts → Create rollout**. Name it so a teammate can tell what it does, choose the type, then add the changes.
4. **Check eligibility, traffic, and timing.** Review which markets the draft can reach. Shopify schedules using your **store’s time zone**. For an Event, confirm the start time, end time, and what Shopify says will happen when it ends.
5. **Preview the buyer’s journey.** On a phone, visit the storefront, add the qualifying product, and check the discount, shipping, and order total. Test a cart that should be ineligible too. If you changed a product template, use this [mobile Shopify product page audit](/blog/shopify-product-page-audit).
6. **Assign someone to check it live.** Have a teammate verify the actual storefront at the start and end of the rollout. Give them the plan for handling a missing discount, an incorrect price, or a checkout problem. [Shopify’s full rollout setup instructions](https://help.shopify.com/en/manual/markets/rollouts/create-a-rollout)

**A discount can have two schedules.** This is the detail we would check first on any sale. Shopify says a discount keeps its own active dates independently of a rollout. If those dates extend beyond the Event, the offer can still be active after the banner rolls back. Check both schedules before making a promise in an ad or email. If the offer involves free shipping, test addresses and mixed carts using the [Shopify free-shipping threshold guide](/blog/shopify-free-shipping-threshold). [Shopify rollout discount considerations](https://help.shopify.com/en/manual/markets/rollouts/requirements-and-considerations)

## A weekend sale plan you can copy

Say you sell home goods and want to give shoppers 15% off a selected collection from Friday evening to Sunday night. Use an **Event** for the promotional banner and discount. Keep the rest of the storefront steady so your team can tell why an order did or didn’t qualify.

| When | What to check | What success looks like |
| --- | --- | --- |
| Before launch | Check the dates on the Event and the discount. Preview a qualifying basket and a basket with only excluded items. | The banner describes the same offer that checkout applies. |
| Just after launch | Open the store on a phone and follow the link from your campaign email or ad. | The link lands on the intended collection, and the offer works where you advertised it. |
| Just after the Event ends | Reopen the campaign link and try the same qualifying basket. | The regular storefront is back, and the expired offer no longer applies. |

Assign one person to run those three checks and give support the expected outcome for each basket. If shoppers still get the discount after the banner disappears, inspect its own active dates first. If a catalog price is involved, check the storefront and any connected feeds separately. [Shopify’s rollout and discount considerations](https://help.shopify.com/en/manual/markets/rollouts/requirements-and-considerations)

## How to run an A/B test you can learn from

![Two product page mockups show a delivery note below the buy button in one version and above it in the other.](/blog/shopify-rollouts-ab-test.webp)

*Illustration of a one-change test. Both versions sell the same item at the same price.*

Suppose support keeps getting asked whether a mug will arrive before customers need it. Keep the product, price, photos, and offer the same. In the **control**, leave the delivery note where it is. In the **treatment**, move the same information directly above the buy button. Now you have one question to answer. Does making delivery information easier to find change purchase behavior?

- **Pick one primary metric before starting.** For this example, use online store conversion rate. Check add-to-cart and reached-checkout rates for clues about where behavior changed. Review support questions separately.
- **Know the difference between allocation and split.** With 40% of eligible traffic allocated to an Experiment and a 50/50 split, the intended exposure is 20% of eligible visitors in the control and 20% in the treatment. The rest are outside that Experiment. Overlapping rollouts can change the traffic received.
- **Give the test enough time and orders.** Set your review window and the size of improvement worth acting on before launch. A few early sales can swing the percentages on a low-volume store. Review the confidence interval alongside the observed change. If the data still allow both a meaningful gain and a meaningful loss, call the result inconclusive.
- **Change one thing when you want to learn which thing worked.** A new photo, a lower price, and a different delivery message can be tested as a package, but the outcome won’t isolate any one of those changes. [Shopify’s rollout analytics and metrics](https://help.shopify.com/en/manual/markets/rollouts/analytics)

### What an early lead can look like

Suppose 20 out of 1,000 sessions buy in the control and 24 out of 1,000 buy in the treatment. The treatment shows **2.4% conversion versus 2.0%**. That’s a **20% relative lift**, but the displayed gap comes from just four additional orders. Review Shopify’s confidence interval before deciding whether the result is consistent with a real improvement. Our own rule for a low-volume store: if it rarely gets enough orders for a useful test, start by fixing clear problems you can reproduce, such as shipping information that’s hidden on mobile.

## When to use Rollouts and when to evaluate an app

Use Shopify’s built-in tools when you can state your goal as a scheduled change or a comparison that Shopify’s audience settings and metrics can answer. For example, “Does the new product page convert more online store sessions into orders?” fits a theme Experiment.

Consider a specialist tool if you need to **assign the test only to mobile visitors**, test an **independent shipping threshold**, or report a **custom goal** that Shopify’s rollout report doesn’t expose. Write down the required audience, change, and metric before comparing tools. Shopify does let you test some catalog changes, so check whether a market catalog already supports your price or availability scenario before buying a separate tool. [Shopify’s rollout targeting settings](https://help.shopify.com/en/manual/markets/rollouts/create-a-rollout) · [Shopify’s rollout metrics](https://help.shopify.com/en/manual/markets/rollouts/analytics)

## What to check before relying on Rollouts

- **Theme and checkout compatibility.** Vintage themes and edits to Liquid templates aren’t supported within Rollouts. Theme and checkout configuration changes apply to the online store. Custom and headless checkouts aren’t supported for those changes.
- **Storefront versus other channels.** Experiments and rollouts below 100% traffic apply only to the online store. At 100%, supported catalog changes can also reach channels such as POS or Google & YouTube feeds, depending on the catalog’s setup. Channel updates and reversions can wait for their next sync.
- **Catalog rollback.** Ending an Event can restore a catalog’s active or draft status. Edits you made to the catalog while the Event was running stay in place.
- **Offer leakage.** Shoppers can share a discount code that they see during a test. If you need a clean comparison, account for that in the design. Shopify also says rollout and treatment IDs aren’t automatically sent to GA4. [Shopify’s rollout limitations](https://help.shopify.com/en/manual/markets/rollouts/requirements-and-considerations) · [Shopify’s analytics guidance](https://help.shopify.com/en/manual/markets/rollouts/analytics)

## Troubleshooting common rollout problems

- **The discount is missing from the picker.** Check that it exists and isn’t already attached to another unended rollout.
- **The wholesale catalog is missing.** Shopify lists catalogs created for markets. Archived catalogs and B2B catalogs created for company locations are excluded.
- **The Experiment has fewer visitors than expected.** Check which changes determine the eligible audience and whether other rollouts overlap. Compare Shopify’s rollout analytics with the same date range and eligible audience before investigating a discrepancy.
- **You’re about to publish another theme.** Check active and scheduled rollouts first. Coordinate the publish with the rollout owner so they can review the effect on any theme changes or experiments. [Shopify’s setup guide](https://help.shopify.com/en/manual/markets/rollouts/create-a-rollout) · [Managing Rollouts](https://help.shopify.com/en/manual/markets/rollouts/managing-rollouts)

## FAQs

### Do I need Shopify Plus to use Rollouts?

No. Shopify documents Launches and Events for Basic and higher plans. Experiments require Grow or higher. Check the requirements of the feature you’re changing too. Access to Rollouts doesn’t unlock checkout customizations that your plan doesn’t otherwise support.

### Can I schedule a Shopify theme to publish and switch back automatically?

Yes. Use an **Event** for a temporary theme change and set an end time. Use a **Launch** for a permanent switch. Check the end behavior shown in admin before you schedule.

### Can I run a gradual rollout to a small group of shoppers?

Yes. You can assign a percentage of eligible traffic. Shopify requires a start and end time when allocation is below 100%. For a permanent release after that trial, review the outcome and use a Launch when you’re ready.

### Can I run Shopify Rollouts without knowing statistics?

Yes. You can schedule a Launch or Event without interpreting experiment results. For an A/B test, start with a clear question, choose a metric in advance, and check whether the result is precise enough to guide a decision. Low traffic can leave the answer uncertain.

### What should I check for SEO before a theme rollout?

Check that important product and collection pages still load and that navigation, title tags, canonical URLs, and indexing settings behave as intended. If any page URLs change, map the old URLs to their new destinations and verify the redirects after launch. [Google’s guidance on site moves and URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

For your first rollout, schedule a small, reversible storefront event. Verify the same cart before it starts, while it’s active, and after it ends. Once that workflow is reliable, use an Experiment when you have a specific change worth measuring.
