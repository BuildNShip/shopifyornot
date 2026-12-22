---
title: "How to Schedule a Shopify Black Friday Sale"
description: "Part 3 of our Black Friday discounts series: schedule a Shopify sale with start and end times, duplicate it for Cyber Monday, and toggle it with Shopify Flow."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "Scheduling", "Tutorial"]
keywords: ["shopify schedule sale", "shopify schedule sale prices", "shopify discount start time", "shopify flow discount", "Hype Discounts schedule campaign"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-schedule-black-friday-sale.webp"
    alt: "Poster-style cover: “On at midnight, off on time” in purple beside a sale start time of 12:00 AM on Friday, November 27."
---

If you schedule a Shopify sale ahead of time, you don’t have to be awake at midnight to switch it on. But a start time is only useful if it’s the right one, and a sale with no end date keeps running after the weekend. This part covers dates, statuses, duplicating a campaign for Cyber Monday and Shopify Flow.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 7, 2026.** This is part 3 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 2](/blog/shopify-automatic-discount-vs-code), Dana set up an automatic campaign for the public and a link campaign for her email list.

Now she needed them to start and stop on time. Black Friday is November 27, 2026, and she wanted a slightly different offer for Cyber Monday on November 30. She’d also be at a coffee trade event in early November, and she planned to set the dates from her laptop while she was away.

She decided to give every campaign an end date, duplicate the Black Friday campaign for Cyber Monday, and check the time zone in the label before saving anything.

## Why it matters for BFCM

A sale that starts an hour late misses early shoppers, and one that ends late gives away margin. Campaigns with no end date also keep an automatic discount slot, and Shopify won’t activate a 26th.

## When to use it

- **The sale should start and stop by itself:** **Active dates** with an end date.
- **You want a second, similar offer:** duplicate the campaign.
- **A campaign should switch on or off when something happens in your store,** such as stock running low: the Shopify Flow action.
- **You need to pause something quickly:** **Disable Campaign**, or ask Sidekick.

## Campaign statuses

Every campaign shows a status, and the tabs on **Home** filter by it:

| Status | What it means |
| --- | --- |
| **Draft** | The campaign is off. Customers don’t get the discount or see its blocks. |
| **Active** | The campaign is on and within its dates. |
| **Scheduled** | The campaign is on and starts later. |
| **Expired** | The campaign’s end date has passed. |

## How to schedule a sale on Shopify with Hype

1. Open the campaign, click **Edit Campaign** and go to **Common settings**.
2. Pick a **Start date** and **Start Time** under **Active dates**.
3. Tick **Set end date** and pick an **End date** and **End Time**, if the campaign should stop by itself.
4. Click **Save**.

You can pick dates up to one year ahead. **Active dates** cover the whole campaign, including every discount inside it.

### The time zone gotcha

**Start Time** and **End Time** use your computer’s time zone, shown in the label, not your store’s. If you set a midnight start from a laptop in another time zone, the sale starts at midnight there. Read the label before you click **Save**.

## Pause or delete a campaign

1. Open the campaign’s three-dot menu on **Home**, or open the campaign and click **More Actions**.
2. Click **Disable Campaign**, then **Disable**.

The campaign moves to **Draft** and keeps its settings. **Enable Campaign** turns it back on. **Delete Campaign** removes the campaign and its Shopify discount, and can’t be undone.

## Duplicate a campaign for Cyber Monday

1. Open the campaign and click **Duplicate Campaign**. The copy opens on **Common settings**.
2. Type a **Title** or **Discount code** and click **Save**.
3. Add blocks on the **Campaign blocks** step.

The copy keeps the discounts and settings. These are not copied:

- Blocks
- The code or title
- Live pricing

A link campaign’s slug gets `-copy` added.

## Free automatic discount slots with end dates

Shopify allows 25 active automatic discounts on a store, including app discounts. Only automatic Hype campaigns use a slot. Deactivated and expired discounts don’t count, so ticking **Set end date** means a finished campaign frees its slot.

If you hit the limit:

1. In your Shopify admin, go to **Discounts** and count your active automatic discounts, including app discounts.
2. Pick one you don’t need and turn it off where it was made. For a Hype campaign, choose **Disable Campaign** under **More Actions**.
3. Open your campaign and choose **Enable Campaign** under **More Actions**.

## Turn a campaign on or off with Shopify Flow

The **Toggle Hype campaign** action lets a Shopify Flow workflow turn a campaign on or off.

1. Open the campaign’s summary page in Hype Discounts.
2. Copy the **Campaign ID** from your browser’s address bar. It’s the part between `/campaigns/` and `/summary`.
3. Open your workflow in Shopify Flow and add **Toggle Hype campaign** as an action.
4. Paste the ID into **Campaign ID**.
5. Tick **Enable/Disable campaign** to turn the campaign on, or leave it unticked to turn it off.
6. Turn on the workflow.

**Campaign ID vs discount ID:** **Copy discount ID** in **More Actions** gives you the Shopify discount’s ID, which is a different value, and the action fails with it. The action also fails if the campaign’s **Common settings** haven’t been saved yet. It doesn’t change the campaign’s dates or settings, and a disabled campaign moves to **Draft**.

## Change dates with Sidekick

You can ask Shopify Sidekick to pause a campaign, turn it back on or change its dates. Sidekick opens a review page in Hype Discounts, and nothing changes until you check **Changes to save** and click **Save changes**.

## Good to know

- **Changes can take a few minutes to show,** up to 10. **Clear Cache** under **Settings** shows them sooner.
- **Saving Common settings turns a campaign on,** so a draft becomes **Active** or **Scheduled** at that point.

## How Dana uses it now

Dana set the Black Friday campaign to start at 12:00 AM on November 27 and end on November 29, checking the time zone label each time. She duplicated it for Cyber Monday, renamed the title, re-added the blocks and gave it its own dates. With the schedule set, she turned to what the sale would actually discount, which is part 4.

Did it start at the wrong hour? See [which clock each part of a sale uses](/blog/shopify-sale-wrong-start-time).

For a sale that repeats every week, see [happy hour and weekend sales](/blog/shopify-happy-hour-discount). When it’s over, use the [end-of-sale checklist](/blog/shopify-end-sale-checklist).

Before it starts, [test the discount with 10 carts](/blog/shopify-test-discount-before-launch) and [write the sale emails](/blog/shopify-sale-announcement-emails).

Running a December 26 sale? See [the last-minute Boxing Day setup](/blog/shopify-boxing-day-sale).

## FAQ

### Can you schedule a sale on Shopify?

Yes. In Hype, set a **Start date** and **Start Time** under **Active dates**, and tick **Set end date** so it stops by itself.

### Why did my Shopify discount start at the wrong time?

Hype’s **Start Time** and **End Time** use your computer’s time zone, not your store’s. Check the zone shown in the label before you save.

### Does duplicating a campaign copy everything?

No. The copy keeps the discounts and settings, but not blocks, the code or title, or live pricing.

### Why does my Shopify Flow discount action fail?

The **Toggle Hype campaign** action needs the **Campaign ID** from the summary page address, not the ID from **Copy discount ID**. The campaign’s Common settings must also be saved.

### How do I free up an automatic discount slot?

Disable a campaign you don’t need, or give campaigns an end date. Deactivated and expired discounts don’t count toward Shopify’s 25.

**Next:** [Shopify Sitewide and Collection Sales for BFCM](/blog/shopify-sitewide-and-collection-discounts).
