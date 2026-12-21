---
title: "Keep Your Shopify Theme Library Under the Limit"
description: "Shopify caps how many themes a store can add. Here’s how Valet’s auto-delete keeps your library under it, what it never deletes, and the risks to check first."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Theme Guides"
tags: ["Valet", "Shopify Themes", "Theme Library", "Tutorial"]
keywords: ["shopify delete old themes", "shopify theme limit", "shopify theme library full", "valet theme auto-delete"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-delete-old-themes.webp"
    alt: "Poster-style cover: “Too many themes?” beside Shopify’s 20-theme limit, a Maximum Theme Count of 17, oldest unpublished themes deleted, the live theme never deleted, and deletion for good"
---

Every sale theme, backup copy and test duplicate stays in your Shopify theme library until you delete it, and Shopify caps how many themes a store can add. This guide covers that limit, how to clear old themes by hand, and how Valet’s theme auto-delete keeps your library at a size you set, including the two risks to check before you turn it on.

We’re a Shopify agency, and we don’t build Valet. This guide is an independent walkthrough based on [Valet’s public documentation](https://valet.rldocs.com/).

**Steps checked against the Valet docs on December 11, 2026.** This is one of our [Valet guides](/blog/valet-theme-scheduler-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield duplicates her Ridgeline Roasters theme before every seasonal change, so she always has a copy to fall back on. Three years of that adds up: holiday copies, a spring refresh, a “test new header” copy she forgot about.

When she went to duplicate her theme for the next launch, her library was full. She wants the old copies cleared out regularly, without losing the ones she still needs.

## When to use it

- **Your theme library is full or close to it:** this guide.
- **You want to schedule a theme to go live:** go to [schedule a Shopify theme to go live at a set time](/blog/shopify-schedule-theme-publish).
- **A schedule shows Theme deleted:** go to [scheduled Shopify theme didn’t publish](/blog/shopify-scheduled-theme-not-published).
- **You haven’t installed Valet yet:** start with our [Valet review](/blog/valet-theme-scheduler-review).

## Shopify’s theme limit

Shopify’s [adding themes page](https://help.shopify.com/en/manual/online-store/themes/adding-themes) sets the limit by plan:

| Shopify plan | Themes you can add |
| --- | --- |
| Basic, Grow and Advanced | Up to 20 |
| Shopify Plus | Up to 100 |

Paid themes you’re trying count toward the limit too. Shopify’s page doesn’t say whether development themes count, so don’t assume they do or don’t.

## Delete old themes by hand

You don’t need an app to delete a theme. Shopify’s [deleting themes page](https://help.shopify.com/en/manual/online-store/themes/managing-themes/removing-themes) covers it:

1. In your Shopify admin, go to **Online Store**.
2. In the **Draft themes** section, click the actions menu (the horizontal three dots) for the theme.
3. Click **Delete**, then confirm.

Shopify says deleting a theme is a permanent action. If you might want a theme later, download it instead. You can’t delete your live theme: publish another theme first.

Doing this every few months works fine for most stores. Auto-delete is for stores that add themes often and want the cleanup to happen on its own.

## How Valet’s auto-delete works

Theme auto-delete keeps your theme library at a size you set. When a new theme pushes your store over the **Maximum Theme Count**, Valet deletes your oldest unpublished theme. It needs Valet’s Pro plan.

**Example from the docs:** your **Maximum Theme Count** is 10 and your store has 10 themes. You add a new theme, so the store has 11. Valet deletes the unpublished theme that was added longest ago, and you’re back to 10.

| Setting | What to know |
| --- | --- |
| **Enable Auto-delete** | Off on the Free plan. Turn it on with Pro. |
| **Maximum Theme Count** | From 1 to 100. It starts at 20. |

Valet’s docs describe 20 as the most themes Shopify lets a store keep. That matches the Basic, Grow and Advanced limit above. Shopify Plus stores can add up to 100, so on Plus you can set a higher count.

### What it never deletes

- **Your live theme.** It still counts toward the total.
- **Development themes.**

Everything else is fair game, oldest first by when it was added. Valet doesn’t ask which copies matter to you.

## Set it up

1. Click **Theme Auto-delete** in Valet’s menu.
2. Check **Enable Auto-delete**.
3. Enter a **Maximum Theme Count**, from 1 to 100.
4. Click **Save** in the bar at the top of the page.
5. If your store already has more themes than that, the **Delete Theme(s)?** window lists them. Themes marked **will be deleted** are removed now. Click **Delete** to go ahead, or **Cancel** to change the count.

Step 5 is the one to slow down on. Read the list before you click **Delete**. If a theme you want to keep is on it, click **Cancel**, then download that theme in Shopify or raise the count.

## Check the history

1. Click **Theme Auto-delete** in Valet’s menu.
2. Click **View Delete History**.

Each row shows the theme’s name and when it was added, its status and the date it was deleted.

| Status | Means |
| --- | --- |
| **Deleted** | Valet deleted the theme. |
| **Unsuccessful** | Valet couldn’t delete the theme, so it’s still in your theme library. |

The history includes themes deleted when you saved a lower count, and themes deleted later as you added new ones. It’s a record only: a deleted theme can’t be brought back from here.

## The two risks

### Deletion is permanent

Shopify deletes themes for good, and so does Valet. Before you enable auto-delete or lower the count, download any old theme you might want again, like last year’s holiday theme.

### It can delete a theme you’ve scheduled

Auto-delete looks at age, not at your schedules. If a scheduled theme is the oldest unpublished one when a new theme arrives, Valet can delete it. That schedule then shows as **Unsuccessful** with the remark **Theme deleted**, and your sale theme doesn’t go live.

To lower the risk:

- **Leave headroom.** Set the count a few themes above what you usually keep.
- **Schedule fresh copies.** A theme you duplicated recently is newer than your old backups, so it’s less likely to be the oldest.
- **Check before big launches.** Look at the **Scheduled** tab and your theme library the day before.

If it does happen, raise your **Maximum Theme Count**, upload or duplicate the theme again and schedule the new copy. Our [troubleshooting guide](/blog/shopify-scheduled-theme-not-published) has the steps.

## Turning it off

Uncheck **Enable Auto-delete** and click **Save**. If you’re canceling Pro, the Valet docs list this as the first step, before you click **Unsubscribe**.

## How Dana uses it now

Dana downloaded the two old holiday themes she might reuse, then deleted the forgotten test copy by hand. She started Pro, enabled auto-delete and set the count to 17, three under her plan’s limit of 20.

When she saved, the **Delete Theme(s)?** window listed one old spring copy. She checked it, clicked **Delete**, and now duplicates freely before each launch.

Before you publish a different theme, see [app blocks missing after a theme change](/blog/shopify-app-blocks-missing-new-theme).

## FAQ

### How many themes can a Shopify store have?

Shopify says stores on Basic, Grow and Advanced can add up to 20 themes, and Shopify Plus stores up to 100. Paid themes you’re trying count too.

### Can I get a deleted Shopify theme back?

No. Shopify says deleting a theme is permanent. Download a theme first if you might need it again.

### Will Valet delete my live theme?

No. Valet never deletes your live theme or development themes. Your live theme does count toward the **Maximum Theme Count**.

### Which theme does Valet delete first?

The unpublished theme that was added longest ago, whenever a new theme takes you over your **Maximum Theme Count**.

### Can auto-delete break a scheduled theme?

Yes. If it deletes a theme you’ve scheduled, the schedule shows **Unsuccessful** with the remark **Theme deleted**. Leave headroom in your count and check before launches.

**Next:** [Scheduled Shopify Theme Didn’t Publish? Fixes](/blog/shopify-scheduled-theme-not-published).
