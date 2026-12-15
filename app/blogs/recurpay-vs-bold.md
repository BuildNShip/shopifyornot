---
title: "Recurpay vs Bold Subscriptions: Features and Fit"
description: "Recurpay vs Bold Subscriptions for Shopify: the features each app lists, how to price Bold, Recurpay’s cost for one store, migration and which store suits each."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Bold Subscriptions", "Subscriptions", "App Comparison", "Shopify Apps"]
keywords: ["recurpay vs bold subscriptions", "bold subscriptions alternative", "migrate from bold subscriptions", "recurpay pricing"]
readingTime: "7 min read"
cover:
    url: "/blog/recurpay-vs-bold.webp"
    alt: "Poster-style cover for Recurpay vs Bold Subscriptions: Features and Fit"
---

Recurpay vs Bold Subscriptions is a harder comparison than most, because only one side publishes a USD price. Recurpay lists flat monthly plans. Bold’s page lists no USD price, and its App Store listing shows a local-currency estimate. So this guide compares what each app says it does, works out Recurpay’s cost for one coffee store, shows how to price Bold for yours, and covers moving from Bold to Recurpay.

We’re a Shopify agency, and we don’t build Recurpay, Bold or any app compared here, and we have no tie to their developers. Prices come from each app’s public pricing page on December 15, 2026, not from paid placement.

