---
title: "Schedule a Shopify Theme to Go Live at a Set Time"
description: "Schedule a Shopify theme to publish at a set time with Valet: pick the theme and time, get the time zone right, use the calendar, and switch back after a sale."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Theme Guides"
tags: ["Valet", "Shopify Themes", "Theme Scheduling", "Tutorial"]
keywords: ["schedule shopify theme publish", "shopify schedule theme change", "publish shopify theme at specific time", "valet schedule a theme"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-schedule-theme-publish.webp"
    alt: "Poster-style cover: “Live at 7:00 AM” beside a Valet schedule for a winter theme at 7:00 AM New York time, shown as 4:00 AM in Pacific time, and marked Published"
---

Publishing a theme by hand means being at your computer at the exact moment, which is awkward when that moment is midnight on a sale day. This guide walks through scheduling a theme with Valet: picking the theme and time, setting the right time zone, checking the calendar, changing a schedule, and switching back after a sale.

We’re a Shopify agency, and we don’t build Valet. This guide is an independent walkthrough based on [Valet’s public documentation](https://valet.rldocs.com/).

**Steps checked against the Valet docs on December 11, 2026.** This is one of our [Valet guides](/blog/valet-theme-scheduler-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield is launching a winter blend at Ridgeline Roasters, with a new homepage built on a copy of her theme. Her email goes out at 7:00 AM Eastern, so the new theme has to be live by then.

The catch: she’ll be at a coffee trade show in Seattle that week, on her laptop. Her browser will be on Pacific time, three hours behind the store’s customers.

## When to use it

- **You want a theme to go live at a set date and time:** this guide.
- **Your theme library is close to full:** go to [keep your Shopify theme library under the limit](/blog/shopify-delete-old-themes).
- **A schedule didn’t go live:** go to [scheduled Shopify theme didn’t publish](/blog/shopify-scheduled-theme-not-published).
- **You haven’t installed Valet yet:** start with our [Valet review](/blog/valet-theme-scheduler-review).

## Before you start

Valet schedules themes that are already in your theme library. It doesn’t build or edit them. So finish the theme in Shopify first.

- **Duplicate or upload the theme first.** Development themes don’t show in Valet.
- **Your old theme stays put.** When the scheduled theme goes live, your previous live theme stays in your library. Shopify’s [publishing themes page](https://help.shopify.com/en/manual/online-store/themes/managing-themes/publishing-themes) explains that only one theme can be published at a time, and the old one moves to your draft themes.
- **Know your plan.** Free includes one schedule a month. Pro is unlimited. See our [Valet review](/blog/valet-theme-scheduler-review) for how the Free count works.

## Schedule a theme

1. Click **Schedule a Theme** on the **Theme Scheduler** page.
2. Click the theme under **Select theme** to open the list. Type in **Search themes** to find one by name.
3. Pick the date.
4. Pick the hour, the minute and AM or PM.
5. Check the time zone button at the top of the page, and change it if needed (see below).
6. Click **Save Changes**.

The schedule shows on the **Theme Scheduler** page as **Scheduled**. You can schedule any time down to the minute.

**Example from the docs:** your Black Friday theme should go live at midnight in New York. Set the time zone to New York, pick November 27 and 12:00 AM, then click **Save Changes**. Valet publishes the theme at that moment, wherever you are.

Two messages you might see:

| Message | What it means |
| --- | --- |
| **Please select a future time to schedule theme publishing.** | The date and time are in the past. **Save Changes** stays off until you pick a future time. |
| **Monthly limit reached.** | You’re on Free and this month’s schedule is used. |

You don’t need to keep Valet or your computer open. The theme publishes at the scheduled time even if nobody is signed in to your Shopify admin.

## Get the time zone right

This is the setting most likely to catch you out. The time zone button sits at the top of the **Theme Scheduler**, **Schedule a Theme** and **Schedule calendar** pages, and shows the zone you’re using.

- **Valet starts with your browser’s time zone,** not your store’s time zone.
- **Your choice is saved in this browser only.** A teammate on another computer may see times in a different zone.
- **Changing the time zone never moves a schedule.** It only changes how the time is shown.

To change it:

1. Click the time zone button.
2. Type a city or zone in **Search time zone**.
3. Click the time zone you want.

**Example from the docs:** you’re in London and your store’s sale starts at 9:00 AM in Los Angeles. Pick Los Angeles, then schedule the theme for 9:00 AM. Switch back to London and the same schedule shows 5:00 PM.

On a new browser, check the button before you touch a schedule. See Valet’s [time zone doc](https://valet.rldocs.com/docs/961dc514-b933-43af-894b-cc57503210c2).

## Track your schedules

The **Theme Scheduler** page lists every schedule with tabs for **All**, **Scheduled**, **Published** and **Unsuccessful**. Each row shows **Scheduled Theme**, **Scheduled for**, **Status** and **Remarks**. **Remarks** says why a schedule failed when Valet knows.

Cards at the top show your counts, your **Success Rate** and, on Free, your **Monthly Usage**.

After the scheduled time, check two places: the **Published** tab in Valet, and **Online Store** in your Shopify admin, where the theme should now be your live theme.

## Use the calendar

Click **Calendar** in Valet’s menu to see schedules by date.

1. Pick a view: **Month**, **Day** or **Timeline**.
2. Click **Back**, **Today** or **Next** to move between dates. Click a day in **Month** to open it in **Day**.
3. Click a schedule to open it.

Past schedules show **Successful** or **Unsuccessful**. Times show in the time zone you picked.

## Edit, duplicate or delete a schedule

You can only change a schedule while it’s **Scheduled**. Open it from the **Theme Scheduler** page or the calendar.

| To | Do this |
| --- | --- |
| **Edit** | Change the theme under **Select theme**, or the date or time, then click **Save** in the bar at the top. |
| **Duplicate** | Click **Create Duplicate**, set a future date and time, then click **Save Changes**. |
| **Delete** | Click **More Actions**, then **Delete Theme Schedule**, then **Delete**. |

Deleting a schedule doesn’t delete the theme. A duplicate counts as a new schedule toward the Free plan’s limit. A **Published** schedule can’t be changed or deleted.

## Switch back after a sale

Valet can’t unpublish a theme, because a store always has one live theme. To end a sale theme, schedule your regular theme to publish when the sale ends. That’s a second schedule.

- **On Pro:** schedule both at once, the sale theme and the switch-back.
- **On Free:** each schedule counts in the month it’s set to publish, but once this month’s schedule is used, **Schedule a Theme** turns off. If the sale and the switch-back fall in the same month, you’ll need Pro or to publish the old theme by hand in Shopify.

Your old theme stays in your library, so a manual switch is always a backup. For the discount side of a sale, see [how to schedule a Shopify Black Friday sale](/blog/shopify-schedule-black-friday-sale).

## How Dana uses it now

Before leaving for Seattle, Dana opened Valet and saw the time zone button said New York, since her laptop was still on Eastern. She scheduled the winter theme for 7:00 AM and checked it on the calendar.

At the trade show, her browser showed Pacific time, and the same schedule read 4:00 AM. She didn’t touch it: changing the zone only changes how the time is shown. The next morning the **Published** tab showed the schedule had gone live.

Need a change after it’s booked? See [editing a theme you’ve already scheduled](/blog/shopify-edit-scheduled-theme).

Check your apps in the new theme first: see [app blocks missing after a theme change](/blog/shopify-app-blocks-missing-new-theme).

## FAQ

### Can I schedule a Shopify theme to publish automatically?

Yes, with an app. Valet publishes a theme from your library at the date and time you choose.

### Which time zone does Valet use?

The one on the time zone button, which starts as your browser’s time zone, not your store’s. It’s saved per browser, so check it on each computer.

### Why can’t I find my theme in the Select theme list?

Valet doesn’t list development themes. Duplicate the theme or upload it to your theme library, and it will show.

### How do I switch back to my old theme after the sale?

Schedule the old theme to publish when the sale ends, or publish it by hand in Shopify. Valet can’t unpublish a theme.

### Can I change a schedule after it’s published?

No. A **Published** schedule can’t be changed or deleted. Publish another theme or create a new schedule instead.

**Next:** [Keep Your Shopify Theme Library Under the Limit](/blog/shopify-delete-old-themes).
