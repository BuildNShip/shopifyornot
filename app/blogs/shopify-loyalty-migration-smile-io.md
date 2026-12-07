---
title: "Move Your Shopify Loyalty Program From Smile.io"
description: "Part 14 of our Shopify loyalty series: migrate a loyalty program to Flits with the one-click Smile.io import or a CSV, without overwriting the points you have."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Migration", "Tutorial"]
keywords: ["smile.io alternative", "migrate loyalty program shopify", "shopify loyalty points import", "Flits Smile.io migration"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-loyalty-migration-smile-io.webp"
    alt: "Poster-style cover: “Bring their points with you” in blue beside an old app moving point balances and VIP tiers to Flits."
---

If you’re weighing Flits as a Smile.io alternative, the first question is what happens to the points your customers already have. Flits has a migration page that imports points, store credit and VIP tiers, with a one-click connection for Smile.io and a CSV route for other apps. This part covers what moves, what doesn’t, and the one setting that can overwrite balances if you miss it.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 14 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 13](/blog/shopify-customer-account-page-login), Maya put points and store credit inside her customers’ accounts and added a mini account drawer with a **Re-order** button.

That made one gap obvious. In 2024 she ran a basic points program on Smile.io, then paused it, and a regular at the market asked again what happened to those points. Many of the same customers had been earning Flits points since part 1.

She decided to bring the 2024 balances across, on top of what customers already had in Flits, not in place of it.

## Why it matters

Points are a promise. A customer who earned them doesn’t care which app you switched to, only whether they still count. Bringing old balances across is the quickest way to show the new program builds on the old one.

The risk is in the details. A standard import sets balances rather than adding to them, so one unchecked file can wipe points customers earned in the new program.

## When to use it

- **You’re moving from Smile.io:** the one-click import, covered here.
- **You’re moving from another app:** a CSV upload, covered here.
- **You want old VIP tier assignments too:** set up tiers first ([part 4](/blog/shopify-vip-tiers-loyalty)), then import.
- **You only need to top up a few customers:** a manual or bulk points adjustment, covered here.
- **You want old balances to expire on schedule:** combine this with [part 11](/blog/shopify-loyalty-points-expiry).

## What loyalty data can you migrate to Flits?

| Data | What the docs say |
| --- | --- |
| Current points balance | Supported |
| Current store credit balance | Supported |
| VIP tier assignment | Supported when the matching tier exists in Flits |
| Customer matching | Shopify Customer ID or email |
| Historical earning and redemption transactions | Assessed for a custom, support-led migration |
| Lifetime points, referral history, VIP reward usage | Assessed based on your source data |
| Each customer’s original expiry dates | Arranged on request |

## Imported balances replace, not add

This is the setting to understand before you click anything. Flits sets each selected customer’s balance to the value in your file or connected app.

The docs’ example: a customer has 500 points in Flits and the file says 800. After a standard migration, they have 800, not 1,300.

If customers already earn points in Flits, as Maya’s do, contact Flits’ support before you start and ask to add the migrated value instead.

## How to migrate from Smile.io to Flits

1. In the Flits admin, open **Migration**.
2. Under **What do you want to migrate?**, select **Points**, **Store credit**, **VIP tier**, or a mix. **VIP tier** is greyed out until tiers exist in Flits.
3. Select **Import from a 3rd-party app** and choose Smile.io from the dropdown.
4. Connect your account with your Smile.io API key, following the on-screen steps.
5. Optionally turn on **Sync data with marketing apps** so migrated points reach integrations you’ve already connected to Flits.
6. Click **Preview report** to see what will be imported, skipped or flagged. Use **Migrate now** only when you’re confident.

Flits emails a report when the migration finishes. **View import history** lists every run with its source, data type, imported, skipped and total counts, and status.

## How to import loyalty points from a CSV

If your old app isn’t Smile.io, export your data and upload it.

1. On the **Migration** page, pick what you’re migrating.
2. Select **Upload a CSV file**.
3. Click **Download sample CSV**. The template changes with your selection, so download a fresh one each time.
4. Fill it in and click **Add CSV file**. Files up to 50 MB are fine without splitting.
5. Run **Preview report**, then migrate.

**Check the point value first.** If the two programs value points differently, convert before you import. *Hypothetical example: if 100 points were worth $5 in the old program and 100 points are worth $1 in Flits, a customer holding $10 of old value (200 points) would need 1,000 Flits points to keep the same value.*

## Adjust a few balances instead

For small fixes, open a customer under **Customers** and use **adjust points balance**: choose credit or debit, enter the points, and optionally **set expiry days**.

For many customers, **Customers › Bulk adjust** takes a CSV that identifies customers by email, phone number or Shopify Customer ID. Phone numbers need the country code, such as +12015550123. The docs and the pricing page put bulk points on the Established plan.

## Expiry, VIP tiers and history

- **Expiry:** the migration brings over each final balance, not the pending or expiring status of individual points. The usual import applies one common expiry setting to the file. Flits can arrange expiry by a date or a number of days.
- **VIP tiers:** tier names in your data must match the tiers in Flits exactly, and customers aren’t notified of tier changes during import. Don’t run a global **Recalculate** right after importing; it can override the imported tiers.
- **History:** a balance migration doesn’t recreate past transactions. Flits’ support team handles historical migration from an export with dates, amounts and reasons. It runs in the background without customer emails.

![Flits Rewards hub in a Shopify customer account showing points balance, VIP status and a referral section](/blog/flits/loyalty-hub.webp)

*Image: Flits App Store listing.*

## Good to know

- **Keep your old app’s data until you’ve checked the results.** The docs recommend keeping your original export and access to the old app.
- **Imported Shopify orders can count toward Flits billing.** If you import past orders into Shopify, tell Flits’ support so they’re excluded.
- **Not on Smile.io?** You can still use CSV, or email Flits’ support to ask about a direct connection.
- **Migration help:** the App Store listing includes white glove migration support from the Starter plan up.

## How Maya uses it now

Maya emailed Flits’ support first and asked for the 2024 points to be added to current balances. She imported points only, since her old program had no VIP tiers, and checked the **Preview report** before migrating. She also asked about a common expiry date in line with her 12-month window. The **Sync data with marketing apps** toggle did nothing yet, because Klaviyo wasn’t connected to Flits. That’s part 15.

## FAQ

### Can I move from Smile.io to Flits without losing points?

Yes. Use **Import from a 3rd-party app**, choose Smile.io and connect with your API key. Check whether balances should be added or replaced first.

### Does a Flits migration add to existing points?

No, the standard migration replaces the selected balance. Contact Flits’ support before you start if you want migrated points added.

### Can I import VIP tiers from my old loyalty app?

Yes, once the matching tiers exist in Flits and the tier names match exactly.

### Will customers get emails during the migration?

Historical migration doesn’t trigger customer emails, and VIP tier imports don’t notify customers. Plan your own announcement.

### Can I migrate my full points history?

Balances migrate in the standard flow. Past transactions need a support-led historical migration based on your export.

**Next:** [Connect Shopify Loyalty to Klaviyo and Flow](/blog/shopify-loyalty-klaviyo-flow-integration).