**Checked against the [Recurpay pricing page](https://www.recurpay.com/pricing), [Bold’s subscriptions page](https://boldcommerce.com/shopify/subscriptions), [Bold’s App Store listing](https://apps.shopify.com/bold-subscriptions) and the [Recurpay help center](https://help.recurpay.com/en/) on December 15, 2026.**

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store with about 400 subscribers and an average subscription order of $32. That’s about 400 subscription orders a month × $32 = $12,800 of monthly subscription revenue.

A roaster she knows has run Bold Subscriptions for years and suggested it. Another mentioned Recurpay. Dana wants to know which features each lists, what each would cost her, and how hard switching later would be.

## Recurpay vs Bold Subscriptions at a glance

| | Recurpay | Bold Subscriptions |
|---|---|---|
| Published USD price | Launch $9, Grow $19, Scale $99 a month | None on Bold’s site; the App Store shows a local-currency estimate |
| Transaction fee | 0% on every plan, labeled “BFCM Special” | Not published in USD; check the listing for your currency |
| App Store rating | 5.0 from 601 reviews | 4.0 from 375 reviews |
| Free trial | 14 days, per the App Store listing | Check with Bold |

Both ratings are from the apps’ [Recurpay](https://apps.shopify.com/recurpay-subscriptions) and [Bold](https://apps.shopify.com/bold-subscriptions) App Store listings as of December 2026. A rating tells you how past merchants felt, not which app suits your catalog.

Bold doesn’t list a USD price on its site; check the App Store listing for your currency.

## What Dana would pay on Recurpay

We can only do the arithmetic for Recurpay. Recurpay’s 0% fee sits under a “BFCM Special” heading on every plan, so it may be a promotion. The help center’s older [pricing article](https://help.recurpay.com/en/articles/12681587-understanding-recurpay-pricing-plans) lists different plans and fees: Lite at $0 with 3.5%, Grow at $19 with 2%, and Scale at $349 with 1%. Check the pricing page and the in-app billing screen before you decide.

**At today’s 0% fee:**
- Launch: **$9 a month**, or $108 a year
- Grow: **$19 a month**, or $228 a year

**If the older fee schedule applied:**
- Lite: $0 + 3.5% × $12,800 = **$448 a month**
- Grow: $19 + 2% × $12,800 = $19 + $256 = **$275 a month**
- Scale: $349 + 1% × $12,800 = $349 + $128 = **$477 a month**

**For Bold, use the same formula with the numbers on your listing:** monthly plan + (fee percentage × $12,800) + (any per-order amount × 400). That gives Dana a figure she can set beside the Recurpay lines above.

Recurpay’s own [Bold comparison page](https://www.recurpay.com/bold-subscription-alternative) prints a plan price and fee for Bold. We don’t repeat them, because they come from Recurpay, not from Bold.

**For Dana:** she opens Bold’s listing, writes down the plan and fee it shows her, and runs the formula. Without that step, any “cheaper” claim is a guess.

## Features each app lists

We compare only what Recurpay’s pricing page and help center list, and the headline features on Bold’s App Store listing. Where Bold’s listing doesn’t mention something, that doesn’t mean Bold lacks it: check with them.

| Feature | Recurpay (plan) | Bold Subscriptions |
|---|---|---|
| Pay-as-you-go and prepaid plans | Launch | Listed, on weekly, monthly or custom schedules |
| Customer portal | Launch (“self-serve customer portal”) | Portal upsells listed; check with them for the rest |
| Failed-payment recovery | Launch (“dunning and automatic payment recovery”) | Listed: smart retries, grace periods and dunning emails |
| Cancel flows | Grow (“cancellation flows”) | Listed: discount, swap or pause before cancelling |
| Discounts after a set number of orders | Grow (Recurpay Bots) | Listed: dynamic discounts after a set number of orders |
| Upsells and add-ons | Launch (cart upsell); Grow (upsells) | Listed: add-ons and portal upsells |
| Subscribe as the default option | Not on the pricing page | Listed: Default to Subscribe |
| Build a box | Grow | Check with them |
| API and webhooks | Grow (“full API and webhook access”) | Check with them |
| Advanced analytics | Grow | Check with them |
| AI widgets / AI Chatbot | Grow / Scale | Check with them |

On paper, the core overlaps: both list prepaid and ongoing plans, retries for failed payments, cancel flows and order-count discounts. On Recurpay, order-count discounts come from [Recurpay Bots](https://help.recurpay.com/en/articles/12679709-what-is-recurpay-bot-and-how-it-can-be-used), which run “If → Then” rules, for example 5% on the 2nd order, 10% on the 3rd and 15% after that ([repeat-order discounts](https://help.recurpay.com/en/articles/12679880-how-to-offer-discounts-on-repeat-orders-using-recurpay-bot)). The same article notes bots don’t apply to prepaid subscriptions.

One conflict worth knowing about: Recurpay’s Bold page says tiered discounts and free gifts are “Not possible without custom development” on Bold. Bold’s own listing advertises dynamic discounts after a set number of orders. Go by Bold’s listing, and ask Bold how its version works if tiers matter to you.

**For Dana:** her must-haves are a portal where subscribers swap grind, 10% off after the 3rd order, and a mix-your-own bag box. The first two appear on both lists. The box is on Recurpay Grow and not on Bold’s headline list, so she’d ask Bold before deciding.

## Payment gateways: the same rule for both

Shopify only lets third-party subscription apps charge through certain gateways. Recurpay’s [requirements article](https://help.recurpay.com/en/articles/8942805-shopify-subscription-requirements) lists Shopify Payments, PayPal Express, Authorize.net, Adyen, and Stripe for some merchants. That’s Shopify’s rule, so plan on the same limits with Bold.

## Moving from Bold to Recurpay

If you’re already on Bold, Recurpay has a dedicated [Bold migration article](https://help.recurpay.com/en/articles/13536386-how-to-migrate-subscriptions-from-bold-to-recurpay) (updated January 2026). Its steps:

1. **Check your gateway.** Your store must use **Shopify Payments**, **Authorize.net**, **PayPal** or **Stripe**. Otherwise, contact Recurpay first.
2. **Fill out the migration request form.** Recurpay says its team replies within a few hours, schedules a window and assigns a specialist. It says migrations are “typically completed within 24–48 hours”.
3. **Install Recurpay and finish onboarding first,** so new sign-ups during the window go to the right app and the two systems don’t overlap.
4. **Accept the Shopify collaborator access request** Recurpay sends you.
5. **Review the migrated subscriptions.** Bold subscriptions arrive in Recurpay in a **paused state**, which the article says prevents unintended charges. Stay available for quick questions.
6. **Go live.** Once you confirm, uninstall Bold and Recurpay activates the subscriptions.

Before step 6, work through the [migration go-live checklist](https://help.recurpay.com/en/articles/13551695-migration-go-live-checklist): turn off customer notifications and the customer portal on the old app, add Recurpay’s DNS records for email, and pick a plan under **Settings > Billing**. The full walkthrough is in [Migrate to Recurpay From Recharge, Skio, Loop or Appstle](/blog/recurpay-migration).

Recurpay’s Bold page also claims “Free white-glove migration” and “250+ Brands Migrated” from Bold in the last 90 days. Those are its marketing claims, which we haven’t checked.

## Mistakes to avoid

- **Quoting a Bold price from a third party.** Use the figure Bold’s listing shows you, in your currency.
- **Assuming Recurpay’s 0% is permanent.** It’s labeled a BFCM Special, and the older help article shows 2% on Grow.
- **Reading a short feature list as a missing feature.** Bold’s listing shows headline bullets only. Ask before ruling it out.
- **Leaving Bold’s portal and emails on during a move.** The go-live checklist says to switch both off on the old app.
- **Expecting bots to reward prepaid buyers.** Recurpay’s bots skip prepaid subscriptions.

## Verdict by store type

- **Small stores that want a published USD price (like Dana):** Recurpay. Launch or Grow costs $9 or $19 at today’s 0%, and $275 on Grow under the older schedule.
- **Stores that want Subscribe as the default option:** Bold lists Default to Subscribe as a headline feature. Recurpay’s pricing page doesn’t list it, so check with Recurpay.
- **Stores long settled on Bold:** stay unless something specific is missing. Even a managed migration takes time.
- **Stores that need build-a-box, an API or a subscriber chatbot:** Recurpay lists them on Grow and Scale. Bold’s listing doesn’t mention them, so ask Bold before deciding.

## How Dana set it up

Dana noted the plan and fee Bold’s listing showed her, ran the formula with her 400 orders and $12,800, and put the result beside Recurpay Grow at $19, or $275 if the older fees returned. She also asked Bold about a mix-your-own box.

She chose Recurpay Grow for the published price and Build a box. She screenshotted the pricing page with the BFCM label and the date. Then she built one ongoing plan, added a bot for 10% off after the 3rd order, and placed a test order. Every quarter, she checks her billing screen and reruns both numbers.

## FAQ

### How much does Bold Subscriptions cost?

Bold doesn’t list a USD price on its site; check the App Store listing for your currency. Then work out your monthly cost with the plan, any percentage fee and any per-order fee it shows.

### Does Bold Subscriptions offer tiered discounts?

Bold’s App Store listing advertises dynamic discounts after a set number of orders. Recurpay does this with bots on its Grow plan.

### Can I migrate from Bold to Recurpay?

Yes. Recurpay runs a managed migration from Bold. Subscriptions arrive paused for you to review, and Recurpay says most migrations take 24–48 hours.

### Which app has better reviews?

As of December 2026, Recurpay shows 5.0 from 601 reviews and Bold shows 4.0 from 375 on the Shopify App Store.

**Related:** [Recharge vs Appstle: Is the Price Gap Worth It?](/blog/recharge-vs-appstle) · [Shopify Subscriptions vs Recharge: Free or Paid?](/blog/shopify-subscriptions-vs-recharge) · [Migrate to Recurpay From Recharge, Skio, Loop or Appstle](/blog/recurpay-migration)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
