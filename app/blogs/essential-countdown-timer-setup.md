---
title: "Install Essential Countdown Timer and Publish a Timer"
description: "Part 2 of our Shopify countdown timer series: install Essential Countdown Timer, turn on the app embed, build a timer, add app blocks and publish it."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Countdown Timer Guides"
tags: ["Essential Countdown Timer", "Countdown Timers", "Setup", "Tutorial"]
keywords: ["essential countdown timer shopify", "shopify countdown timer app", "shopify app embed countdown", "essential countdown timer app embed"]
readingTime: "6 min read"
cover:
    url: "/blog/essential-countdown-timer-setup.webp"
    alt: "Poster-style cover: four numbered steps from installing the app to publishing a countdown timer"
---

Setting up Essential Countdown Timer on Shopify takes two switches before anything shows: the app embed in your theme and the **Publish** button in the app. This part covers both, plus the editor tabs, app blocks, previewing without using views, and uninstalling.

We’re a Shopify agency, and we don’t build Essential Countdown Timer or have any tie to its developer. This series is an independent walkthrough based on [the app’s public help center](https://help.essential-apps.com/collection/1-essential-countdown-timer).

**Steps checked against the Essential Countdown Timer help center on December 7, 2026.** This is part 2 of our [Shopify countdown timer series](/blog/shopify-countdown-timer-guide).

## Rosa’s story

*Rosa is a fictional composite, not a real client: we made her up to show how a typical US store would set up countdown timers.*

In [part 1](/blog/shopify-countdown-timer-guide), Rosa mapped out where countdown timers could go on Ridgeway Roasters and chose to start on the Free plan.

Her most urgent date is December 18, the last day an order can ship in time for Christmas. It sits on a shipping page few shoppers read, and Jun keeps answering “Will this arrive by Christmas?” emails.

She decided to install Essential Countdown Timer Bar, turn it on in her live theme and publish one simple timer for that date before doing anything fancier.

## Why it matters

The help center says most missing timers come down to two things: the app embed is off, or a timer placed by hand was never added to the theme. Getting setup right once saves guessing later.

## When to use it

- **You’ve just installed the app:** start here.
- **You switched themes and the timer vanished:** see the app embed step below, then [part 11](/blog/shopify-countdown-timer-not-showing).
- **You want a top or bottom bar:** read this, then [part 3](/blog/shopify-countdown-timer-announcement-bar).
- **You want a product page timer:** read this, then [part 4](/blog/shopify-product-page-countdown-timer).

## Step 1: Turn on the Essential Countdown Timer app embed

1. In Shopify admin, go to **Online Store → Themes → Customize**.
2. Select **App embeds**.
3. Turn on **Countdown Timer** and select **Save**.

Do this for every theme you use: each theme has its own app embed setting, and a new theme doesn’t inherit it.

## Step 2: Create a timer

Open the app and select **Create a new timer**. Then choose what kind of timer it is:

| Timer | Plan |
| --- | --- |
| **Product page** | Free |
| **Top/bottom bar** | Free |
| **Landing page** | Starter |
| **Cart page** | Essential |
| **Email timer** | Essential |

## Step 3: Set the content

On the **Content** tab:

- **Countdown name:** an internal name only you see.
- **Title** and **Subheading:** the text shoppers see. The subheading is optional.
- **Call to action:** show a **Button**, choose **Make entire bar clickable**, or pick **No call to action**. Set the **Button text** and **Link**.
- **Timer labels:** the Days, Hrs, Mins and Secs labels. **Hide Days when value is 00** drops the days unit when it’s zero.
- **Timer type:** **Countdown to a date**, **Fixed minutes** or **Daily recurring timer** (Starter and up).
- **Timer starts:** **Right now**, or **Schedule to start later** (Starter and up).

For a countdown to a date, set the **End date**, hour, minute and AM or PM, then pick what happens under **Once it ends**: **Unpublish timer**, **Show custom title** or **Do nothing**. The dates you enter follow the time zone of the computer you’re using, not your store’s time zone; [part 5](/blog/shopify-countdown-timer-types) covers that.

## Step 4: Design the timer

On the **Design** tab you choose a template and layout (**Standard**, **Balanced** or **Inline**), the background, border, timer style and typography. [Part 7](/blog/shopify-countdown-timer-design) goes through the design options.

## Step 5: Choose where it shows

On the **Placement** tab, pick the pages or products. Country targeting with **Specific countries** needs the Essential plan.

## Step 6: Publish and check

1. Select **Publish** at the top right.
2. Wait up to about 20 seconds.
3. Open your live store in an incognito window and check every page you targeted, on mobile and desktop.

To take a timer down, the developer’s FAQ says to open it and click **Unpublish** or **Delete**. Unpublished timers stay saved.

## How to add a timer with a Shopify app block

With **Custom position** on the **Placement** tab, the timer won’t appear until you add it to your theme. On Online Store 2.0 themes, the help center recommends app blocks.

1. Publish the timer and copy its **Timer ID** from the **Placement** tab.
2. Go to **Online Store → Themes → Customize** (or **Edit theme**).
3. Use the page selector at the top to open the template, for example **Products → Default product**.
4. In the section where you want the timer, click **Add block**, open **Apps** and choose **Countdown Timer**.
5. Click the new block and paste the **Timer ID**.
6. Drag the block into place with the six-dot handle, then **Save**.

Each product template needs its own block. If you later switch themes, add the block to the new theme too.

## Previewing without using up views

Views in the Shopify theme editor or preview mode don’t count toward your monthly limit. Loads on your live storefront do, including your own test visits. On the Free plan’s 1,000 views a month, check layout in the theme editor first and keep live checks short. Do one final live check, though: the live timer inherits your theme’s fonts and CSS, so it can look different from the preview.

## Managing timers in the app

The help center says little about the app’s main screen. It mentions **Pricing plans** in the left-hand menu, for changing or cancelling your plan, and a **Duplicate** button at the top right of a timer, for copying one to change.

## Uninstalling the app

1. Go to **Settings → Apps and sales channels → Essential Countdown Timer** and select **Uninstall**. This cancels any paid plan.
2. Go to **Online Store → Themes → Customize**, check **App embeds** and turn off **Countdown Timer** if it’s still on.
3. Remove any Countdown Timer app blocks or code snippets from your templates.

Your theme keeps any blocks or snippets you added, so check the storefront afterward.

## Good to know

- **Draft products don’t show timers.** Timers appear on products set to **Active**.
- **Scheduled timers stay hidden** until their start date.
- **Unpublished themes need their own app embed** turned on if you want to see timers there.

## How Rosa uses it now

Rosa turned on the app embed in her live theme, created a **Top/bottom bar** timer counting down to December 18 at 1:00 PM, chose **Unpublish timer** for when it ends, and published it. Jun checked it on his phone in a private window. It works, but it’s plain, and she wants a button to her gift boxes, which is part 3.

## FAQ

### Why isn’t my Essential Countdown Timer showing after I publish?

Check that the **Countdown Timer** app embed is on in your live theme, then wait about 20 seconds and check in an incognito window.

### Where do I find the Timer ID?

On the timer’s **Placement** tab. You paste it into the Countdown Timer app block in the theme editor.

### Do test views count toward my plan?

Not in the theme editor or preview mode. Visits to your live storefront do, even your own.

### Does uninstalling remove the timer from my theme?

It removes the app’s code, but you need to remove any app blocks or snippets you added yourself.

**Next:** [Add a Countdown Timer Bar to Your Shopify Store](/blog/shopify-countdown-timer-announcement-bar).
