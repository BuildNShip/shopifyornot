---
title: "Valet Review: Schedule Shopify Theme Changes"
description: "A docs-based Valet review: how it publishes a Shopify theme at a set time, Free vs Pro at $9.99, theme auto-delete, what it won’t do and how to cancel or uninstall."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Theme Guides"
tags: ["Valet", "Shopify Themes", "Review", "Theme Scheduling"]
keywords: ["valet theme scheduler review", "shopify theme scheduler app", "schedule shopify theme change", "shopify theme auto-delete"]
readingTime: "6 min read"
cover:
    url: "/blog/valet-theme-scheduler-review.webp"
    alt: "Poster-style cover: “Valet, read closely” beside Valet’s basics: Free with one schedule a month, Pro at $9.99 every 30 days, auto-delete on Pro, theme code untouched and no unpublishing"
---

This Valet review is for Shopify merchants who want a new theme to go live at a set time, like the stroke of midnight on a sale day, without sitting at the computer to click **Publish**. It’s built from Valet’s help center rather than hands-on testing, and covers what the app does, what it costs, where it stops and how to leave.

We’re a Shopify agency, and we don’t build Valet. This guide is an independent walkthrough based on [Valet’s public documentation](https://valet.rldocs.com/).

**Steps checked against the Valet docs on December 11, 2026.** Valet is on the [Shopify App Store](https://apps.shopify.com/valet-theme-scheduler).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield runs Ridgeline Roasters, a small-batch coffee roastery in Asheville, North Carolina, selling whole-bean coffee, brewing gear and gift sets.

Every holiday season she builds a festive copy of her theme. Last year she set an alarm to publish it at midnight, then stayed up again to switch back when the sale ended. This year she wants something to do the clicking for her, and she wants to know what it costs and what it touches before she installs it.

## When to use it

- **You’re deciding whether to install Valet:** read this review first.
- **You want to set up a schedule:** go to [schedule a Shopify theme to go live at a set time](/blog/shopify-schedule-theme-publish).
- **Your theme library keeps filling up:** go to [keep your Shopify theme library under the limit](/blog/shopify-delete-old-themes).
- **A schedule didn’t go live:** go to [scheduled Shopify theme didn’t publish](/blog/shopify-scheduled-theme-not-published).

## What Valet does

Valet publishes one theme from your theme library at the date and time you pick. That theme becomes your live theme, and your previous live theme stays in your theme library. The [Valet FAQ](https://valet.rldocs.com/docs/ea80a98b-998e-408b-807f-05d25faab05f) says it publishes on time even if nobody is signed in to your Shopify admin.

You can schedule to the minute, pick the time zone you plan in, see everything on a calendar, and track which schedules **Published** and which were **Unsuccessful**.

On the Pro plan it also has **Theme Auto-delete**, which removes your oldest unpublished themes to keep your library at a size you set.

Valet lives in your Shopify admin only. It has no app embed, and shoppers never see it.

## What Valet costs

| Plan | Price | Includes |
| --- | --- | --- |
| Free | $0 | One schedule a month |
| Pro | $9.99 every 30 days | Unlimited schedules, theme auto-delete, priority support |

Prices are in USD, and Shopify bills you in your store’s billing currency on your Shopify invoice. There’s no free trial of Pro. See [how pricing works](https://valet.rldocs.com/docs/c08b6e72-7894-44cb-a946-81e8f4c07d5c).

Two details are worth knowing on Free:

- **A schedule counts in the month it’s set to publish,** not the month you create it. Published and unsuccessful schedules count too.
- **Pro billing runs in 30-day cycles,** not calendar months.
- **Launching right at the start of a month?** Check the **Monthly Usage** card after you schedule, to see which month the schedule counted in.

When this month’s schedule is used, **Schedule a Theme** is turned off. A duplicated schedule counts as a new one.

That matters for sales. Scheduling a sale theme and then the theme to switch back to is two schedules. If both fall in the same month, that needs Pro.

## What Valet doesn’t do

- **It doesn’t change your theme’s code or content.** It only makes a theme your live theme at the scheduled time. Build and test the theme in Shopify first.
- **It can’t unpublish a theme.** A store always has one live theme, so you schedule the theme that should replace it instead.
- **It doesn’t list development themes.** Duplicate the theme or upload it to your theme library, and it shows under **Select theme**.
- **It doesn’t undo a published schedule.** Once a schedule is **Published**, it can’t be changed or deleted. To go back, publish your old theme in Shopify or schedule it.

## What data Valet can access

The docs don’t list Valet’s permissions in detail. What they do say is that Valet works with the themes in your theme library, makes a theme live at the scheduled time, and, with auto-delete turned on, deletes old themes. Shopify shows the permissions on the install screen, so read them there before you click **Install**, and again if Shopify ever asks you to approve new ones.

## Theme auto-delete, briefly

Shopify caps how many themes a store can add. With auto-delete, you set a **Maximum Theme Count** and Valet deletes the oldest unpublished theme whenever a new one takes you over it. It never deletes your live theme or development themes.

Deleted themes are gone for good, and auto-delete can remove a theme you’ve scheduled. Read [keep your Shopify theme library under the limit](/blog/shopify-delete-old-themes) before you turn it on.

## Cancel Pro or uninstall

**Cancel Pro:** if you use auto-delete, turn off **Enable Auto-delete** and click **Save** first. Then click **Plans & Billing**, click **Unsubscribe** and confirm with **Yes**. You’re on Free straight away, and themes already **Scheduled** still publish on time. New schedules are limited to one a month.

**Uninstall:** in your Shopify admin, go to **Settings > Apps**, click the horizontal ellipsis icon for Valet: Theme Scheduler, select **Uninstall** and confirm. Uninstalling cancels Pro too, and scheduled themes don’t publish while Valet is uninstalled. Your themes stay in your theme library.

If a charge looks wrong, such as a duplicate, the [cancel and refunds doc](https://valet.rldocs.com/docs/973b2a19-0bc6-4906-addd-4889e29c033b) asks you to message the Valet team with the date and amount from your Shopify invoice.

## Pros and cons from the docs

These come from the documentation, not from running the app.

**Pros**

- A free plan that covers one launch a month.
- Scheduling to the minute, in any time zone.
- Doesn’t touch theme code, and nothing shows on your storefront.
- Schedules run without anyone signed in.

**Cons**

- No free trial of Pro.
- A sale and its switch-back in the same month need Pro.
- No unpublish, so every change is “publish this theme instead.”
- Auto-delete is permanent and can remove a scheduled theme.

## The guides

1. [Schedule a Shopify Theme to Go Live at a Set Time](/blog/shopify-schedule-theme-publish)
2. [Keep Your Shopify Theme Library Under the Limit](/blog/shopify-delete-old-themes)
3. [Scheduled Shopify Theme Didn’t Publish? Fixes](/blog/shopify-scheduled-theme-not-published)

Planning a sale around the theme change? See [how to schedule a Shopify Black Friday sale](/blog/shopify-schedule-black-friday-sale) and our [Black Friday sale playbook](/blog/shopify-black-friday-sale-guide).

## How Dana uses it now

Dana installed Valet on Free and scheduled her holiday theme for midnight on launch day. Because she also wanted the everyday theme back when the sale ended in the same month, she started Pro and scheduled the switch-back too. She left auto-delete off for now, since she likes keeping last year’s seasonal themes.

## FAQ

### Is Valet free?

There’s a Free plan with one schedule a month. Pro is $9.99 every 30 days for unlimited schedules and theme auto-delete, with no free trial.

### Do I need to keep my computer on for the theme to publish?

No. The docs say Valet publishes at the scheduled time even if nobody is signed in to your Shopify admin.

### Can Valet unpublish my sale theme when the sale ends?

Not directly. Schedule your regular theme to publish at the time the sale ends. That needs a second schedule.

### Does Valet edit my theme?

No. It only makes a theme your live theme. With auto-delete turned on, it also deletes old unpublished themes.

### What happens to my schedules if I uninstall Valet?

They don’t run while Valet is uninstalled. Your themes stay in your theme library.

**Next:** [Schedule a Shopify Theme to Go Live at a Set Time](/blog/shopify-schedule-theme-publish).
