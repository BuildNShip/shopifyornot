---
title: "Can You Edit a Shopify Theme After Scheduling It?"
description: "Yes, you can edit a scheduled Shopify theme until it goes live. How saved edits work with Valet, which theme to change, and a checklist before launch."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Theme Guides"
tags: ["Valet", "Shopify Themes", "Theme Scheduling", "Theme Editor"]
keywords: ["edit scheduled shopify theme", "change shopify theme after scheduling", "shopify theme launch checklist", "duplicate shopify theme changes missing"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-edit-scheduled-theme.webp"
    alt: "Poster reading “Edit a scheduled theme” beside a checklist: schedule – set; edit – save in time; live changes – copy over; preview – then launch"
---

Yes, you can edit a scheduled Shopify theme right up until it goes live. With Valet, a schedule points to a theme in your theme library, so the edits you’ve saved to that theme by the scheduled time should go live with it.

The catch is which theme you edit. Your live theme and your scheduled copy are separate, and a change to one doesn’t reach the other. Here’s how to keep them straight, plus a checklist for the day before.

We’re a Shopify agency, and we don’t build Valet. This guide is an independent walkthrough based on [Valet’s public documentation](https://valet.rldocs.com/).

**Steps checked against the Valet docs and the Shopify Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield duplicated the live theme at Ridgeline Roasters, built a Valentine’s homepage on the copy, and scheduled it in Valet for February 1.

A week before launch, two things came up. The new banner had a typo. And since making the copy, she had added a shipping-delay notice and a new footer link to the live theme. Could she still fix the typo without scheduling again? And would the notice and the link be there on February 1?

## Why you can edit a scheduled Shopify theme

Valet’s docs say a schedule [publishes one theme from your theme library](https://valet.rldocs.com/docs/schedule-a-theme-73748daa-307c-4449-b73b-a14a0b8ad017) at the date and time you pick. They also say Valet doesn’t change your theme’s code or content: it [only makes a theme your live theme](https://valet.rldocs.com/docs/valet-faq-ea80a98b-998e-408b-807f-05d25faab05f) at that time.

Nothing in the docs mentions a saved snapshot. It works like clicking **Publish** yourself, so what goes live is the theme as it stands at that moment. The docs don’t spell out late edits, so check the live store after launch if you changed something in the last few minutes.

In practice:

| You do this | What happens at the scheduled time |
| --- | --- |
| Save an edit to the scheduled theme | The edit goes live with it |
| Make an edit but don’t click **Save** | It isn’t part of the theme yet, so don’t expect it |
| Edit your current live theme | Customers see it now, but it’s missing from the scheduled theme |
| Duplicate the scheduled theme and edit the copy | The original still goes live, without your edits |
| Delete the scheduled theme | The schedule fails with the remark **Theme deleted** |

## How to edit the scheduled theme

1. In Valet, open the schedule on the **Theme Scheduler** page and note the exact theme name.
2. In Shopify admin, go to **Online Store**.
3. In the **Draft themes** section, find that theme. Don’t go by the picture, because copies look alike.
4. Click **Edit theme** and make your change.
5. Click **Save**.
6. Preview the theme and check the page you changed.

You don’t need to touch the schedule in Valet. It still points to the same theme.

You do need to update it if you want a **different** theme to go live. Click the schedule, change the theme under **Select theme**, and click **Save**. You can do that only while its status is **Scheduled** ([edit a schedule](https://valet.rldocs.com/docs/edit-duplicate-or-delete-a-schedule-3dc3ede4-727c-45c3-9e36-afd104f0b7c0)).

## Changes you made to the live theme after copying it

This is what surprises people. Shopify’s **Duplicate** makes a second theme. From then on, the two go their own ways. If you change the live theme on Tuesday, Monday’s copy doesn’t know about it.

So when the scheduled copy goes live, Tuesday’s change seems to vanish. It isn’t lost. Shopify says your [previously published theme moves to Draft themes](https://help.shopify.com/en/manual/online-store/themes/managing-themes/publishing-themes) with its changes intact. It’s just not on the theme customers see.

Pick one rule and stick to it:

- **Freeze the live theme.** After you make the copy, only change the live theme in an emergency.
- **Change both.** Make each edit on the live theme, then repeat it on the scheduled one. Keep a short list as you go.

Apps can add to the gap. Some add blocks, app embeds or code to a theme. If you installed or set up an app after making the copy, open the scheduled theme and check the app is on there too. Shopify notes that when you change your published theme, you may need to [re-activate apps in the new one](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/apps).

## What isn’t part of the theme

Products, prices, inventory and discounts belong to your store, not to a theme. Edit a product’s price today and it changes today, whichever theme is live. Scheduling a theme doesn’t schedule a price or a discount. For that side, see [how to schedule a Shopify Black Friday sale](/blog/shopify-schedule-black-friday-sale).

Templates sit in between. You create a product template inside a theme, but you assign it on the product page in your admin. Shopify says the choices there come [only from your current live theme](https://help.shopify.com/en/manual/online-store/themes/theme-structure/templates). If your scheduled theme has a new template, you may not be able to assign it until that theme is live. Plan a few minutes for that after launch.

## Careful with Shopify’s own rollouts

Shopify has a built-in way to schedule theme changes too, called [Rollouts](https://help.shopify.com/en/manual/markets/rollouts), on the Basic plan and higher. You can edit your main theme inside a rollout and set when it applies.

If you use both, know this first: Shopify says [publishing a new theme removes theme edits from rollouts that haven’t ended](https://help.shopify.com/en/manual/markets/rollouts/requirements-and-considerations). A theme that Valet publishes is a newly published theme, so use one method for each launch.

## Checklist for the day before

1. **Right theme.** The name in Valet matches the theme you’ve been editing.
2. **Right time.** Check the time zone button in Valet, then read the time again.
3. **Everything saved.** Close any open theme editor or code editor tabs, yours and your team’s.
4. **Recent live changes copied.** Go through your list: notices, footer links, menus, app settings.
5. **Key pages previewed.** Home, a product, a collection and the cart, on a phone and a computer.
6. **Someone else has looked.** You can [share a preview link](https://help.shopify.com/en/manual/online-store/themes/adding-themes) of any unpublished theme.
7. **A backup exists.** Duplicate the finished theme and name the copy clearly, so nobody schedules or deletes the wrong one.
8. **A way back.** Know which theme to publish if something looks wrong.

Then stop editing. A small fix five minutes before launch is how half-finished work goes live.

## After it goes live

The scheduled theme is now your live theme, so every saved edit shows to customers straight away. The **Published** schedule in Valet can’t be changed.

Open your store in a private window and check the same key pages. If something’s badly wrong, publish the old theme from **Draft themes**, fix the new one, and schedule it again.

## How Dana handles it now

Dana opened the Valentine’s theme in **Draft themes**, fixed the typo and saved. The schedule in Valet didn’t need a change. Then she added the footer link to the same theme. She left out the shipping notice, because it would be out of date by February.

Now she writes “copied on” and the date in the name of every theme she duplicates, and keeps a note of each live change after that date. On the day before launch, that note is her to-do list.

## FAQ

### Do I need to reschedule after editing the theme?

No. The schedule points to the theme, so save your edits and leave the schedule alone. Change it only if you want a different theme or time.

### Will changes to my live theme show up in the scheduled theme?

No. They’re separate themes. Repeat the change on the scheduled theme, or it will be missing when that theme goes live.

### What if I’m editing when the scheduled time arrives?

Don’t count on unsaved changes going live. Save your work, or move the schedule later if you aren’t finished. After the switch, anything you save shows to customers immediately.

### Can I change which theme is scheduled?

Yes, while the schedule’s status is **Scheduled**. Open it in Valet, choose another theme under **Select theme** and click **Save**.

### Did I lose my old theme when the new one went live?

No. Shopify moves it to **Draft themes**, with your changes intact. You can publish it again at any time.

**Related:** [Schedule a Shopify Theme to Go Live at a Set Time](/blog/shopify-schedule-theme-publish) · [Scheduled Shopify Theme Didn’t Publish? Fixes](/blog/shopify-scheduled-theme-not-published) · [Keep Your Shopify Theme Library Under the Limit](/blog/shopify-delete-old-themes) · [Valet Review: Schedule Shopify Theme Changes](/blog/valet-theme-scheduler-review)
